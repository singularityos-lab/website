const root = document.querySelector('.gs');
const ui = window.SintyUI;
const find = (name) => root.querySelector(`[data-${name}]`);

if (ui) {
  ui.heroScene(find('live-hero'));
}

if (ui) {
  const host = find('live-cpak');
  const origin = 'github.com/singularityos-lab/singularity-desktop';
  const api = ui.desk(host, {
    width: 880, height: 330, gutter: 0, bar: false, fit: false, rest: 5200, threshold: 0.3,
    layers: [{ win: true, name: 'leafs', cls: 'term', body: 'leafs', left: 40, top: 34, width: 800, height: 262 }],
    script: [
      { at: 500, fn: (a) => a.type('a', `cpak install ${origin}`, [], 34) },
      { at: 4000, fn: (a) => a.type('a', 'cpak system setup', ['<g>\u2713</g> cpak system integration is installed'], 46) },
      { at: 5800, fn: (a) => a.type('a', `cpak session enable ${origin} dev.sinty.singularity`, ['<g>\u2713</g> Session dev.sinty.singularity enabled'], 30) },
    ],
  });
  Object.assign(api.el.style, { position: 'absolute', left: '0', top: '0', transformOrigin: '0 0' });
  new MutationObserver(() => host.querySelectorAll('a').forEach((a) => { if (a.textContent === 'USH') a.textContent = 'laptop'; })).observe(host, { childList: true, subtree: true });
  host.querySelectorAll('a').forEach((a) => { if (a.textContent === 'USH') a.textContent = 'laptop'; });
  new ResizeObserver(() => { api.el.style.transform = `scale(${host.clientWidth / 880})`; }).observe(host);
}

const pressed = (group, chosen) => group.forEach((b) => b.setAttribute('aria-pressed', String(b === chosen)));
const every = (name) => [...root.querySelectorAll(`[data-${name}]`)];
const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;

const live = find('live-hero');
const walls = every('wall');

function paint(wall) {
  pressed(walls, wall);
  live.style.setProperty('--wall-live', `url('/news/sinty-os-27/wall/${wall.dataset.wall}.webp')`);
  live.style.setProperty('--accent-live', wall.dataset.accent);
}

walls.forEach((wall) => wall.addEventListener('click', () => paint(wall)));
paint(walls[0]);

const look = find('look');
const lookStage = find('live-look');
let lab = null;
if (ui) lab = ui.labScene(lookStage, { live: (key, value) => lab.setKey(key, value) });

const hues = every('hue');
hues.forEach((hue) => hue.addEventListener('click', () => {
  pressed(hues, hue);
  lookStage.style.setProperty('--accent-live', hue.dataset.hue);
  look.style.setProperty('--c', hue.dataset.ground);
}));

const mats = every('mat').filter((b) => b.dataset.text);
mats.forEach((mat) => mat.addEventListener('click', () => {
  pressed(mats, mat);
  find('mat-text').textContent = mat.dataset.text;
  lab?.set(mat.dataset.mat, 0.5);
}));

const views = every('view');
const files = ui?.filesViews(find('live-files'), (mode) => pressed(views, views.find((v) => v.dataset.view === mode)));
views.forEach((view) => view.addEventListener('click', () => {
  pressed(views, view);
  files?.show(view.dataset.view);
}));

const office = find('office');
const officeTabs = every('app');
const officeStage = find('live-office');
const made = {};
let turn = 0;

function tell(tab, step) {
  clearTimeout(turn);
  const steps = JSON.parse(tab.dataset.steps);
  find('cap').textContent = steps[step];
  made[tab.dataset.app]?.api?.frame(step);
  if (!calm && office.dataset.seen) turn = setTimeout(() => tell(tab, (step + 1) % steps.length), 4600);
}

function open(tab) {
  const id = tab.dataset.app;
  officeTabs.forEach((t) => {
    t.setAttribute('aria-selected', String(t === tab));
    t.tabIndex = t === tab ? 0 : -1;
  });
  office.style.setProperty('--c', tab.dataset.c);
  find('opens-text').textContent = tab.dataset.opens;
  if (ui && !made[id]) {
    const host = document.createElement('div');
    host.className = 'gs-live';
    Object.assign(host.style, { position: 'absolute', inset: '0', overflow: 'hidden' });
    host.setAttribute('role', 'img');
    host.setAttribute('aria-label', tab.textContent.trim());
    officeStage.append(host);
    made[id] = { host, api: ui.office(host, id) };
  }
  Object.entries(made).forEach(([name, item]) => { item.host.style.visibility = name === id ? '' : 'hidden'; });
  tell(tab, 0);
}

