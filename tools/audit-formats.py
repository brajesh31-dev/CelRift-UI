"""Phase A: fail-closed tracked-file format, source, asset and link audit.

Uses test-only pinned libraries; reads files but never runs their contents.
Node --check parses inline JavaScript without executing it.
"""
import json
import re
import subprocess
import tempfile
import xml.etree.ElementTree as ET
from collections import Counter
from pathlib import Path
from urllib.parse import unquote, urlsplit

import html5lib
import tinycss2
import yaml
from markdown_it import MarkdownIt
from PIL import Image

ROOT = Path(__file__).resolve().parents[1]
TRACKED = set(subprocess.check_output(['git', 'ls-files', '-z'], cwd=ROOT).decode().rstrip('\0').split('\0'))
COUNTS = Counter()
ERRORS = []
HTML_RECOVERY = []
MARKDOWN = MarkdownIt('commonmark')
TEXT = {'.js', '.mjs', '.ts', '.mts', '.py', '.sh', '.md', '.txt', '.json', '.html', '.css', '.svg', '.yml', '.yaml', '.cff'}
ROOT_TEXT = {'LICENSE', '.gitignore', '.nojekyll', '.editorconfig'}


class UniqueYaml(yaml.BaseLoader):
    """Keep GitHub Actions' on key as a string; reject duplicate mapping keys."""


def mapping(loader, node):
    output = {}
    for key_node, value_node in node.value:
        key = loader.construct_object(key_node)
        if not isinstance(key, str) or key in output:
            raise ValueError('duplicate or nonscalar YAML key: ' + repr(key))
        output[key] = loader.construct_object(value_node)
    return output


UniqueYaml.add_constructor(yaml.resolver.BaseResolver.DEFAULT_MAPPING_TAG, mapping)


def require(ok, message):
    if not ok:
        raise ValueError(message)


def local_link(path, href, markdown=False):
    if not href or href.startswith('#'):
        return
    url = urlsplit(href)
    if url.scheme or url.netloc or not url.path:
        return
    # Generated snippets are not actual references.
    if '$' + '{' in url.path:
        return
    raw = unquote(url.path)
    base = ROOT if raw.startswith('/') else (ROOT / path).parent
    target = (base / raw.lstrip('/')).resolve()
    require(target.is_relative_to(ROOT), 'link escapes repository: ' + href)
    rel = target.relative_to(ROOT).as_posix()
    if target.is_dir():
        require(markdown and any(p.startswith(rel + '/') for p in TRACKED)
                or (rel + '/index.html') in TRACKED or (rel == '.' and 'index.html' in TRACKED),
                'untracked directory link: ' + href)
    else:
        require(rel in TRACKED and target.is_file(), 'missing tracked link: ' + href)
    COUNTS['local_links'] += 1


def css_tokens(tokens):
    for token in tokens:
        require(token.type != 'error', 'CSS parse error: ' + getattr(token, 'message', ''))
        for attr in ('prelude', 'arguments', 'value'):
            nested = getattr(token, attr, None)
            if isinstance(nested, list):
                css_tokens(nested)
        content = getattr(token, 'content', None)
        if isinstance(content, list):
            css_tokens(content)
            if token.type in ('at-rule', 'qualified-rule'):
                # Parse declaration blocks and nested rules, including media/keyframes.
                css_tokens(tinycss2.parse_blocks_contents(content, skip_comments=True, skip_whitespace=True))


def css(source):
    css_tokens(tinycss2.parse_stylesheet(source, skip_comments=True, skip_whitespace=True))


def inline_js(source, module):
    with tempfile.TemporaryDirectory(prefix='celrift-inline-') as temp:
        path = Path(temp) / ('script.mjs' if module else 'script.cjs')
        path.write_text(source, encoding='utf-8')
        result = subprocess.run(['node', '--check', str(path)], capture_output=True, text=True, timeout=30)
        require(result.returncode == 0, 'inline JavaScript parse failed: ' + result.stderr[-500:])
    COUNTS['inline_javascript'] += 1


