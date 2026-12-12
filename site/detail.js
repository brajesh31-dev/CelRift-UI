(() => {
  const root = document.documentElement;
  if (new URLSearchParams(location.search).get('embed') === '1') { root.classList.add('embed'); return; }
  const main = document.querySelector('main');
  const name = document.body.dataset.component;
  if (!main || !/^[a-z][a-z0-9-]+$/.test(name || '')) return;
  const publicSource = 'https://brajesh31-dev.github.io/CelRift-UI/' + name + '/' + name + '.js';
  const header = document.createElement('nav');
  header.className = 'detail-nav'; header.setAttribute('aria-label','Showcase navigation');
  header.innerHTML = '<a class="detail-brand" href="../">CelRift<span style="color:#5d41bd">/UI</span></a><div class="detail-nav-links"><a href="../#library">All components</a><a href="../#playground">Motion lab</a><a href="../#quickstart">Quickstart</a><a href="https://github.com/brajesh31-dev/CelRift-UI">GitHub</a></div>';
  document.body.prepend(header);
  const label = document.createElement('p'); label.className = 'detail-eyebrow'; label.textContent = 'Component library / ' + name;
  main.prepend(label);
  const panel = document.createElement('section'); panel.className='detail-install'; panel.setAttribute('aria-label','Component installation');
  panel.innerHTML='<h2>Use this component</h2><p>Download the standalone script into your project. No runtime dependencies. These are development-preview files, not an npm release.</p><pre></pre><div class="detail-actions"><button type="button" class="detail-action primary">Copy download command</button><a class="detail-action" download>Download JS</a><a class="detail-action" href="README.md">API reference</a><a class="detail-action" href="../LICENSE">MIT license</a><a class="detail-action" href="../NOTICE.md">Provenance</a><a class="detail-action" href="../#library">Browse components</a></div><p role="status" aria-atomic="true"></p>';
  const command = 'curl -fL ' + publicSource + ' -o ' + name + '.js';
  panel.querySelector('pre').textContent = command;
  panel.querySelector('[download]').href = name + '.js';
  panel.querySelector('button').addEventListener('click', async () => {
    const status=panel.querySelector('[role=status]');
    try { await navigator.clipboard.writeText(command); status.textContent='Download command copied.'; }
    catch { status.textContent='Clipboard unavailable. Select the command above to copy it.'; }
  });
  main.append(panel);
  const resources=document.createElement('section');resources.className='detail-resources';resources.setAttribute('aria-label','More ways to use this component');
  const heading=document.createElement('h2');heading.textContent='Explore and integrate';resources.append(heading);
  const links=document.createElement('div');links.className='detail-resource-grid';
  for(const [title,description,href] of [
    ['Gallery card','Return to this component in the full collection.','../#demo-'+name],
    ['Embed view','Open the minimal standalone demo.','?embed=1'],
    ['TypeScript API','Read element and event integration guidance.','../docs/TYPESCRIPT-API.md'],
    ['Frameworks','Use native components in your application.','../docs/FRAMEWORKS.md']
  ]){
    const link=document.createElement('a');link.href=href;link.className='detail-resource';
    const strong=document.createElement('strong');strong.textContent=title;
    const desc=document.createElement('span');desc.textContent=description;link.append(strong,desc);links.append(link);
  }
  resources.append(links);main.append(resources);
  const footer=document.createElement('footer');footer.className='detail-footer';footer.innerHTML='<p>CelRift UI · Development preview · Maintained by Brajesh Kumar</p><div class="detail-nav-links"><a href="../LICENSE">License</a><a href="../making-of/README.md">Artwork provenance</a><a href="../">Showcase</a></div>';
  document.body.append(footer);
})();