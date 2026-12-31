(function () {
  var SUI = '/news/sinty-os-27/sui/';
  var calm = matchMedia('(prefers-reduced-motion: reduce)');
  var el = function (tag, cls, kids) {
    var e = document.createElement(tag); if (cls) e.className = cls;
    (Array.isArray(kids) ? kids : kids == null ? [] : [kids]).forEach(function (k) { e.append(k); });
    return e;
  };
  var icon = function (name) { var i = el('i', 'sui-ic'); i.style.setProperty('--i', 'url("' + SUI + name + '-symbolic.svg")'); return i; };
  var app = function (name, size) { var i = el('img'); i.src = '/news/sinty-os-27/appicons/' + name + '.svg'; i.alt = ''; i.width = i.height = size || 64; return i; };
  var click = function (node, fn) { node.classList.add('dd-hit'); node.addEventListener('click', fn); return node; };
  var row = function (title, sub, end, lead) {
    return el('div', 'sui-row', [].concat(lead ? icon(lead) : [], el('div', 'sui-rtext', [el('b', '', title)].concat(sub ? el('small', '', sub) : [])), end || []));
  };
  var group = function (title, rows, desc) {
    var head = title ? el('div', 'sui-ghead', [el('strong', '', title)].concat(desc ? el('span', '', desc) : [])) : [];
    return el('div', 'sui-group dd-group', [].concat(head, rows));
  };
  var toggle = function (on, fn) {
    var s = el('span', 'sui-switch' + (on ? ' on' : ''));
    return click(s, function () { s.classList.toggle('on'); if (fn) fn(s.classList.contains('on')); });
  };
  var pill = function (text, kind) { return el('span', 'sui-btn dd-btn' + (kind ? ' ' + kind : ''), text); };
  var bubble = function (name) { return el('span', 'dd-bub', icon(name)); };
  var write = function (node, text, done) {
    node.textContent = ''; var n = 0;
    var t = setInterval(function () { node.textContent = text.slice(0, ++n); if (n >= text.length) { clearInterval(t); if (done) done(); } }, 70);
  };
  var win = function (w, h, title, kids, bubs) {
    var body = el('div', 'dd-win-b', kids);
    var f = el('div', 'dd-win', [title ? el('b', 'dd-win-t', title) : '', el('div', 'dd-bubs', (bubs || []).concat(bubble('window-close'))), body]);
    f.style.width = w + 'px'; f.style.height = h + 'px'; f.body = body; return f;
  };

  var tall = function (h, px) { h.style.minHeight = px + 'px'; h.classList.add('dd-tall'); };

  // Every demo builds its piece and returns the steps that play while nobody uses it.
  var D = {
    'switch-row': function (h) {
      var s = toggle(false), b = toggle(true);
      h.append(group('Editor', [row('Check spelling', 'Underline words that are not in the dictionary', s), row('Wrap long lines', '', b)]));
      return [[900, s], [2300, b], [3700, s], [5100, b]];
    },
    'action-row': function (h) {
      var a = row('Shortcuts', 'Change the keys this app uses', icon('go-next'), 'preferences-system-time'), b = row('Storage', '1.2 GB', icon('go-next'), 'drive-harddisk');
      [a, b].forEach(function (r) { click(r, function () { r.classList.add('hot'); setTimeout(function () { r.classList.remove('hot'); }, 500); }); });
      h.append(group('', [a, b])); return [[900, a], [2500, b], [4200]];
    },
    'spin-row': function (h) {
      var n = 12, v = el('span', 'dd-num', '12'), set = function (d) { return function () { n = Math.max(6, Math.min(48, n + d)); v.textContent = n; }; };
      var m = click(el('span', 'dd-step', icon('list-remove')), set(-1)), p = click(el('span', 'dd-step', icon('list-add')), set(1));
      h.append(group('Text', [row('Size', 'From 6 to 48 points', el('span', 'dd-spin', [m, v, p]))])); return [[800, p], [1200, p], [1600, p], [3000, m], [3400, m], [3800, m], [5200]];
    },
    'entry-row': function (h) {
      var t = el('span', 'dd-type', 'Notes'), r = el('div', 'sui-row dd-entry', el('div', 'sui-rtext', [el('small', '', 'Name'), t]));
      t.contentEditable = 'plaintext-only'; t.spellcheck = false; t.setAttribute('role', 'textbox'); t.setAttribute('aria-label', 'Name');
      h.append(group('Notebook', [r])); return [[700, function () { r.classList.add('focus'); write(t, 'Travel notes'); }], [3600, function () { r.classList.remove('focus'); }], [5200, function () { t.textContent = 'Notes'; }]];
    },
    'password-row': function (h) {
      var shown = false, v = el('span', 'dd-type', '••••••••••••'), eye = click(el('span', 'dd-step', icon('view-reveal')), function () { shown = !shown; v.textContent = shown ? 'plum-canoe-41' : '••••••••••••'; });
      h.append(group('Server', [el('div', 'sui-row dd-entry', [el('div', 'sui-rtext', [el('small', '', 'Password'), v]), eye])])); return [[1200, eye], [3200, eye], [4800]];
    },
    'selection-row': function (h) {
      var names = ['Never', 'After 1 minute', 'After 5 minutes'], v = el('span', '', names[1]), menu = el('div', 'dd-menu');
      var r = click(row('Save by itself', '', el('span', 'sui-val', [v, icon('pan-down')])), function (e) { if (!menu.contains(e.target)) menu.classList.toggle('on'); });
      var items = names.map(function (n) { var i = click(el('div', 'dd-mi' + (n === names[1] ? ' on' : ''), [el('span', '', n), icon('object-select')]), function () { items.forEach(function (o) { o.classList.toggle('on', o === i); }); v.textContent = n; menu.classList.remove('on'); }); return i; });
      items.forEach(function (i) { menu.append(i); }); r.append(menu); h.append(group('Documents', [r])); tall(h, 236);
      return [[800, r], [2100, items[2]], [3900, r], [5000, items[1]], [6400]];
    },
    'expander-row': function (h) {
      var inner = el('div', 'dd-fold', el('div', '', [row('Host name', '', el('span', 'sui-val', 'studio')), row('Port', '', el('span', 'sui-val', '22'))])), arrow = icon('pan-down');
      var r = click(row('Advanced', 'Host name and port', arrow), function () { inner.classList.toggle('on'); arrow.classList.toggle('dd-turn'); });
      h.append(group('Connection', [r, inner])); tall(h, 216); return [[900, r], [3600, r], [5000]];
    },
    'confirm-row': function (h) {
      var ask = el('span', 'dd-ask'), del = pill('Delete', 'destructive'), no = pill('Cancel'), r = click(row('Delete the notebook', '42 notes', ask, 'user-trash'), function () { r.classList.add('dd-asking'); });
      ask.append(no, del); [no, del].forEach(function (b) { click(b, function (e) { e.stopPropagation(); r.classList.remove('dd-asking'); }); });
      h.append(group('', [r])); return [[900, r], [3000, no], [4400]];
    },
    'preferences-group': function (h) {
      h.append(group('Reading', [row('Open links in a new tab', '', toggle(true)), row('Text size', '', el('span', 'sui-val', '110%'))], 'How pages open and look.'));
    },
    'segmented': function (h) {
      var ind = el('i', 'dd-seg-i'), bar = el('div', 'dd-seg', ind), opts = ['Day', 'Week', 'Month'].map(function (n) { return click(el('span', '', n), function (e) { pick(e.currentTarget); }); });
      var pick = function (o) { opts.forEach(function (x) { x.classList.toggle('on', x === o); }); ind.style.left = o.offsetLeft + 'px'; ind.style.width = o.offsetWidth + 'px'; };
      opts.forEach(function (o) { bar.append(o); }); h.append(bar); requestAnimationFrame(function () { pick(opts[1]); });
      if (document.fonts) document.fonts.ready.then(function () { pick(bar.querySelector('.on')); });
      return [[900, opts[2]], [2300, opts[0]], [3700, opts[1]], [5000]];
    },
    'chips': function (h) {
      var bar = el('div', 'dd-chips'), all = ['Work', 'Garden', 'Recipes', 'Lisbon'].map(function (n, i) {
        var x = click(el('span', 'dd-x', icon('window-close')), function (e) { e.stopPropagation(); c.classList.add('gone'); setTimeout(function () { c.classList.remove('gone'); }, 1800); });
        var c = click(el('span', 'dd-chip' + (i ? '' : ' on'), [n, x]), function () { all.forEach(function (o) { o.c.classList.toggle('on', o.c === c); }); }); return { c: c, x: x };
      });
      all.forEach(function (o) { bar.append(o.c); }); h.append(bar); return [[900, all[2].c], [2300, all[3].x], [4900, all[0].c], [6200]];
    },
    'sidebar': function (h) {
      var list = [['folder', 'All notes', '42'], ['starred', 'Favorites', '6'], ['user-trash', 'Trash', '']], title = el('h5', '', 'All notes'), rows = list.map(function (l) {
        var r = click(el('div', 'dd-srow', [icon(l[0]), el('span', '', l[1]), el('em', '', l[2])]), function () { rows.forEach(function (o) { o.classList.toggle('on', o === r); }); title.textContent = l[1]; }); return r;
      });
      rows[0].classList.add('on'); h.append(win(480, 250, '', [el('div', 'dd-side', [el('small', '', 'Library')].concat(rows)), el('div', 'dd-main', title)], [bubble('list-add')])); return [[1000, rows[1]], [2500, rows[2]], [4000, rows[0]], [5400]];
    },
    'tabs': function (h) {
      var bar = el('div', 'dd-tabs'), page = el('div', 'dd-page'), n = 1, pick = function (t) { [].forEach.call(bar.children, function (o) { o.classList.toggle('on', o === t); }); page.textContent = t.dataset.t; bar.classList.toggle('many', bar.children.length > 1); };
      var add = function (name) { var x = el('span', 'dd-x', icon('window-close')), t = click(el('span', 'dd-tab', [el('span', '', name), x]), function () { pick(t); }); t.dataset.t = name; click(x, function (e) { e.stopPropagation(); if (bar.children.length > 1) { t.remove(); pick(bar.lastChild); } }); bar.append(t); pick(t); t.x = x; return t; };
      var plus = click(bubble('tab-new'), function () { add('Document ' + ++n); }); plus.firstChild.style.setProperty('--i', 'url("' + SUI + 'list-add-symbolic.svg")');
      add('Document 1'); h.append(win(480, 220, '', [el('div', 'dd-col', [bar, page])], [plus]));
      return [[900, plus], [2100, plus], [3600, function () { pick(bar.firstChild); }], [5000, function () { while (bar.children.length > 1) bar.lastChild.remove(); n = 1; pick(bar.firstChild); }], [6200]];
    },
    'split-view': function (h) {
      var names = ['Ada', 'Bruno', 'Carla'], who = el('h5', '', 'Ada'), back = el('span', 'dd-back', icon('go-previous')), main = el('div', 'dd-main', [back, who, el('p', '', 'The detail of what is selected in the list.')]);
      var w, rows = names.map(function (n) { var r = click(el('div', 'dd-srow', [icon('avatar-default'), el('span', '', n)]), function () { rows.forEach(function (o) { o.classList.toggle('on', o === r); }); who.textContent = n; w.classList.add('detail'); }); return r; });
      rows[0].classList.add('on'); click(back, function () { w.classList.remove('detail'); });
      w = win(480, 230, '', [el('div', 'dd-side', rows), main]); w.classList.add('dd-split'); h.append(w);
      return [[1000, rows[1]], [2300, function () { w.style.width = '250px'; w.classList.add('narrow'); w.classList.remove('detail'); }], [3600, rows[2]], [5000, back], [6200, function () { w.style.width = '480px'; w.classList.remove('narrow', 'detail'); }], [7600]];
    },
    'context-menu': function (h) {
      var m = el('div', 'dd-menu dd-free'), w = win(480, 230, '', el('div', 'dd-files', ['folder-documents', 'folder-pictures', 'folder-music'].map(function (f) { var i = el('img'); i.src = SUI + 'c-' + f + '.svg'; i.alt = ''; return el('span', '', [i, f.slice(7, 8).toUpperCase() + f.slice(8)]); })));
      [['document-open', 'Open'], ['edit-copy', 'Copy'], ['user-trash', 'Move to Trash']].forEach(function (x) { m.append(click(el('div', 'dd-mi', [icon(x[0]), el('span', '', x[1])]), function () { m.classList.remove('on'); })); });
      var open = function (x, y) { m.style.left = x + 'px'; m.style.top = y + 'px'; m.classList.add('on'); }; w.body.append(m);
      w.addEventListener('contextmenu', function (e) { e.preventDefault(); var b = w.getBoundingClientRect(), k = b.width / w.offsetWidth; open(Math.min((e.clientX - b.left) / k, 280), Math.min((e.clientY - b.top) / k, 110)); });
      w.addEventListener('click', function (e) { if (!m.contains(e.target)) m.classList.remove('on'); }); h.append(w);
      return [[900, function () { open(210, 90); }], [3600, function () { m.classList.remove('on'); }], [5000]];
    },
    'app-window': function (h) {
      var b = [bubble('document-new'), bubble('edit-find'), bubble('open-menu')]; b.forEach(function (x) { click(x, function () { x.classList.add('press'); setTimeout(function () { x.classList.remove('press'); }, 220); }); });
      h.append(win(480, 250, 'Notes', el('div', 'dd-page dd-lines', [el('i'), el('i'), el('i'), el('i')]), b)); return [[900, b[0]], [2000, b[1]], [3100, b[2]], [4600]];
    },
    'confirm-dialog': function (h) {
      var w = win(480, 270, 'Notes', el('div', 'dd-page dd-lines', [el('i'), el('i'), el('i')])), no = pill('Cancel'), go = pill('Delete', 'destructive'), d = el('div', 'dd-dlg', [icon('user-trash'), el('h5', '', 'Delete this note?'), el('p', '', 'It cannot be recovered.'), el('div', 'sui-btns', [no, go])]);
      var ask = click(bubble('user-trash'), function () { d.classList.add('on'); }); [no, go].forEach(function (b) { click(b, function () { d.classList.remove('on'); }); });
      w.querySelector('.dd-bubs').prepend(ask); w.append(d); h.append(w); return [[900, ask], [3400, no], [4900]];
    },
    'app-dialog': function (h) {
      var f = el('span', 'dd-type', ''), x = bubble('window-close'), d = el('div', 'dd-dlg dd-card', [el('div', 'dd-dh', [el('b', '', 'New notebook'), x]), group('', [el('div', 'sui-row dd-entry', el('div', 'sui-rtext', [el('small', '', 'Name'), f]))]), el('div', 'dd-end', pill('Create', 'suggested'))]);
      var w = win(480, 290, 'Notes', el('div', 'dd-page dd-lines', [el('i'), el('i'), el('i')])), add = click(bubble('list-add'), function () { d.classList.add('on'); }), shut = function () { d.classList.remove('on'); f.textContent = ''; };
      click(x, shut); click(d.querySelector('.suggested'), shut); w.querySelector('.dd-bubs').prepend(add); w.append(d); h.append(w); return [[900, add], [1700, function () { write(f, 'Recipes'); }], [3600, d.querySelector('.suggested')], [5000]];
    },
    'welcome-page': function (h) {
      var a = [['document-new', 'New note'], ['document-open', 'Open a notebook']].map(function (x) { return click(row(x[1], '', icon('go-next'), x[0]), function () {}); });
      h.append(win(480, 330, '', el('div', 'dd-center', [app('notes', 88), el('h5', '', 'Notes'), el('p', '', 'Write it down and find it on every device.'), group('', a)])));
    },
    'status-page': function (h) {
      var find = el('span', 'dd-type', ''), s = el('div', 'dd-center dd-status', [icon('edit-find'), el('h5', '', 'No notes found'), el('p', '', 'Try other words.')]), l = el('div', 'dd-results', ['Lisbon, day one', 'Lisbon, what to eat'].map(function (t) { return el('div', 'dd-srow', [icon('text-x-generic'), el('span', '', t)]); }));
      h.append(win(480, 250, '', el('div', 'dd-col', [el('div', 'sui-search dd-find', [icon('edit-find'), find]), s, l]))); var w = h.querySelector('.dd-win');
      write(find, 'Lisbona'); w.classList.add('empty');
      return [[600, function () { w.classList.add('empty'); write(find, 'Lisbona'); }], [3200, function () { write(find, 'Lisbon', function () { w.classList.remove('empty'); }); }], [6000]];
    },
    'toast': function (h) {
      var undo = el('b', 'dd-undo', 'Undo'), t = el('div', 'dd-toast', [el('span', '', 'Note moved to Trash'), undo]), li = el('div', 'dd-srow', [icon('text-x-generic'), el('span', '', 'Lisbon, day one')]), w = win(480, 230, '', el('div', 'dd-results', [li, el('div', 'dd-srow', [icon('text-x-generic'), el('span', '', 'Garden')])]));
      var bin = click(bubble('user-trash'), function () { li.classList.add('gone'); t.classList.add('on'); }); click(undo, function () { li.classList.remove('gone'); t.classList.remove('on'); });
      w.querySelector('.dd-bubs').prepend(bin); w.append(t); h.append(w); return [[900, bin], [3200, undo], [4800]];
    },
    'banner': function (h) {
      var go = click(el('b', 'dd-undo', 'Reconnect'), function () { b.classList.add('gone'); setTimeout(function () { b.classList.remove('gone'); }, 1800); }), b = el('div', 'dd-banner', [icon('dialog-warning'), el('span', '', 'The server does not answer. Changes stay on this computer.'), go]);
      h.append(win(480, 200, 'Notes', el('div', 'dd-col', [b, el('div', 'dd-page dd-lines', [el('i'), el('i'), el('i')])]))); return [[1800, go], [5000]];
    },
    'progress': function (h) {
      var c = document.createElementNS('http://www.w3.org/2000/svg', 'svg'), t = el('b', '', '0%'); c.setAttribute('viewBox', '0 0 100 100'); c.innerHTML = '<circle cx="50" cy="50" r="43"/><circle cx="50" cy="50" r="43" pathLength="100"/>';
      var set = function (v) { c.lastChild.style.strokeDasharray = v + ' 100'; t.textContent = v + '%'; }; set(64); h.append(el('div', 'dd-ring', [c, t]));
      return [0, 18, 37, 64, 82, 100].map(function (v, i) { return [600 + i * 700, function () { set(v); }]; }).concat([[5600]]);
    },
    'sparkline': function (h) {
      var v = [], c = document.createElementNS('http://www.w3.org/2000/svg', 'svg'), t = el('span', 'sui-val', ''); c.setAttribute('viewBox', '0 0 120 32'); c.setAttribute('class', 'dd-spark');
      var next = function () { var l = v.length ? v[v.length - 1] : 40; v.push(Math.max(6, Math.min(94, l + (Math.sin(v.seed = (v.seed || 0) + 1.7) * 22)))); if (v.length > 24) v.shift(); t.textContent = Math.round(v[v.length - 1]) + '%'; c.innerHTML = '<path d="' + v.map(function (y, i) { return (i ? 'L' : 'M') + i * 120 / 23 + ' ' + (30 - y * 0.28); }).join('') + '"/>'; };
      for (var i = 0; i < 24; i++) next(); h.append(group('', [row('Processor', '', [c, t], 'computer')])); return [1, 2, 3, 4, 5, 6].map(function (n) { return [n * 450, next]; });
    },
    'skeleton': function (h) {
      var l = el('div', 'dd-results', ['Ada Conti', 'Bruno Sala', 'Carla Neri'].map(function (n) { return el('div', 'dd-person', [el('span', 'dd-av', n[0]), el('span', '', [el('b', '', n), el('small', '', 'Online')])]); }));
      h.append(win(400, 230, '', l)); l.classList.add('wait'); return [[0, function () { l.classList.add('wait'); }], [2600, function () { l.classList.remove('wait'); }], [5000]];
    },
    'icon-button': function (h) {
      var tip = el('span', 'dd-tip', 'Add to favorites'), b = click(el('span', 'dd-ib', [icon('ph-staro'), tip]), function () { var on = b.classList.toggle('on'); b.firstChild.style.setProperty('--i', 'url("' + SUI + (on ? 'starred' : 'ph-staro') + '-symbolic.svg")'); });
      h.append(b); tall(h, 150); return [[700, function () { b.classList.add('hover'); }], [2000, b], [3600, b], [4400, function () { b.classList.remove('hover'); }], [5400]];
    },
    'search-entry': function (h) {
      var t = el('span', 'dd-type', ''), s = el('div', 'sui-search dd-find', [icon('edit-find'), t]); t.contentEditable = 'plaintext-only'; t.setAttribute('role', 'textbox'); t.setAttribute('aria-label', 'Search'); h.append(s);
      return [[600, function () { s.classList.add('focus'); write(t, 'garden'); }], [3200, function () { t.textContent = ''; s.classList.remove('focus'); }], [4400]];
    },
    'color-button': function (h) {
      var chip = el('i', 'dd-col-c'), menu = el('div', 'dd-menu dd-cols'), b = click(row('Page color', '', chip), function (e) { if (!menu.contains(e.target)) menu.classList.toggle('on'); });
      var cs = ['#fdf6e3', '#e8f0fe', '#e6f4ea', '#fce8e6', '#2b2b2b', '#ffffff'].map(function (c) { var s = click(el('i'), function () { chip.style.background = c; menu.classList.remove('on'); }); s.style.background = c; menu.append(s); return s; });
      chip.style.background = '#fdf6e3'; b.append(menu); h.append(group('', [b])); tall(h, 190); return [[800, b], [2100, cs[2]], [3700, b], [4900, cs[0]], [6200]];
    },
    'quick-tile': function (h) {
      var mk = function (i, t, s, on) { var sub = el('small', '', on ? s : 'Off'), b = click(el('div', 'dd-tile' + (on ? ' on' : ''), [icon(i), el('span', '', [el('b', '', t), sub])]), function () { sub.textContent = b.classList.toggle('on') ? s : 'Off'; }); return b; };
      var a = mk('network-wireless', 'Wi-Fi', 'Home', true), b = mk('weather-clear-night', 'Night Light', 'Until 7:00', false); h.append(el('div', 'dd-tiles', [a, b])); return [[900, b], [2600, a], [3800, a], [5000, b], [6000]];
    },
    'step-island': function (h) {
      var names = ['Welcome', 'Account', 'Done'], n = 0, t = el('h5', '', names[0]), dots = names.map(function () { return el('i'); }), back = click(el('span', 'dd-step', icon('go-previous')), function () { go(-1); }), next = click(pill('Next', 'suggested'), function () { go(1); });
      var go = function (d) { n = (n + d + 3) % 3; t.textContent = names[n]; dots.forEach(function (x, i) { x.classList.toggle('on', i === n); }); back.style.visibility = n ? '' : 'hidden'; next.textContent = n === 2 ? 'Finish' : 'Next'; };
      h.append(win(480, 230, '', el('div', 'dd-center', t))); h.firstChild.append(el('div', 'dd-island', [back, el('span', 'dd-dots', dots), next])); go(0); return [[1000, next], [2400, next], [3800, back], [5000, back], [6000]];
    },
    'avatar': function (h) { h.append(el('div', 'dd-avs', [['AC', '#c64600'], ['BS', '#1a5fb4'], ['CN', '#26a269'], ['DM', '#813d9c']].map(function (a) { var s = el('span', 'dd-av', a[0]); s.style.background = a[1]; return s; }))); }
  };

  window.DevDemos = { el: el, icon: icon, app: app, click: click, row: row, group: group, toggle: toggle, pill: pill, bubble: bubble, write: write, win: win, tall: tall, demos: D };

  var mount = function (host) {
    var make = D[host.dataset.demo]; if (!make) { host.remove(); return; }
    var stage = el('div', 'sui sui-app dd-stage'), theme = function () { stage.dataset.suiTheme = document.documentElement.dataset.theme === 'light' && ('developerPortal' in document.documentElement.dataset || document.querySelector('[data-kit]')) ? 'light' : 'dark'; };
    theme(); new MutationObserver(theme).observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });
    host.append(stage); var steps = make(stage), dot = el('i', 'dd-dot'), timers = [], seen = false, mine = false;
    stage.append(dot);
    var fit = function () { var k = Math.min(1, (host.clientWidth - 32) / 480); stage.style.zoom = k < 1 ? k.toFixed(3) : ''; }; new ResizeObserver(fit).observe(host);
    var stop = function () { timers.forEach(clearTimeout); timers = []; dot.classList.remove('on'); };
    var press = function (node) {
      var a = node.getBoundingClientRect(), b = stage.getBoundingClientRect(), k = b.width / stage.offsetWidth || 1;
      dot.style.left = (a.left - b.left + a.width / 2) / k + 'px'; dot.style.top = (a.top - b.top + a.height / 2) / k + 'px'; dot.classList.add('on');
      timers.push(setTimeout(function () { dot.classList.add('down'); node.click(); setTimeout(function () { dot.classList.remove('down'); }, 180); }, 480));
    };
    var play = function () {
      if (!steps || calm.matches || mine || !seen) return; stop();
      steps.forEach(function (s) { timers.push(setTimeout(function () { if (!s[1]) return; if (typeof s[1] === 'function') { dot.classList.remove('on'); s[1](); } else press(s[1]); }, s[0])); });
      timers.push(setTimeout(play, steps[steps.length - 1][0] + 1400));
    };
    stage.addEventListener('pointerdown', function (e) { if (e.isTrusted) { mine = true; stop(); } });
    stage.addEventListener('pointerenter', function (e) { if (e.pointerType === 'mouse') { mine = true; stop(); } });
    stage.addEventListener('pointerleave', function () { setTimeout(function () { mine = false; play(); }, 1500); });
    new IntersectionObserver(function (es) { seen = es[es.length - 1].isIntersecting; if (seen) play(); else stop(); }, { threshold: 0.4 }).observe(host);
  };
  var start = function () { document.querySelectorAll('[data-demo]:empty').forEach(mount); };
  if (document.readyState !== 'complete') document.addEventListener('DOMContentLoaded', start); else start();
})();
