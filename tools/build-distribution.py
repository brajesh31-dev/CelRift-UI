"""Build and verify private, reproducible local distribution artifacts.

No publication, network fetch, signing or upload. Requires a clean tracked
Git checkout and npm. Output directories must be new and outside the checkout.
"""
import argparse
import hashlib
import json
import os
import re
import shutil
import stat
import subprocess
import tarfile
import tempfile
import zipfile
from pathlib import Path, PurePosixPath

ROOT=Path(__file__).resolve().parents[1]
def run(*args):
    return subprocess.check_output(args,cwd=ROOT,text=True).strip()
def require(condition,message):
    if not condition:
        raise ValueError(message)
def sha(data):
    return hashlib.sha256(data).hexdigest()
def json_bytes(data):
    return (json.dumps(data,sort_keys=True,indent=2,ensure_ascii=False)+'\n').encode('utf-8')
def record(name,data):
    return {'path':name,'bytes':len(data),'sha256':sha(data)}
def safe_path(name):
    p=PurePosixPath(name)
    return bool(name and p.parts and not p.is_absolute() and '..' not in p.parts and '\\' not in name and str(p)==name)
def read_source(name,tracked):
    require(safe_path(name) and name in tracked,'Untracked or unsafe path: '+name)
    p=ROOT/name
    require(p.is_file() and not p.is_symlink() and p.resolve().is_relative_to(ROOT),'Not a regular source file: '+name)
    return p.read_bytes()
def zip_write(path,files):
    with zipfile.ZipFile(path,'w',compression=zipfile.ZIP_DEFLATED,compresslevel=9) as archive:
        for name,data in sorted(files.items()):
            require(safe_path(name),'Unsafe ZIP name: '+name)
            info=zipfile.ZipInfo(name,date_time=(1980,1,1,0,0,0))
            info.create_system=3
            info.external_attr=(stat.S_IFREG|0o644)<<16
            info.compress_type=zipfile.ZIP_DEFLATED
            archive.writestr(info,data,compress_type=zipfile.ZIP_DEFLATED,compresslevel=9)
def verify_zip(path,expected):
    with zipfile.ZipFile(path) as archive:
        infos=archive.infolist()
        names=[i.filename for i in infos]
        require(len(names)==len(set(names)) and names==sorted(expected),'ZIP inventory/order mismatch: '+path.name)
        for info in infos:
            require(safe_path(info.filename) and not info.is_dir() and stat.S_ISREG(info.external_attr>>16),'Unsafe ZIP member: '+info.filename)
            require(info.date_time==(1980,1,1,0,0,0),'Unexpected ZIP timestamp')
            require(archive.read(info)==expected[info.filename],'ZIP source mismatch: '+info.filename)
        require(archive.testzip() is None,'ZIP integrity failure: '+path.name)
def read_tar(path):
    files={}
    with tarfile.open(path,'r:gz') as archive:
        for entry in archive:
            require(entry.isfile() and safe_path(entry.name) and entry.name.startswith('package/'),'Unsafe npm archive member: '+entry.name)
            name=entry.name.removeprefix('package/')
            require(name not in files and safe_path(name),'Duplicate or unsafe npm member: '+name)
            handle=archive.extractfile(entry)
            require(handle is not None,'Missing tar content: '+name)
            files[name]=handle.read()
    return files

