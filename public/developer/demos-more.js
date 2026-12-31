(function () {
  var K = window.DevDemos, el = K.el, icon = K.icon, click = K.click, row = K.row, group = K.group, toggle = K.toggle, pill = K.pill, bubble = K.bubble, write = K.write, win = K.win, tall = K.tall, D = K.demos;
  var lines = function (n) { var a = []; while (n--) a.push(el('i')); return a; };
  var choice = function (names, at, fn) {
    var bar = el('div', 'dd-pick'), all = names.map(function (n, i) { return click(el('span', i === at ? 'on' : '', n), function () { all.forEach(function (o, j) { o.classList.toggle('on', j === i); }); fn(i); }); });
    all.forEach(function (o) { bar.append(o); }); bar.all = all; return bar;
  };
  var range = function (min, max, at, fn) { var r = el('input', 'dd-range'); r.type = 'range'; r.min = min; r.max = max; r.value = at; r.addEventListener('input', function () { fn(+r.value); }); return r; };
  var glide = function (r, to) { return function () { var from = +r.value, t0 = performance.now(); (function go(now) { var t = Math.min(1, (now - t0) / 700); r.value = from + (to - from) * t; r.dispatchEvent(new Event('input')); if (t < 1) requestAnimationFrame(go); })(t0); }; };

  D['collab'] = function (h) {
    var text = ['Bring the map', 'Bring the map and two torches'], bodies = [], cur = [];
    var side = function (name, other, col) {
      var b = el('span', 'dd-ctext', text[0]), c = el('i', 'dd-cur'), tag = el('em', '', other); c.append(tag); c.style.setProperty('--c', col); bodies.push(b); cur.push(c);
      var w = win(228, 170, name, el('div', 'dd-note', [b, c])); return w;
    };
    h.append(el('div', 'dd-pair', [side('Anna', 'Marco', '#e66100'), side('Marco', 'Anna', '#3584e4')]));
    var put = function (t, who) { bodies.forEach(function (b) { b.textContent = t; }); cur[0].classList.toggle('on', who === 1); cur[1].classList.toggle('on', who === 0); };
    var type = function (from, add, who) { return function () { for (var i = 0; i <= add.length; i++) (function (n) { setTimeout(function () { put(from + add.slice(0, n), who); }, n * 70); })(i); }; };
    put(text[0], 1);
    return [[300, function () { put(text[0], 1); }], [900, type(text[0], ' and two torches', 1)], [3300, type(text[1], '. I have rope', 0)], [5600]];
  };
  D['notification'] = function (h) {
    var reply = el('span', 'dd-field', 'Reply'), send = pill('Send', 'suggested'), extra = el('div', 'dd-nrow', [reply, send]);
    var head = el('div', 'dd-nhead', [K.app('messages', 38), el('div', 'sui-rtext', [el('b', '', 'Giulia'), el('small', '', 'Are we still on for eight?')])]);
    var card = el('div', 'dd-notif', [head, extra]), sc = el('div', 'dd-scene', card);
    var come = function () { reply.textContent = 'Reply'; card.classList.remove('gone', 'open'); };
    click(head, function () { card.classList.toggle('open'); }); click(send, function () { card.classList.add('gone'); });
    h.append(sc); card.classList.add('gone'); requestAnimationFrame(come);
    return [[200, come], [1500, head], [2600, function () { write(reply, 'Yes, see you there'); }], [4700, send], [6000]];
  };
  D['permission'] = function (h) {
    var out = el('div', 'dd-say', 'Not asked yet'), ask = el('div', 'dd-ask');
    var show = function () { ask.classList.remove('gone'); out.textContent = 'The app waits for the answer'; };
    var end = function (t) { return function () { ask.classList.add('gone'); out.textContent = t; }; };
    var no = click(pill('Don\u2019t Allow'), end('The call returns denied')), yes = click(pill('Allow', 'suggested'), end('The app gets the microphone'));
    ask.append(icon('audio-input-microphone'), el('b', '', 'Recorder wants to use the microphone'), el('div', 'dd-nrow', [no, yes]));
    h.append(el('div', 'dd-scene dd-mid', ask), out); show();
    return [[200, show], [1800, yes], [3600, show], [5200, no], [6900]];
  };
  D['view-edge'] = function (h) {
    var pic = el('div', 'dd-photo'), list = el('div', 'dd-results', ['Lisbon, day one', 'Garden', 'Recipes', 'Reading list'].map(function (t) { return el('div', 'dd-srow', [icon('text-x-generic'), el('span', '', t)]); }));
    var w = win(480, 250, '', [pic, list], [bubble('edit-find'), bubble('open-menu')]); w.classList.add('dd-edge');
    var b = choice(['Bubbles over the content', 'Strip above it'], 0, function (i) { w.classList.toggle('strip', i === 1); });
    h.append(b, w); return [[1200, b.all[1]], [3400, b.all[0]], [5000]];
  };
  D['accent'] = function (h) {
    var w = win(480, 200, 'Notes', el('div', 'dd-side dd-wide', [el('div', 'dd-srow on', [icon('folder'), el('span', '', 'All notes')]), el('div', 'dd-srow', [icon('starred'), el('span', '', 'Favorites')])]));
    w.append(el('div', 'dd-corner', pill('New note', 'suggested')));
    var cs = ['#3584e4', '#2190a4', '#3a944a', '#c88800', '#ed5b00', '#e62d42', '#d56199', '#9141ac', '#6f8396'].map(function (c) { var s = click(el('i', c === '#3584e4' ? 'on' : ''), function () { h.style.setProperty('--acc', c); cs.forEach(function (o) { o.classList.toggle('on', o === s); }); }); s.style.background = c; return s; });
    h.append(el('div', 'dd-dots2', cs), w); return [[900, cs[2]], [2100, cs[4]], [3300, cs[7]], [4600, cs[0]], [5600]];
  };
  D['text-size'] = function (h) {
    var g = group('Reading', [row('Open links in a new tab', 'Keep the page you are on', toggle(true)), row('Text size', '', el('span', 'sui-val', '100%'))]), v = g.querySelector('.sui-val');
    var set = function (n) { g.style.fontSize = 14 * n / 100 + 'px'; v.textContent = Math.round(n) + '%'; }, r = range(100, 150, 100, set);
    h.append(g, r); tall(h, 230); g.classList.add('dd-em'); return [[900, glide(r, 140)], [3400, glide(r, 100)], [4800]];
  };
  D['material'] = function (h) {
    var p = el('div', 'dd-glass', [el('b', '', 'Glass'), el('span', '', 'What is behind stays part of the picture.')]), s = el('div', 'dd-scene', p), names = ['Off', 'Blur', 'Glass', 'Liquid'];
    var b = choice(names, 3, function (i) { p.dataset.kind = names[i].toLowerCase(); p.firstChild.textContent = names[i]; }); p.dataset.kind = 'liquid'; p.firstChild.textContent = 'Liquid';
    p.addEventListener('pointerdown', function (e) { var k = s.getBoundingClientRect().width / s.offsetWidth, x = e.clientX / k - p.offsetLeft, y = e.clientY / k - p.offsetTop; p.setPointerCapture(e.pointerId); p.onpointermove = function (m) { p.style.left = Math.max(0, Math.min(230, m.clientX / k - x)) + 'px'; p.style.top = Math.max(0, Math.min(150, m.clientY / k - y)) + 'px'; }; });
    p.addEventListener('pointerup', function () { p.onpointermove = null; });
    var to = function (x, y) { return function () { p.style.left = x + 'px'; p.style.top = y + 'px'; }; };
    h.append(b, s); return [[600, to(190, 120)], [2000, to(30, 40)], [3400, b.all[1]], [4900, b.all[0]], [6400, b.all[3]], [7400]];
  };
  D['motion'] = function (h) {
    var track = function (name, mode) { var d = el('i'), t = el('div', 'dd-lane ' + mode, [el('span', '', name), el('div', '', d)]); return t; };
    var all = [track('1x', 'one'), track('2x', 'two'), track('Reduce Motion', 'none')], go = click(pill('Open', 'suggested'), function () { h.classList.toggle('dd-gone'); });
    h.append(el('div', 'dd-lanes', all), go); return [[900, go], [3400, go], [5400]];
  };
  D['focus-remote'] = function (h) {
    var names = ['files', 'photos', 'music', 'calendar'], n = 0, items = names.map(function (a) { return el('div', 'dd-tvi', [K.app(a, 72), el('span', '', a[0].toUpperCase() + a.slice(1))]); }), shelf = el('div', 'dd-tv', items);
    var key = function (i, d) { return click(el('span', 'dd-key', icon(i)), function () { move(d); }); }, l = key('go-previous', -1), r = key('go-next', 1), ok = click(el('span', 'dd-key dd-ok', 'OK'), function () { items[n].classList.add('go'); setTimeout(function () { items[n].classList.remove('go'); }, 260); });
    var move = function (d) { n = Math.max(0, Math.min(3, n + d)); items.forEach(function (o, i) { o.classList.toggle('on', i === n); }); }; move(0);
    shelf.tabIndex = 0; shelf.setAttribute('role', 'group'); shelf.setAttribute('aria-label', 'Apps, use the arrow keys'); shelf.addEventListener('keydown', function (e) { if (e.key === 'ArrowRight') move(1); else if (e.key === 'ArrowLeft') move(-1); else if (e.key === 'Enter') ok.click(); else return; e.preventDefault(); });
    h.append(shelf, el('div', 'dd-pad', [l, ok, r])); return [[900, r], [1800, r], [2800, ok], [4000, l], [4800, l], [5800]];
  };
  D['long-press'] = function (h) {
    var m = el('div', 'dd-menu dd-free dd-touch', [['document-open', 'Open'], ['edit-copy', 'Copy'], ['user-trash', 'Move to Trash']].map(function (x) { return click(el('div', 'dd-mi', [icon(x[0]), el('span', '', x[1])]), function () { m.classList.remove('on'); }); }));
    var f = el('div', 'dd-hold', [el('i'), icon('text-x-generic'), el('span', '', 'Lisbon, day one')]), timer; m.style.left = '130px'; m.style.top = '92px';
    var down = function () { f.classList.add('press'); timer = setTimeout(function () { m.classList.add('on'); f.classList.remove('press'); }, 520); }, up = function () { clearTimeout(timer); f.classList.remove('press'); };
    f.addEventListener('pointerdown', function (e) { if (e.isTrusted) { m.classList.remove('on'); down(); } }); f.addEventListener('pointerup', up); f.addEventListener('pointerleave', up);
    h.append(f, m); tall(h, 250); return [[900, function () { m.classList.remove('on'); down(); }], [3600, function () { m.classList.remove('on'); }], [4800]];
  };
  D['shortcut'] = function (h) {
    var keys = el('div', 'dd-caps', [el('kbd', '', 'Ctrl'), el('kbd', '', 'F')]), t = el('span', 'dd-type', ''), s = el('div', 'sui-search dd-find dd-hide', [icon('edit-find'), t]), w = win(480, 190, 'Notes', el('div', 'dd-page dd-lines', lines(4)));
    w.append(s); var tap = function (on) { return function () { keys.classList.add('press'); setTimeout(function () { keys.classList.remove('press'); }, 260); s.classList.toggle('show', on); t.textContent = ''; if (on) write(t, 'garden'); }; };
    h.append(w, keys); return [[900, tap(true)], [3600, tap(false)], [4800]];
  };
  D['input-purpose'] = function (h) {
    var keys = el('div', 'dd-kb'), t = el('span', 'dd-type', ''), lab = el('small', '', 'Name'), e = el('div', 'sui-row dd-entry focus', el('div', 'sui-rtext', [lab, t]));
    var sets = [['Name', 'Ada Conti', ['qwertyuiop', 'asdfghjkl', 'zxcvbnm'], ' '], ['Email', 'ada@example.org', ['qwertyuiop', 'asdfghjkl', 'zxcvbnm'], '@ .'], ['Code', '482 913', ['123', '456', '789', '0'], ''], ['Password', '••••••••', ['1234567890', 'qwertyuiop', 'asdfghjkl', 'zxcvbnm'], ' ']];
    var set = function (i) { var s = sets[i]; lab.textContent = s[0]; keys.className = 'dd-kb k' + i; keys.replaceChildren.apply(keys, s[2].map(function (r, n) { return el('div', '', r.split('').concat(s[3] && n === s[2].length - 1 ? s[3].split(' ').filter(Boolean) : []).map(function (c) { return el('span', '', c); })); })); write(t, s[1]); };
    var b = choice(['Free form', 'Email', 'Digits', 'Password'], 0, set); set(0); h.append(b, group('', [e]), keys); tall(h, 300); return [[1800, b.all[1]], [4000, b.all[2]], [6000, b.all[3]], [8000, b.all[0]], [9400]];
  };
  D['form-factor'] = function (h) {
    var rows = ['All notes', 'Favorites', 'Trash'].map(function (n, i) { return el('div', 'dd-srow' + (i ? '' : ' on'), [icon(['folder', 'starred', 'user-trash'][i]), el('span', '', n)]); }), w = win(440, 230, '', [el('div', 'dd-side', rows), el('div', 'dd-main', [el('h5', '', 'Lisbon, day one'), el('div', 'dd-lines dd-in', lines(4))])], [bubble('list-add')]);
    var ids = ['desktop', 'tablet', 'phone', 'tv', 'watch'], b = choice(['Desktop', 'Tablet', 'Phone', 'TV', 'Watch'], 0, function (i) { w.dataset.ff = ids[i]; }); w.classList.add('dd-ff'); w.dataset.ff = 'desktop'; w.append(el('span', 'dd-pill'));
    h.append(b, el('div', 'dd-ffbox', w)); return [[1200, b.all[1]], [3000, b.all[2]], [4800, b.all[3]], [6600, b.all[4]], [8400, b.all[0]], [9600]];
  };
  D['symbolic'] = function (h) {
    var names = ['edit-copy', 'window-close', 'go-previous', 'edit-find', 'folder', 'starred', 'user-trash', 'list-add', 'open-menu', 'document-open', 'document-new', 'network-wireless', 'computer', 'drive-harddisk', 'dialog-warning', 'object-select'], label = el('code', 'dd-name', 'edit-copy-symbolic');
    var cells = names.map(function (n) { var c = click(el('span', '', icon(n)), function () { label.textContent = n + '-symbolic'; cells.forEach(function (o) { o.classList.toggle('on', o === c); }); }); c.addEventListener('pointerenter', function (e) { if (e.pointerType === 'mouse') c.click(); }); return c; }); cells[0].classList.add('on');
    var g = el('div', 'dd-syms', cells); h.append(g, label); return [[800, cells[5]], [1900, cells[11]], [3000, cells[6]], [4100, cells[0]], [5200]];
  };

  D['sit-box'] = function (h) {
    var a = el('span', 'dd-w a', 'Icon'), t = el('span', 'dd-w b', 'Label'), c = el('span', 'dd-w c', 'Button'), box = el('div', 'dd-box', [a, t, c]), wrap = el('div', 'dd-boxw', box), code = el('code', 'dd-name', '');
    var say = function () { code.textContent = t.classList.contains('grow') ? 'label.SetHexpand(true)' : 'label.SetHexpand(false)'; }, r = range(240, 440, 380, function (v) { wrap.style.width = v + 'px'; });
    var b = click(pill('Hexpand'), function () { t.classList.toggle('grow'); say(); }); wrap.style.width = '380px'; say(); h.append(wrap, code, el('div', 'dd-ctl', [b, r])); return [[900, b], [2300, glide(r, 250)], [3600, glide(r, 430)], [5000, b], [6200, glide(r, 380)], [7400]];
  };
  D['sit-tree'] = function (h) {
    var parts = [['Window', 'w'], ['Box', 'x'], ['Label', 'l'], ['Button', 'b']], pic = el('div', 'dd-tp', [el('div', 'x', [el('span', 'l', '3 notes'), el('span', 'b', 'Add')])]);
    var show = function (i) { items.forEach(function (o, j) { o.classList.toggle('on', i === j); }); pic.dataset.on = parts[i][1]; }, items = parts.map(function (p, i) { var o = click(el('div', 'dd-node n' + i, p[0]), function () { show(i); }); o.addEventListener('pointerenter', function (e) { if (e.pointerType === 'mouse') show(i); }); return o; });
    show(0); h.append(el('div', 'dd-tree', [el('div', 'dd-nodes', items), pic])); return [[900, items[1]], [2000, items[2]], [3100, items[3]], [4200, items[0]], [5300]];
  };
  D['sit-frame'] = function (h) {
    var steps = [['UI thread', 'Layout', 'Sizes and places'], ['UI thread', 'Snapshot', 'What each widget paints'], ['Render thread', 'Vulkan', 'The GPU draws it'], ['Compositor', 'Present', 'On the screen']], boxes = steps.map(function (s) { return el('div', 'dd-st', [el('small', '', s[0]), el('b', '', s[1]), el('span', '', s[2])]); }), n = 0, v = el('b', 'dd-count', '3'), b = click(pill('Add a note', 'suggested'), function () { n++; boxes.forEach(function (x, i) { setTimeout(function () { x.classList.add('on'); setTimeout(function () { x.classList.remove('on'); }, 520); if (i === 3) v.textContent = 3 + n; }, i * 460); }); });
    h.append(el('div', 'dd-flow', boxes), el('div', 'dd-ctl', [b, el('span', '', ['Notes: ', v])])); return [[900, b], [4200, b], [7400]];
  };
  D['sit-dirty'] = function (h) {
    var cells = [], g = el('div', 'dd-dirty'); for (var i = 0; i < 24; i++) { var c = el('i'); cells.push(c); g.append(c); }
    var out = el('span', '', 'Nothing is drawn while nothing changes'), hit = function (list, text) { cells.forEach(function (x, j) { if (list.indexOf(j) >= 0) { x.classList.remove('hit'); void x.offsetWidth; x.classList.add('hit'); } }); out.textContent = text; };
    var a = click(pill('QueueDraw'), function () { hit([9], 'One widget paints again, nothing moves'); }), b = click(pill('QueueResize'), function () { hit([9, 10, 11, 8, 6, 7], 'The widget and its row are measured again'); });
    h.append(g, el('div', 'dd-ctl', [a, b]), out); return [[900, a], [2700, b], [4600, a], [6200, function () { out.textContent = 'Nothing is drawn while nothing changes'; }], [7600]];
  };
  D['reading-window'] = function (h) {
    var s1 = toggle(true), s2 = toggle(false), w = win(400, 236, 'Reading', el('div', 'dd-read', group('Tonight', [row('Remind me', 'Every day at 21:00', s1), row('Silence notifications', 'While a book is open', s2)])));
    var set = ['#3584e4', '#3a944a', '#e66100', '#9141ac'], dots = set.map(function (c) { var d = el('i', 'dd-acc'); d.style.background = c; return click(d, function () { h.style.setProperty('--acc', c); h.style.setProperty('--sui-accent', c); dots.forEach(function (o) { o.classList.toggle('on', o === d); }); }); });
    dots[0].classList.add('on'); h.append(w, el('div', 'dd-ctl', dots)); return [[900, s2], [2300, dots[1]], [3600, dots[2]], [4900, dots[0]], [6200, s2], [7600]];
  };
})();