def audit_html(path, source):
    parser = html5lib.HTMLParser(namespaceHTMLElements=False)
    tree = parser.parse(source)
    # HTML5 parser recovery is a regression gate, not full standards conformance.
    if parser.errors:
        HTML_RECOVERY.append({'path': path, 'diagnostics': [code for _, code, _ in parser.errors]})
    require(tree.tag == 'html' and tree.find('head') is not None and tree.find('body') is not None, 'missing document structure')
    require(re.match(r'\s*<!doctype html>', source, re.I), 'missing HTML doctype')
    require(tree.get('lang') == 'en', 'missing document language')
    require(bool(tree.findtext('head/title', '').strip()), 'missing title')
    for node in tree.iter():
        tag = node.tag.split('}')[-1] if isinstance(node.tag, str) else ''
        for attr in ('href', 'src', 'poster'):
            if node.get(attr):
                local_link(path, node.get(attr))
        if node.get('style'):
            css_tokens(tinycss2.parse_declaration_list(node.get('style'), skip_whitespace=True, skip_comments=True))
            COUNTS['inline_style_attributes'] += 1
        if tag == 'style':
            css(node.text or '')
            COUNTS['inline_stylesheets'] += 1
        if tag == 'script' and not node.get('src'):
            kind = node.get('type', '').strip().lower()
            body = node.text or ''
            if kind in ('application/ld+json', 'application/json', 'importmap'):
                json.loads(body)
                COUNTS['inline_json'] += 1
            elif kind in ('', 'module', 'text/javascript', 'application/javascript'):
                inline_js(body, kind == 'module')
            else:
                raise ValueError('unclassified inline script type: ' + kind)


def audit_markdown(path, source):
    for block in MARKDOWN.parse(source):
        for token in block.children or []:
            if token.type in ('link_open', 'image'):
                target = token.attrGet('href' if token.type == 'link_open' else 'src')
                if target:
                    local_link(path, target, markdown=True)
        if block.type == 'fence':
            COUNTS['markdown_code_fences'] += 1


for path in sorted(TRACKED):
    p = ROOT / path
    ext = p.suffix.lower()
    try:
        require(p.is_file() and not p.is_symlink(), 'not a regular tracked file')
        if ext in TEXT or path in ROOT_TEXT:
            source = p.read_text(encoding='utf-8')
            require('\0' not in source, 'NUL in text')
            COUNTS['text_files'] += 1
            if ext in ('.yml', '.yaml', '.cff'):
                data = yaml.load(source, Loader=UniqueYaml)
                require(isinstance(data, dict), 'expected YAML mapping')
                if path.startswith('.github/workflows/'):
                    require(all(k in data for k in ('name', 'on', 'jobs')), 'workflow missing top-level keys')
                    require(isinstance(data['jobs'], dict) and bool(data['jobs']), 'workflow jobs missing')
                COUNTS['yaml_and_cff'] += 1
            elif ext == '.html':
                audit_html(path, source)
                COUNTS['html_documents'] += 1
            elif ext == '.css':
                css(source)
                COUNTS['css_stylesheets'] += 1
            elif ext == '.svg':
                require(ET.fromstring(source).tag == '{http://www.w3.org/2000/svg}svg', 'expected SVG root')
                COUNTS['svg_documents'] += 1
            elif ext == '.md':
                audit_markdown(path, source)
                COUNTS['markdown_documents'] += 1
            elif ext in ('.ts', '.mts'):
                COUNTS['typescript_files_for_tsc'] += 1
        elif ext in ('.webp', '.gif'):
            with Image.open(p) as image:
                require(image.format == ext[1:].upper(), 'unexpected image encoding')
                image.verify()
            with Image.open(p) as image:
                require(image.width > 0 and image.height > 0, 'invalid dimensions')
                for frame in range(getattr(image, 'n_frames', 1)):
                    image.seek(frame)
                    image.load()
                    COUNTS['decoded_image_frames'] += 1
            COUNTS['raster_assets'] += 1
        else:
            raise ValueError('unclassified tracked file type: ' + ext)
        COUNTS['classified_files'] += 1
    except Exception as exc:
        ERRORS.append({'path': path, 'error': str(exc)})

print(json.dumps({
    'commit': subprocess.check_output(['git', 'rev-parse', 'HEAD'], cwd=ROOT, text=True).strip(),
    'tracked_files': len(TRACKED),
    'counts': dict(COUNTS),
    'html_parser_recovery_diagnostics': HTML_RECOVERY,
    'errors': ERRORS,
    'scope': 'Automated classification, decoding, parsing and local references; HTML recovery diagnostics fail the audit, but this is not standards certification. TypeScript is compiled separately by engine CI.'
}, indent=2), flush=True)
require(not ERRORS and not HTML_RECOVERY and COUNTS['classified_files'] == len(TRACKED), 'tracked-format audit failed')
print('PASS all tracked files classified; format checks, asset decoding, inline scripts and local references', flush=True)
