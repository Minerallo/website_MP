// One set of destinations for the project pages and the standalone research tools.
(() => {
  if (window !== window.top) return;
  const fold = text => text.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
  const words = text => fold(text.trim()).split(/\s+/).filter(Boolean);
  const match = (text, terms) => terms.every(term => text.includes(term));
  const groups = [
    ['Explore Earth', [
      ['Guided stories', 'explorer#discover', 'start introduction tour globe discover Earth Explorer'],
      ['Sediment lab', 'explorer#sediment', 'subduction erosion animation'],
      ['Snowball Earth', 'explorer#snowball', 'ice glaciers ice age'],
      ['Model videos', 'explorer#videos', 'films simulations gallery'],
    ]],
    ['Maps and analysis', [
      ['Earth history', 'explorer#history', 'research globe maps time plates reconstructions Earth Explorer'],
      ['Trench profiles', 'explorer#trenches', 'research globe map earthquakes EQ sediment thickness depth fault strength heat flow'],
      ['Trench sediment atlas', 'trenches', 'standalone profiles margin seismic sections earthquakes EQ sediment thickness depth fault strength heat flow'],
      ['Compare time series', 'series', 'curves plot graphs correlation statistics save climate zircon fragmentation data'],
      ['Reconstruct sites', 'plates', 'plate motion locations rotation mantle frame GIS boundaries samples export'],
      ['Plate motion', 'explorer#rms-ratio', 'velocity speed boundaries lengths tectonics'],
      ['Climate and rocks', 'explorer#climate', 'zircon geochemistry geology'],
    ]],
    ['Data and software', [
      ['Data and methods', 'explorer#data', 'sources download references citations datasets'],
      ['Geoscience directory', 'explorer#tools', 'tools software maps resources ETOPO Submap GPlates'],
      ['SPHERE software', 'progress#tools', 'ASPECT development code tools'],
    ]],
    ['Project', [
      ['About SPHERE', '#about', 'home fellow research question'],
      ['News', 'progress#updates', 'updates meetings events'],
      ['Fellowship timeline', 'progress#overview', 'progress project work packages'],
      ['Papers and abstracts', 'papers', 'publications conferences references'],
      ['Collaborators', 'collaborators', 'people research team partners institutions'],
    ]],
  ];
  const header = document.querySelector('.head-inner') || document.querySelector('body > header');
  if (!header) return;
  const trigger = document.createElement('button');
  trigger.type = 'button';
  trigger.className = 'spJump';
  trigger.innerHTML = '<svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="10.5" cy="10.5" r="7"/><path d="m16 16 5 5"/></svg><span>Go to</span>';
  trigger.setAttribute('aria-haspopup','dialog');
  trigger.setAttribute('aria-controls','spNavigator');
  trigger.title = 'Find a page or tool (Ctrl or ⌘ + K)';
  header.insertBefore(trigger, header.querySelector('.menu-owner, #browse') || null);
  trigger.setAttribute('aria-keyshortcuts','Control+k Meta+k');
  const footer=document.querySelector('footer.sitefoot');
  if (footer) {
    const top=document.createElement('button');
    top.type='button';
    top.className='footlink spTop';
    top.textContent='Back to top ↑';
    top.onclick=()=>{window.scrollTo({top:0,behavior:'instant'});header.querySelector('.wordmark')?.focus({preventScroll:true})};
    footer.querySelector('.footlink')?.after(top);
  }
  const dialog = document.createElement('dialog');
  dialog.id = 'spNavigator';
  dialog.setAttribute('aria-labelledby','spJumpTitle');
  dialog.innerHTML = '<div class="spJumpHead"><h2 id="spJumpTitle">Go to</h2><button type="button" aria-label="Close navigation">×</button><input type="search" aria-label="Find a page or tool" placeholder="Search pages and tools" autocomplete="off" autofocus></div><div class="spJumpList"></div><p hidden role="status">No destinations found. Try “maps”, “zircon” or “papers”.</p>';
  document.body.append(dialog);
  const input = dialog.querySelector('input');
  const list = dialog.querySelector('.spJumpList');
  const entries = [];
  for (const [label, items] of groups) {
    const section = document.createElement('section');
    const heading = document.createElement('h3');
    heading.textContent = label;
    section.append(heading);
    for (const [name, path, terms] of items) {
      const [page, hash] = path.split('#');
      const file = 'msca_sphere' + (page ? '_' + page : '') + '.html';
      const here = location.pathname.endsWith('/' + file);
      const link = document.createElement('a');
      link.href = (here && hash ? '' : file) + (hash ? '#' + hash : '');
      link.textContent = name;
      link.addEventListener('click', event => {
        if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
        dialog.close();
        if (here && (!hash || location.hash === link.hash)) {
          event.preventDefault();
          window.scrollTo({top:0,behavior:'instant'});
          if (hash) document.getElementById(hash)?.scrollIntoView();
        }
      });
      section.append(link);
      entries.push({link, path, text:fold([label,name,terms].join(' '))});
    }
    list.append(section);
  }
  function filterLinks() {
    const terms = words(input.value);
    for (const {link,text,path} of entries) {
      link.hidden = !match(text,terms);
      // Mirror the atlas links so the current profile, graph and filters travel together.
      const stateLink = path === 'trenches' ? document.getElementById('atlasStandalone') :
        path === 'explorer#trenches' ? document.getElementById('backExplorer') : null;
      if (stateLink) link.href = stateLink.href;
    }
    for (const section of list.children) section.hidden = !section.querySelector('a:not([hidden])');
    dialog.querySelector('p').hidden = !!list.querySelector('a:not([hidden])');
    dialog.scrollTop = 0;
  }
  trigger.onclick = () => {
    input.value = '';
    filterLinks();
    dialog.showModal();
    input.focus();
  };
  dialog.querySelector('button').onclick = () => dialog.close();
  dialog.onclick = event => {
    if (event.target !== dialog) return;
    const box = dialog.getBoundingClientRect();
    if (event.clientX < box.left || event.clientX > box.right || event.clientY < box.top || event.clientY > box.bottom) dialog.close();
  };
  input.oninput = filterLinks;
  dialog.addEventListener('keydown', event => {
    event.stopPropagation();
    if (event.key === 'Escape') {
      event.preventDefault();
      dialog.close();
    } else if (event.key === 'Enter' && event.target === input && !event.isComposing) {
      event.preventDefault();
      list.querySelector('a:not([hidden])')?.click();
    } else if (['ArrowDown','ArrowUp'].includes(event.key)) {
      event.preventDefault();
      const options = [input, ...list.querySelectorAll('a:not([hidden])')];
      const i = options.indexOf(event.target);
      options[(i + (event.key === 'ArrowDown' ? 1 : -1) + options.length) % options.length].focus();
    }
  });
  document.addEventListener('keydown', event => {
    if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === 'k' && !document.querySelector('dialog[open]')) {
      event.preventDefault();
      trigger.click();
    }
  });

  // Search all categories. Clearing the query restores the selected tab and expanded titles.
  const query = document.querySelector('#paperQuery,#personQuery');
  if (!query) return;
  const tabs = [...document.querySelectorAll('[data-pane]')];
  const sections = [...document.querySelectorAll('[data-section]')];
  const subgroups = [...document.querySelectorAll('#team > section')];
  const results = [...document.querySelectorAll('.paperlist li,.conference,.people .person')].map(row => {
    const content = row.matches('.conference') ? row.previousElementSibling.textContent + ' ' + row.textContent :
      [...row.children].map(child => child.textContent).join(' ');
    return {row, text:fold(content), topic:row.querySelector('.topic')};
  });
  const status = document.getElementById('spResults');
  const clear = status.querySelector('button');
  const expanded = new Set();
  const selected = () => tabs.find(tab => tab.getAttribute('aria-current') === 'location')?.dataset.pane || sections[0].dataset.section;
  let tab = selected();
  function filterRows() {
    const terms = words(query.value);
    const searching = terms.length > 0;
    let count = 0;
    for (const {row, text, topic} of results) {
      row.hidden = searching && !match(text,terms);
      if (!row.hidden) count++;
      if (!topic) continue;
      if (expanded.has(topic)) {topic.open = false; expanded.delete(topic)}
      if (searching && !row.hidden && !topic.open && !match(fold(row.querySelector('span').textContent + ' ' + topic.querySelector('summary').textContent),terms)) {
        topic.open = true;
        expanded.add(topic);
      }
    }
    for (const group of subgroups) group.hidden = searching && !group.querySelector('.person:not([hidden])');
    for (const section of sections) section.hidden = searching ?
      !section.querySelector('.paperlist li:not([hidden]),.conference:not([hidden]),.person:not([hidden])') : section.dataset.section !== tab;
    for (const link of tabs) {
      if (!searching && link.dataset.pane === tab) link.setAttribute('aria-current','location');
      else link.removeAttribute('aria-current');
    }
    status.hidden = !searching;
    status.querySelector('span').textContent = count ? count + (count === 1 ? ' match' : ' matches') + ' across all sections' : 'No matches. Try a different name or topic.';
  }
  query.addEventListener('input',filterRows);
  clear.onclick = () => {query.value='';filterRows();query.focus()};
  query.addEventListener('keydown', e => {if (e.key === 'Escape' && query.value) {e.preventDefault();clear.click()}});
  document.addEventListener('sphere:section', () => {
    tab = selected();
    query.value = '';
    filterRows();
  });
  if (query.value) filterRows();
})();