officeTabs.forEach((tab, i) => {
  tab.addEventListener('click', () => open(tab));
  tab.addEventListener('keydown', (event) => {
    const by = { ArrowRight: 1, ArrowLeft: -1 }[event.key];
    if (!by) return;
    event.preventDefault();
    const next = officeTabs[(i + by + officeTabs.length) % officeTabs.length];
    open(next);
    next.focus();
  });
});
open(officeTabs[0]);
new IntersectionObserver(([entry]) => {
  if (entry.isIntersecting === Boolean(office.dataset.seen)) return;
  if (entry.isIntersecting) office.dataset.seen = '1'; else delete office.dataset.seen;
  tell(officeTabs.find((t) => t.ariaSelected === 'true') ?? officeTabs[0], 0);
}, { threshold: 0.3 }).observe(officeStage);

const plain = (node) => {
  const walk = document.createTreeWalker(node, NodeFilter.SHOW_TEXT);
  while (walk.nextNode()) walk.currentNode.data = walk.currentNode.data.replace('USH', 'laptop');
};

const leafs = ui?.leafsScene(find('live-leafs'));
find('live-leafs').querySelectorAll('pre').forEach((pre) => {
  const cut = pre.innerHTML.lastIndexOf('pkg commands.');
  if (cut >= 0) pre.innerHTML = pre.innerHTML.slice(pre.innerHTML.indexOf('\n', cut) + 1).trimStart();
  plain(pre);
});
new IntersectionObserver(([entry]) => {
  if (pause.getAttribute('aria-pressed') === 'true') return;
  if (entry.isIntersecting) leafs?.state('run'); else leafs?.stop();
}).observe(find('live-leafs'));
const pause = find('pause');
pause.addEventListener('click', () => {
  const on = pause.getAttribute('aria-pressed') !== 'true';
  pause.setAttribute('aria-pressed', String(on));
  pause.textContent = on ? 'Resume the count' : 'Pause the count';
  leafs?.state(on ? 'paused' : 'run');
});

const section = find('distros');
const tabs = [...section.querySelectorAll('[role=tab]')];
const panels = tabs.map((tab) => document.getElementById(tab.getAttribute('aria-controls')));

function choose(index, focus) {
  tabs.forEach((tab, i) => {
    tab.setAttribute('aria-selected', String(i === index));
    tab.tabIndex = i === index ? 0 : -1;
    panels[i].hidden = i !== index;
  });
  section.style.setProperty('--c', tabs[index].dataset.c);
  if (focus) tabs[index].focus();
}

const named = () => panels.findIndex((panel) => `#${panel.id}` === location.hash);
tabs.forEach((tab, i) => {
  tab.addEventListener('click', () => {
    choose(i);
    history.replaceState(null, '', `#${panels[i].id}`);
  });
  tab.addEventListener('keydown', (event) => {
    const to = { ArrowDown: i + 1, ArrowRight: i + 1, ArrowUp: i - 1, ArrowLeft: i - 1, Home: 0, End: tabs.length - 1 }[event.key];
    if (to === undefined) return;
    event.preventDefault();
    choose((to + tabs.length) % tabs.length, true);
  });
});
addEventListener('hashchange', () => { if (named() >= 0) choose(named()); });
section.dataset.ready = '';
choose(Math.max(0, named()));
if (named() >= 0) section.scrollIntoView();

root.querySelectorAll('.gs-runs a').forEach((link) => link.addEventListener('click', (event) => {
  event.preventDefault();
  choose(panels.findIndex((panel) => `#${panel.id}` === link.getAttribute('href')));
  history.replaceState(null, '', link.getAttribute('href'));
  section.scrollIntoView({ behavior: calm ? 'auto' : 'smooth' });
}));

root.querySelectorAll('[data-copy]').forEach((block) => {
  const button = document.createElement('button');
  button.type = 'button';
  button.className = 'gs-copy';
  button.textContent = 'Copy';
  button.addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(block.querySelector('code').textContent);
      button.textContent = 'Copied';
    } catch {
      getSelection().selectAllChildren(block.querySelector('code'));
      button.textContent = 'Selected';
    }
    setTimeout(() => { button.textContent = 'Copy'; }, 1800);
  });
  block.append(button);
});