def build(out):
    out.mkdir()
    tracked=set(subprocess.check_output(['git','ls-files','-z'],cwd=ROOT).decode().rstrip('\0').split('\0'))
    commit=run('git','rev-parse','HEAD')
    require(re.fullmatch(r'[a-f0-9]{40,64}',commit),'Invalid commit identifier')
    # Detect tracked modifications, staged or unstaged. Untracked paths are never selected.
    subprocess.run(['git','diff','--exit-code','HEAD','--'],cwd=ROOT,check=True,stdout=subprocess.DEVNULL)
    pkg=json.loads(read_source('package.json',tracked))
    reg=json.loads(read_source('registry.json',tracked))
    names=[item['name'] for item in reg['items']]
    require(pkg['private'] is True,'Private publication guard is required')
    require(pkg['name']=='celrift-ui' and re.fullmatch(r'[0-9]+\.[0-9]+\.[0-9]+(?:-[0-9A-Za-z.-]+)?',pkg['version']),'Unexpected package name/version')
    require(len(names)==len(set(names))==60 and all(re.fullmatch(r'[a-z][a-z0-9-]*',n) for n in names),'Invalid component inventory')
    require(not any(pkg.get(key) for key in ('dependencies','optionalDependencies','peerDependencies','devDependencies')),'Unexpected package dependencies')
    require(len(pkg['files'])==len(set(pkg['files'])) and {f'{n}/README.md' for n in names}<=set(pkg['files']),'Component guides must be explicitly allowlisted')
    expected=set(pkg['files'])|{'package.json'}
    source={p:read_source(p,tracked) for p in sorted(expected)}
    require({'LICENSE','NOTICE.md','core.js','celrift-ui.js','celrift-ui.d.ts','core.d.ts','custom-elements.json'}<=expected,'Missing distribution files')
    for key,target in pkg['exports'].items():
        require(isinstance(target,str) and target.startswith('./') and target[2:] in expected,'Missing export: '+key)
        declaration=target[2:].removesuffix('.js')+'.d.ts'
        require(declaration in expected,'Missing export declaration: '+key)
    require(len(pkg['exports'])==62,'Unexpected export inventory')
    meta=json.loads(run('npm','pack','--offline','--ignore-scripts','--json','--pack-destination',str(out)))[0]
    tar_name=meta['filename']
    require(safe_path(tar_name) and '/' not in tar_name and tar_name.endswith('.tgz'),'Unexpected npm archive filename')
    tar=out/tar_name
    packed=read_tar(tar)
    missing=sorted(source.keys()-packed.keys())
    unexpected=sorted(packed.keys()-source.keys())
    changed=sorted(name for name in source.keys() & packed.keys() if source[name]!=packed[name])
    require(not (missing or unexpected or changed),
            'npm pack contents differ from reviewed source: '+json.dumps({
                'missing':missing,'unexpected':unexpected,'byte_mismatches':changed
            },sort_keys=True))
    # Browser archive preserves the full module import layout and all declarations.
    # It intentionally has no demo HTML, workflow files or testing dependencies.
    browser_name=f"celrift-ui-{pkg['version']}-browser.zip"
    zip_write(out/browser_name,source)
    verify_zip(out/browser_name,source)
    artifacts=[]
    def add_artifact(path,kind,files):
        rel=path.relative_to(out).as_posix()
        artifacts.append({**record(rel,path.read_bytes()),'kind':kind,'members':[record(n,d) for n,d in sorted(files.items())]})
    add_artifact(tar,'npm-local-tarball',source)
    add_artifact(out/browser_name,'browser-module-zip',source)
    (out/'components').mkdir()
    for n in sorted(names):
        paths=['LICENSE','NOTICE.md',f'{n}/{n}.js',f'{n}/{n}.d.ts',f'{n}/README.md','types/elements.d.ts']
        files={p:source[p] for p in paths}
        # Preserve original relative paths so the declaration import ../types works.
        archive=out/'components'/f'{n}.zip'
        zip_write(archive,files)
        verify_zip(archive,files)
        add_artifact(archive,'standalone-component-zip',files)
    report={
        'schemaVersion':1,'status':'private-local-development-candidate',
        'sourceCommit':commit,'package':pkg['name'],'version':pkg['version'],
        'componentCount':len(names),'exportCount':len(pkg['exports']),
        'publicationEnabled':False,
        'toolchain':{'node':run('node','--version'),'npm':run('npm','--version'),'python':os.sys.version.split()[0],'zlib':zipfile.zlib.ZLIB_RUNTIME_VERSION},
        'artifacts':sorted(artifacts,key=lambda a:a['path'])
    }
    (out/'manifest.json').write_bytes(json_bytes(report))
    checks=''.join(a['sha256']+'  '+a['path']+'\n' for a in report['artifacts'])
    checks+=sha((out/'manifest.json').read_bytes())+'  manifest.json\n'
    (out/'SHA256SUMS.txt').write_text(checks,encoding='utf-8',newline='\n')
    verify_manifest(out)
    return report

def verify_manifest(out):
    report=json.loads((out/'manifest.json').read_bytes())
    require(report['publicationEnabled'] is False and report['componentCount']==60,'Incorrect manifest guard or inventory')
    artifacts=report['artifacts']
    paths=[a['path'] for a in artifacts]
    require(len(paths)==len(set(paths))==62 and paths==sorted(paths),'Duplicate or unsorted artifact inventory')
    require(report['schemaVersion']==1 and report['exportCount']==62,'Unexpected manifest schema or export count')
    require(report['package']=='celrift-ui' and re.fullmatch(r'[0-9]+\.[0-9]+\.[0-9]+(?:-[0-9A-Za-z.-]+)?',report['version']),'Unexpected manifest package/version')
    prefix=f"celrift-ui-{report['version']}"
    kinds={a['path']:a['kind'] for a in artifacts}
    require(kinds.get(prefix+'.tgz')=='npm-local-tarball' and kinds.get(prefix+'-browser.zip')=='browser-module-zip','Unexpected full archive identity')
    component_paths=[p for p in paths if re.fullmatch(r'components/[a-z][a-z0-9-]*\.zip',p)]
    require(len(component_paths)==60 and all(kinds[p]=='standalone-component-zip' for p in component_paths),'Unexpected standalone archive inventory')
    expected={'manifest.json','SHA256SUMS.txt'}|set(paths)
    actual={p.relative_to(out).as_posix() for p in out.rglob('*') if p.is_file()}
    require(actual==expected,'Unexpected artifact inventory')
    checks=[]
    inventories={}
    for a in report['artifacts']:
        require(safe_path(a['path']),'Unsafe manifest path')
        p=out/a['path']
        require(not p.is_symlink() and p.resolve().is_relative_to(out.resolve()),'Unsafe artifact')
        require(record(a['path'],p.read_bytes())=={k:a[k] for k in ('path','bytes','sha256')},'Artifact checksum mismatch: '+a['path'])
        if a['kind']=='npm-local-tarball':
            members=read_tar(p)
        else:
            with zipfile.ZipFile(p) as archive:
                infos=archive.infolist()
                names=[i.filename for i in infos]
                require(names==sorted(set(names)),'ZIP inventory/order mismatch: '+a['path'])
                for info in infos:
                    require(safe_path(info.filename) and not info.is_dir() and stat.S_ISREG(info.external_attr>>16),'Unsafe ZIP member: '+info.filename)
                    require(info.date_time==(1980,1,1,0,0,0),'Unexpected ZIP timestamp')
                members={info.filename:archive.read(info) for info in infos}
                require(archive.testzip() is None,'ZIP integrity failure: '+a['path'])
        require(a['members']==[record(n,d) for n,d in sorted(members.items())],'Archive member manifest mismatch: '+a['path'])
        inventories[a['path']]={n:record(n,d) for n,d in members.items()}
        require({'LICENSE','NOTICE.md'}<=members.keys(),'Missing archive legal files: '+a['path'])
        if a['kind']=='standalone-component-zip':
            name=PurePosixPath(a['path']).stem
            require(set(members)=={'LICENSE','NOTICE.md',f'{name}/{name}.js',f'{name}/{name}.d.ts',f'{name}/README.md','types/elements.d.ts'},'Standalone member inventory mismatch: '+a['path'])
        checks.append(a['sha256']+'  '+a['path']+'\n')
    checks.append(sha((out/'manifest.json').read_bytes())+'  manifest.json\n')
    full=inventories[prefix+'.tgz']
    require(full==inventories[prefix+'-browser.zip'],'Full archive member parity mismatch')
    for path in component_paths:
        require(all(full.get(name)==entry for name,entry in inventories[path].items()),'Standalone/full archive member parity mismatch: '+path)
    require((out/'SHA256SUMS.txt').read_bytes()==''.join(checks).encode(),'Checksum list mismatch')
    return report
def compare(first,second):
    one=verify_manifest(first);two=verify_manifest(second)
    require(one==two,'Reproducibility manifest differs')
    for p in sorted(first.rglob('*')):
        if p.is_file():
            require(p.read_bytes()==(second/p.relative_to(first)).read_bytes(),'Non-reproducible artifact: '+p.name)
    print('PASS byte-identical double build: 62 archives, manifest and SHA256SUMS',flush=True)
def main():
    parser=argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--output',type=Path,help='New output directory outside the Git checkout')
    parser.add_argument('--check-reproducible',action='store_true',help='Build twice in temporary directories and compare')
    args=parser.parse_args()
    require(args.output is not None or args.check_reproducible,'Supply --output or --check-reproducible')
    if args.check_reproducible:
        with tempfile.TemporaryDirectory(prefix='celrift-repro-') as tmp:
            first=Path(tmp)/'first';second=Path(tmp)/'second'
            report=build(first);build(second);compare(first,second)
            # Change the member metadata while keeping every outer checksum valid.
            manifest=first/'manifest.json'
            original=manifest.read_bytes()
            sums=first/'SHA256SUMS.txt'
            original_sums=sums.read_bytes()
            tampered=json.loads(original)
            tampered['artifacts'][0]['members'][0]['sha256']='0'*64
            manifest.write_bytes(json_bytes(tampered))
            sums.write_text(''.join(a['sha256']+'  '+a['path']+'\n' for a in tampered['artifacts'])+sha(manifest.read_bytes())+'  manifest.json\n',encoding='utf-8',newline='\n')
            try:
                verify_manifest(first)
            except ValueError as exc:
                require('member manifest mismatch' in str(exc),'Wrong member manifest failure')
                print('PASS manifest rejects incorrect archive-member metadata despite valid outer checksums',flush=True)
            else:
                raise ValueError('Incorrect archive-member metadata was accepted')
            finally:
                manifest.write_bytes(original)
                sums.write_bytes(original_sums)
            # Confirm integrity verification fails on a deliberately corrupted local copy.
            target=first/report['artifacts'][0]['path']
            target.write_bytes(target.read_bytes()+b'corrupt')
            try:
                verify_manifest(first)
            except ValueError as exc:
                require('checksum mismatch' in str(exc),'Wrong corruption failure')
                print('PASS manifest rejects tampered artifact',flush=True)
            else:
                raise ValueError('Corruption was accepted')
            # Publish text-only integrity evidence to the job log, never archive contents.
            print('CANDIDATE_EVIDENCE '+json.dumps({
                'sourceCommit':report['sourceCommit'],'version':report['version'],
                'toolchain':report['toolchain'],'archiveCount':len(report['artifacts']),
                'publicationEnabled':False,'manifestSha256':sha(original),
                'checksumsSha256':sha(original_sums),
            },sort_keys=True),flush=True)
            print('CANDIDATE_SHA256SUMS_BEGIN',flush=True)
            print(original_sums.decode('utf-8'),end='',flush=True)
            print('CANDIDATE_SHA256SUMS_END',flush=True)
    if args.output is not None:
        dest=args.output.resolve()
        require(not dest.is_relative_to(ROOT) and not dest.exists() and not args.output.is_symlink(),'Output must be new and outside checkout')
        require(dest.parent.is_dir(),'Output parent must exist')
        with tempfile.TemporaryDirectory(prefix='.celrift-build-',dir=dest.parent) as tmp:
            stage=Path(tmp)/'artifacts'
            report=build(stage)
            require(not dest.exists(),'Output appeared during build')
            shutil.move(str(stage),str(dest))
            print(json.dumps({'output':str(dest),'sourceCommit':report['sourceCommit'],'artifacts':len(report['artifacts']),'private':True}),flush=True)
    print('PASS local-only distribution build; no upload, release or publication',flush=True)
if __name__=='__main__':
    main()
