(function () {
  var base = (document.currentScript && document.currentScript.src || '').replace(/[^/]*$/, '');
  var el = function (tag, cls, text) { var e = document.createElement(tag); if (cls) e.className = cls; if (text != null) e.textContent = text; return e; };
  var icon = function (name) { var i = el('i', 'sui-ic'); i.style.setProperty('--i', 'url("' + base + name + '.svg")'); return i; };
  var themeOf = function () { return document.documentElement.dataset.shots === 'light' ? 'light' : 'dark'; };
  var appThemeOf = function () { return document.documentElement.dataset.shots === 'dark' ? 'dark' : 'light'; };
  var held = function () { return document.documentElement.classList.contains('rc-pz-on'); };
  var FITS = [];
  var zfit = function (st, k, L, T) {
    var z = document.documentElement.dataset.mat === 'liquid';
    st.style.zoom = z ? k.toFixed(4) : '';
    st.style.transform = z ? '' : 'scale(' + k.toFixed(4) + ')';
    if (L != null) { st.style.left = (z ? L / k : L).toFixed(1) + 'px'; st.style.top = (z ? T / k : T).toFixed(1) + 'px'; }
  };
  document.addEventListener('rc-mat', function () { FITS.forEach(function (f) { f(); }); });
  var stage = function (host, node, opts) {
    var st = el('div', 'sui sui-stage');
    if (opts.app) st.classList.add('sui-app');
    var sync = function () { st.dataset.suiTheme = opts.theme || (opts.app ? appThemeOf() : themeOf()); };
    sync(); document.addEventListener('rc-theme', sync);
    st.appendChild(node); host.appendChild(st);
    var cur = null, parts = {}, timers = [], seen = false, api;
    if (opts.fit !== false && window.ResizeObserver) {
      st.style.transformOrigin = 'top center';
      var sfit = function () {
        var room = host.clientWidth - (opts.gutter == null ? 32 : opts.gutter), w = node.offsetWidth, k = room > 0 && w > room ? room / w : 1;
        var z = document.documentElement.dataset.mat === 'liquid' && k < 1;
        st.style.zoom = z ? k.toFixed(4) : '';
        st.style.transform = k < 1 && !z ? 'scale(' + k.toFixed(4) + ')' : '';
        st.style.marginBottom = k < 1 && !z ? (-(1 - k) * st.offsetHeight) + 'px' : '';
        st.style.marginLeft = st.style.marginRight = k < 1 && !z ? (-(1 - k) * w / 2) + 'px' : '';
      };
      new ResizeObserver(sfit).observe(host); FITS.push(sfit);
    }
    if (opts.cursor) { cur = el('img', 'sui-cursor'); cur.alt = ''; cur.src = base + '../cursors/sing-default.png'; st.appendChild(cur); }
    var centre = function (target) { var a = target.getBoundingClientRect(), b = st.getBoundingClientRect(), k = st.offsetWidth ? b.width / st.offsetWidth : 1; return [(a.left - b.left + a.width / 2) / k, (a.top - b.top + a.height / 2) / k]; };
    var point = function (target) { if (!cur) return; var c = centre(target); cur.style.opacity = 1; cur.style.transform = 'translate(' + (c[0] - 3) + 'px,' + (c[1] - 1) + 'px)'; };
    var press = function (target) { target.classList.add('press'); setTimeout(function () { target.classList.remove('press'); }, 160); };
    var run = function () {
      api.reset();
      var steps = opts.script || [], end = 0;
      steps.forEach(function (s) {
        end = Math.max(end, s.at);
        timers.push(setTimeout(function tick() {
          if (held()) { timers.push(setTimeout(tick, 300)); return; }
          if (s.fn) { s.fn(api); return; }
          if (s.scroll != null) { if (cur) cur.style.opacity = 0; api.scroll(s.scroll); return; }
          var t = parts[s.toggle || s.press || s.point || s.hot || s.set];
          if (!t) return;
          if (s.point) point(t.hit);
          if (s.hot) t.row.classList.toggle('hot', s.on !== false);
          if (s.toggle) { point(t.hit); press(t.hit); api.set(s.toggle, s.on); }
          if (s.press) { point(t.hit); press(t.hit); }
          if (s.set) { point(t.hit); press(t.hit); api.set(s.set, s.value); }
        }, s.at));
      });
      if (opts.loop !== false && steps.length) timers.push(setTimeout(function () { if (seen) run(); }, end + (opts.rest || 2600)));
    };
    api = {
      el: st, parts: parts,
      set: function (id, on) { var t = parts[id]; if (t && t.sw) t.sw.classList.toggle('on', on == null ? !t.sw.classList.contains('on') : !!on); if (t && t.val && typeof on === 'string') t.val.firstChild.textContent = on; },
      reset: function () { timers.forEach(clearTimeout); timers = []; Object.keys(parts).forEach(function (k) { var t = parts[k]; if (t.sw) t.sw.classList.toggle('on', !!t.init); if (t.val && t.initVal != null) t.val.firstChild.textContent = t.initVal; if (t.row) t.row.classList.remove('hot'); }); if (cur) cur.style.opacity = 0; var sc0 = st.querySelector('.sui-scroll-in'); if (sc0) sc0.style.transform = ''; },
      play: run, point: point, press: press, pointXY: function (x, y) { if (!cur) return; cur.style.opacity = 1; cur.style.transform = 'translate(' + (x - 3) + 'px,' + (y - 1) + 'px)'; }, cursor: function () { return cur; },
      scroll: function (id) { var sc = st.querySelector('.sui-scroll-in'); if (!sc) return; var g = id ? sc.querySelector('[data-g="' + id + '"]') : null, max = sc.scrollHeight - sc.parentNode.clientHeight; sc.style.transform = g ? 'translateY(' + (-Math.max(0, Math.min(max, g.offsetTop))) + 'px)' : ''; },
    };
    if (opts.script && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      new IntersectionObserver(function (es) { var was = seen; seen = es[0].isIntersecting; if (seen && !was) run(); if (!seen) api.reset(); }, { threshold: opts.threshold || 0.5 }).observe(st);
    }
    return api;
  };
  var buildWin = function (opts) {
    var win = el('div', 'sui-win' + (opts.mode === 'classic' ? ' classic' : '') + (opts.cls ? ' ' + opts.cls : '')), made = [];
    win.style.width = (opts.width || 380) + 'px';
    win.style.height = (opts.height || 673) + 'px';
    if (opts.name) win.dataset.name = opts.name;
    if (opts.left != null) { win.style.position = 'absolute'; win.style.left = opts.left + 'px'; win.style.top = (opts.top || 0) + 'px'; }
    var band = el('div', 'sui-band'), tb = el('div', 'sui-tb');
    tb.appendChild(el('b', '', opts.title || ''));
    var x = el('span', 'sui-tb-x'); x.appendChild(icon('window-close-symbolic')); tb.appendChild(x);
    band.appendChild(tb);
    var row = el('div', 'sui-toolrow'), bubs = el('div', 'sui-bubs');
    (opts.bubbles || []).forEach(function (b, i) {
      var t = el('span', 'sui-tool'), bb = el('span', 'sui-bub' + (b.icon ? ' ic' : ''));
      bb.style.setProperty('--d', (opts.bubbles.length - 1 - i));
      if (b.icon) { t.appendChild(icon(b.icon)); bb.appendChild(icon(b.icon)); } else { t.textContent = b.text; bb.textContent = b.text; }
      if (!b.close) row.appendChild(t);
      bubs.appendChild(bb);
      made.push(['bub:' + (b.id || b.text || b.icon), { hit: bb, tool: t }]);
    });
    band.appendChild(row);
    win.appendChild(band);
    var body = el('div', 'sui-body');
    var built = opts.body ? (typeof opts.body === 'string' ? SintyUI.bodies[opts.body](opts, win) : opts.body) : null;
    if (built) { body.appendChild(built.el || built); (built.parts || []).forEach(function (m) { made.push(m); }); }
    win.appendChild(body);
    win.appendChild(bubs);
    return { el: win, made: made, bind: function (api) {
      api.win = win;
      api.mode = function (m) { win.classList.toggle('classic', m === 'classic'); };
      if (built && built.api) built.api(api);
    } };
  };
  var SintyUI = {
    panel: function (host, opts) {
      var card = el('div', 'sui-panel');
      if (opts.width) card.style.width = opts.width + 'px';
      var head = el('div', 'sui-head');
      if (opts.back !== false) head.appendChild(icon('go-previous-symbolic'));
      head.appendChild(el('h4', '', opts.title));
      card.appendChild(head);
      if (opts.welcome) { var w = el('div', 'sui-welcome'); if (opts.welcome.img) { var wi = el('img'); wi.alt = ''; wi.src = base + opts.welcome.img + '.svg'; w.appendChild(wi); } w.appendChild(el('strong', '', opts.welcome.title)); if (opts.welcome.sub) w.appendChild(el('span', '', opts.welcome.sub)); card.appendChild(w); }
      var made = [], into = card;
      if (opts.height) { var sv = el('div', 'sui-scroll'); sv.style.height = opts.height + 'px'; into = el('div', 'sui-scroll-in'); sv.appendChild(into); card.appendChild(sv); }
      (opts.groups || []).forEach(function (g) {
        var box = el('div', 'sui-group');
        if (g.id) box.dataset.g = g.id;
        if (g.title || g.desc) { var gh = el('div', 'sui-ghead'); if (g.title) gh.appendChild(el('strong', '', g.title)); if (g.desc) gh.appendChild(el('span', '', g.desc)); box.appendChild(gh); }
        (g.rows || []).forEach(function (r) {
          var row = el('div', 'sui-row'), part = { row: row, hit: row, init: r.on, initVal: r.value };
          if (r.icon) row.appendChild(icon(r.icon));
          if (r.img) { var ri = el('img', 'sui-rimg'); ri.alt = ''; ri.src = base + r.img + '.svg'; row.appendChild(ri); row.classList.add('big'); }
          var tx = el('div', 'sui-rtext'); tx.appendChild(el('b', '', r.title)); if (r.type === 'entry') { part.val = el('span', 'sui-entry'); part.val.appendChild(document.createTextNode(r.value || '')); tx.appendChild(part.val); } if (r.sub) tx.appendChild(el('small', '', r.sub)); row.appendChild(tx);
          if (r.type === 'entry') { row.classList.add('entry'); }
          else if (r.type === 'switch') { part.sw = el('span', 'sui-switch' + (r.on ? ' on' : '')); part.hit = part.sw; row.appendChild(part.sw); }
          else if (r.type === 'select' || r.type === 'nav' || r.value != null) { part.val = el('span', 'sui-val'); part.val.appendChild(document.createTextNode(r.value || '')); if (r.type === 'select' || r.type === 'nav') part.val.appendChild(icon(r.type === 'nav' ? 'go-next-symbolic' : 'go-down-symbolic')); if (r.type === 'nav') { part.val.classList.add('nav'); part.hit = row; } else part.hit = part.val; row.appendChild(part.val); }
          box.appendChild(row);
          made.push([r.id || r.title, part]);
        });
        into.appendChild(box);
      });
      var api = stage(host, card, opts);
      made.forEach(function (m) { api.parts[m[0]] = m[1]; });
      return api;
    },
    window: function (host, opts) {
      var w = buildWin(opts), api = stage(host, w.el, opts);
      w.made.forEach(function (m) { api.parts[m[0]] = m[1]; });
      w.bind(api);
      return api;
    },
    desk: function (host, opts) {
      var menuItems = function (m, app) {
        var M = { File: ['New Window', 'Open...', 'Open Recent', '|', 'Save', 'Save As...', '|', 'Print...', '|', 'Close Window'], Edit: ['Undo', 'Redo', '|', 'Cut', 'Copy', 'Paste', 'Delete', '|', 'Select All', 'Find...'], View: ['Show Sidebar', 'Zoom In', 'Zoom Out', 'Actual Size', '|', 'Enter Full Screen'], Go: ['Back', 'Forward', 'Today', '|', 'Home', 'Recent', 'Go to Folder...'], Insert: ['Picture...', 'Table', 'Chart', 'Shape', '|', 'Link...'], Format: ['Font...', 'Paragraph...', 'Styles'], Window: ['Minimize', 'Zoom', '|', 'Tile Left', 'Tile Right', '|', 'Bring All to Front'], Help: [app + ' Help', 'Keyboard Shortcuts', '|', 'Report a Problem...'] };
        if (m === app) return ['About ' + app, '|', 'Settings...', '|', 'Hide ' + app, 'Hide Others', '|', 'Quit ' + app];
        return M[m] || ['Show All', '|', 'Settings...'];
      };
      var desk = el('div', 'sui-desk'), made = [];
      desk.style.width = (opts.width || 840) + 'px';
      desk.style.height = (opts.height || 1050) + 'px';
      var bar = el('div', 'sui-topbar');
      if (opts.bar === false) bar.style.display = 'none';
      var mn = null, drop = null, dropFor = null;
      var closeDrop = function () { if (drop) { drop.remove(); drop = null; } if (dropFor) dropFor.classList.remove('on'); dropFor = null; };
      var openDrop = function (sp, app) {
        var same = dropFor === sp; closeDrop(); if (same) return;
        dropFor = sp; sp.classList.add('on'); drop = el('div', 'sui-mdrop');
        menuItems(sp.textContent, app).forEach(function (t, i) { var it = t === '|' ? el('i', 'sep') : el('div', 'mi', t); it.style.setProperty('--k', i); drop.appendChild(it); });
        drop.style.left = sp.offsetLeft + 'px'; bar.appendChild(drop);
      };
      var setMenu = function (list) {
        if (!mn) return;
        var fill = function () {
          closeDrop(); mn.innerHTML = ''; var lg = icon('emblem-singularity'); lg.classList.add('logo'); mn.appendChild(lg);
          list.forEach(function (t, i) { var sp = el('span', i === 0 ? 'app' : '', t); sp.addEventListener('click', function (e) { e.stopPropagation(); openDrop(sp, list[0]); }); mn.appendChild(sp); });
          mn.classList.remove('swap');
        };
        if (!mn.childNodes.length) { fill(); return; }
        mn.classList.add('swap'); setTimeout(fill, 140);
      };
      if (opts.menu) { mn = el('span', 'sui-menu'); bar.appendChild(mn); setMenu(opts.menu); desk.addEventListener('click', closeDrop); }
      var ind = el('span', 'sui-ind'), indIc = icon('alarm-symbolic'), indTx = el('span', 'sui-ind-t');
      ind.appendChild(indIc); ind.appendChild(indTx); bar.appendChild(ind);
      var stat = el('span', 'sui-stat');
      (opts.status || ['network-wired-symbolic', 'audio-volume-high-symbolic', 'gap', 'notifications-disabled-symbolic']).forEach(function (n) { stat.appendChild(n === 'gap' ? el('span', 'gap') : icon(n)); });
      bar.appendChild(stat);
      made.push(['status', { hit: stat }]);
      var clock = el('span', 'sui-clock');
      var cD = el('span', ''), cT = el('span', ''); clock.appendChild(cD); clock.appendChild(cT);
      var tick = function () { var d = new Date(); cD.textContent = d.toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' }); cT.textContent = String(d.getHours()).padStart(2, '0') + ':' + String(d.getMinutes()).padStart(2, '0'); };
      tick(); setInterval(tick, 15000);
      bar.appendChild(clock);
      desk.appendChild(bar);
      made.push(['clock', { hit: clock }]);
      if (opts.dock) {
        var dock = el('div', 'sui-dock');
        opts.dock.forEach(function (n) { var im = el('img'); im.alt = ''; im.src = base + '../appicons/' + n + '.svg'; dock.appendChild(im); });
        desk.appendChild(dock);
      }
      var pop = null, built = null;
      if (opts.popover) {
        pop = el('div', 'sui-pop');
        pop.style.right = (opts.popover.right == null ? 58 : opts.popover.right) + 'px';
        pop.style.top = (opts.popover.top || 56) + 'px';
        if (opts.popover.width) pop.style.width = opts.popover.width + 'px';
        built = SintyUI.bodies[opts.popover.body](opts.popover);
        pop.appendChild(built.el);
        (built.parts || []).forEach(function (m) { made.push(m); });
        desk.appendChild(pop);
      }
      var layers = (opts.layers || []).map(function (L) { var b = L.win ? buildWin(L) : SintyUI.bodies[L.body](L, desk); if (L.win) { b.el.classList.add('sui-app'); var tsync = function () { b.el.dataset.suiTheme = appThemeOf(); }; tsync(); document.addEventListener('rc-theme', tsync); } desk.appendChild(b.el); (b.parts || b.made || []).forEach(function (m) { made.push(m); }); return b; });
      var api = stage(host, desk, opts);
      made.forEach(function (m) { api.parts[m[0]] = m[1]; });
      api.desk = desk;
      layers.forEach(function (b) { if (b.api) b.api(api); if (b.bind) b.bind(api); });
      var opener = opts.popover && opts.popover.from === 'status' ? stat : clock;
      api.open = function (on) { if (!pop) return; pop.classList.toggle('open', !!on); opener.classList.toggle('on', !!on); };
      api.setMenu = setMenu;
      api.indicator = function (text, dim) { ind.classList.toggle('on', text != null); if (text != null) indTx.textContent = text; ind.classList.toggle('dim', !!dim); };
      if (built && built.api) built.api(api);
      return api;
    },
    bodies: {
      overview: function (o, desk) {
        var root = el('div', 'sui-ov'), strip = el('div', 'sui-ov-strip'), parts = [], cards = [];
        var W = o.width || 960, cw = 160, ch = 90;
        (o.workspaces || ['Workspace 1', 'Workspace 2', 'Workspace 3', 'Workspace 4']).forEach(function (n, i) {
          var c = el('div', 'sui-ov-card' + (i === 0 ? ' sel' : '')), clip = el('div', 'sui-ov-clip');
          c.appendChild(clip); var lb = el('span', 'sui-ov-lbl', n); c.appendChild(lb); strip.appendChild(c); cards.push({ el: c, clip: clip }); parts.push(['ws:' + i, { hit: c }]);
        });
        var ghost = el('div', 'sui-ov-card ghost'); ghost.appendChild(icon('list-add-symbolic')); strip.appendChild(ghost); parts.push(['ws:new', { hit: ghost }]);
        root.appendChild(strip);
        var labels = el('div', 'sui-ov-labels'); root.appendChild(labels);
        return { el: root, parts: parts, api: function (api) {
          var wins = [].slice.call(desk.querySelectorAll('.sui-win[data-name]'));
          var pills = wins.map(function (w) {
            var p = el('span', 'sui-ov-pill'), L = (o.labels || {})[w.dataset.name] || {}; var im = el('img'); im.alt = ''; im.src = base + '../appicons/' + (L.icon || w.dataset.name) + '.svg'; p.appendChild(im); p.appendChild(el('span', '', L.text || w.dataset.name)); labels.appendChild(p); api.parts['win:' + w.dataset.name] = { hit: w }; return p;
          });
          var minis = function () {
            var k = cw / W, clip = cards[0].clip; clip.querySelectorAll('i').forEach(function (n) { n.remove(); });
            wins.forEach(function (w) { var m = el('i'); m.style.left = (parseFloat(w.style.left) * k) + 'px'; m.style.top = ((parseFloat(w.style.top) - 34) * k + 4) + 'px'; m.style.width = (w.offsetWidth * k) + 'px'; m.style.height = (w.offsetHeight * k) + 'px'; m.style.zIndex = w.style.zIndex || 1; var cs = getComputedStyle(w); m.style.background = cs.backgroundColor; clip.appendChild(m); });
          };
          api.overview = function (on) {
            desk.classList.toggle('ov', !!on);
            wins.forEach(function (w, i) {
              var t = (o.slots || {})[w.dataset.name];
              if (on && t) { var dx = t[0] - parseFloat(w.style.left), dy = t[1] - parseFloat(w.style.top); w.style.transform = 'translate(' + dx + 'px,' + dy + 'px) scale(' + t[2] + ')'; var pw = w.offsetWidth * t[2], ph = w.offsetHeight * t[2]; pills[i].style.left = (t[0] + pw / 2) + 'px'; pills[i].style.top = (t[1] + ph - 46) + 'px'; }
              else w.style.transform = '';
            });
            if (on) minis();
          };
          api.hoverWin = function (name) { wins.forEach(function (w) { w.classList.toggle('ov-hot', w.dataset.name === name); }); };
          api.hoverWs = function (i) { cards.forEach(function (c, j) { c.el.classList.toggle('hot', j === i); }); };
          api.raise = function (name) { var z = 2; wins.forEach(function (w) { if (w.dataset.name !== name) w.style.zIndex = z++; }); wins.forEach(function (w) { if (w.dataset.name === name) w.style.zIndex = z; }); };
          var z0 = wins.map(function (w) { return w.style.zIndex; });
          var r0 = api.reset; api.reset = function () { r0(); api.overview(false); api.hoverWin(null); api.hoverWs(-1); wins.forEach(function (w, i) { w.style.zIndex = z0[i]; }); };
        } };
      },
      leafs: function (o) {
        var root = el('div', 'sui-leafs'), panes = {};
        var prompt = function (path) { return '<g>tester</g>@<a>USH</a>:' + (path || '~') + '$ '; };
        var mk = function (id) {
          var p = el('div', 'sui-leaf'), out = el('div', 'sui-leaf-o'); p.appendChild(out);
          var line = el('div'); line.innerHTML = prompt(); var cur = el('span', 'sui-leaf-t'); line.appendChild(cur); out.appendChild(line);
          panes[id] = { el: p, out: out, cur: cur, path: '~' }; return p;
        };
        root.appendChild(mk(o.first || 'a'));
        return { el: root, parts: [], api: function (api) {
          var focus = function (id) { Object.keys(panes).forEach(function (k) { panes[k].el.classList.toggle('on', k === id); }); };
          api.leaf = function (id) { return panes[id] && panes[id].el; };
          api.pane = function (id) { return panes[id]; };
          api.focus = focus;
          api.type = function (id, text, outLines, step) {
            var P = panes[id], n = 0; focus(id);
            (function next() {
              P.cur.textContent = text.slice(0, n);
              if (n++ < text.length) { setTimeout(next, step || 70); return; }
              setTimeout(function () {
                P.cur.className = ''; (outLines || []).forEach(function (l) { var d = el('div'); d.innerHTML = l; P.out.appendChild(d); });
                var line = el('div'); line.innerHTML = prompt(P.path); P.cur = el('span', 'sui-leaf-t'); line.appendChild(P.cur); P.out.appendChild(line);
              }, 260);
            })();
          };
          api.split = function (id, nid, dir) {
            var P = panes[id], wrap = el('div', 'sui-leaf-split ' + (dir === 'h' ? 'h' : 'v'));
            P.el.replaceWith(wrap); wrap.appendChild(P.el);
            var n = mk(nid); n.classList.add('grow'); wrap.appendChild(n);
            n.offsetWidth; n.classList.remove('grow'); focus(nid);
            if (o.banner) { var b = el('div', 'sui-leaf-b'); b.innerHTML = o.banner; panes[nid].out.insertBefore(b, panes[nid].out.firstChild); }
          };
          var r0 = api.reset; api.reset = function () { r0(); panes = {}; root.textContent = ''; root.appendChild(mk(o.first || 'a')); focus(o.first || 'a'); };
          focus(o.first || 'a');
        } };
      },
      disks: function (o) {
        var root = el('div', 'sui-disks'), parts = [], side = el('div', 'sui-side'), page = el('div', 'sui-dpage');
        var rows = {};
        var addRow = function (d) { var r = el('div', 'sui-srow'); r.appendChild(icon(d.sicon || 'drive-harddisk-symbolic')); r.appendChild(el('span', '', d.name)); side.appendChild(r); rows[d.id] = r; parts.push(['drive:' + d.id, { hit: r }]); };
        side.appendChild(el('div', 'sui-ssec', 'Drives'));
        o.drives.forEach(function (d) { if (!d.image) addRow(d); });
        side.appendChild(el('div', 'sui-ssec', 'Disk Images'));
        o.drives.forEach(function (d) { if (d.image) addRow(d); });
        root.appendChild(side); root.appendChild(page);
        var dlg = el('div', 'sui-dlg'), dlgx = el('span', 'sui-cbtn round'); dlgx.appendChild(icon('window-close-symbolic'));
        var dh = el('div', 'sui-dlg-h'); dh.appendChild(el('b', '', 'Drive Health')); dh.appendChild(dlgx); dlg.appendChild(dh);
        var db = el('div', 'sui-dlg-b'); dlg.appendChild(db); root.appendChild(dlg);
        parts.push(['dlg-close', { hit: dlgx }]);
        var grid = function (pairs) { var g = el('div', 'sui-info'); pairs.forEach(function (p) { if (!p) return; g.appendChild(el('span', 'k', p[0])); var v = el('span', 'v'); v.appendChild(el('span', '', p[1])); if (p[2]) { var b = el('span', 'sui-flat', p[2]); v.appendChild(b); if (p[3]) parts.push([p[3], { hit: b }]); } g.appendChild(v); }); return g; };
        var cur = null, volEls = [], volInfo = null, apiRef = null;
        var showVol = function (d, i, anim) {
          volEls.forEach(function (v, j) { v.classList.toggle('sel', j === i); });
          var v = d.volumes[i], g = grid([['Name', v.name], v.part ? ['Partition Name', v.part] : null, ['Size', v.size], ['Contents', v.contents], ['Device', v.dev], ['UUID', v.uuid], ['Partition Type', v.ptype], ['Mounted At', v.mount, v.mount === 'Not mounted' ? null : 'Open'], v.space ? ['Space', v.space] : null]);
          if (anim) g.classList.add('in');
          volInfo.replaceWith(g); volInfo = g;
          unm.lastChild.textContent = v.mount === 'Not mounted' ? 'Mount' : 'Unmount';
        };
        var unm = el('span', 'sui-pill small'); unm.appendChild(icon('media-playback-stop-symbolic')); unm.appendChild(el('span', '', 'Unmount'));
        var show = function (id, anim) {
          var d = o.drives.filter(function (x) { return x.id === id; })[0]; cur = d;
          Object.keys(rows).forEach(function (k) { rows[k].classList.toggle('sel', k === id); });
          page.textContent = ''; page.classList.remove('in'); if (anim) { page.offsetWidth; page.classList.add('in'); }
          var hd = el('div', 'sui-dhead'), im = el('img'); im.alt = ''; im.src = base + '../icons/' + d.icon + '.svg'; hd.appendChild(im);
          var tt = el('div'); tt.appendChild(el('b', '', d.name)); tt.appendChild(el('small', '', d.sub)); hd.appendChild(tt); page.appendChild(hd);
          page.appendChild(grid(d.info));
          page.appendChild(el('div', 'sui-dvh', 'Volumes'));
          var bar = el('div', 'sui-vbar'); volEls = [];
          d.volumes.forEach(function (v, i) { var s = el('div', 'sui-vseg' + (v.green ? ' green' : '')); s.style.flex = (v.flex || 1) + ' 1 30px'; s.appendChild(el('b', '', v.name)); s.appendChild(el('small', '', v.short)); bar.appendChild(s); volEls.push(s); parts.push(['vol:' + d.id + ':' + i, { hit: s }]); if (apiRef) apiRef.parts['vol:' + d.id + ':' + i] = { hit: s }; });
          page.appendChild(bar);
          var acts = el('div', 'sui-vacts'), tr = el('span', 'sui-cbtn round sm'), mo = el('span', 'sui-cbtn round sm');
          tr.appendChild(icon('user-trash-symbolic')); mo.appendChild(icon('view-more-symbolic'));
          acts.appendChild(unm); acts.appendChild(tr); acts.appendChild(mo); page.appendChild(acts);
          volInfo = el('div'); page.appendChild(volInfo); showVol(d, 0, false);
          if (apiRef) { var det = page.querySelector('.sui-flat'); if (det) apiRef.parts['details'] = { hit: det }; }
        };
        db.appendChild(el('h4', '', 'The drive is healthy')); db.appendChild(el('small', 'sub', 'No critical warnings reported by the controller.'));
        var hg = el('div', 'sui-info'); [['Powered On', '412 hours'], ['Life Remaining', '98%'], ['Total Written', '6.2 TB'], ['Last Read', '14 Nov 2026, 11:40']].forEach(function (p) { hg.appendChild(el('span', 'k', p[0])); hg.appendChild(el('span', 'v', p[1])); }); db.appendChild(hg);
        var st = el('div', 'sui-dlg-st'); st.appendChild(el('span', '', 'Self-Test: Last test passed')); var rf = el('span', 'sui-cbtn round sm'); rf.appendChild(icon('view-refresh-symbolic')); st.appendChild(rf); var run = el('span', 'sui-pill small suggested', 'Run Self-Test'); st.appendChild(run); db.appendChild(st);
        parts.push(['selftest', { hit: run }]);
        db.appendChild(el('b', 'sui-dlg-sh', 'Health Log'));
        var lg = el('div', 'sui-log'); lg.appendChild(el('b', '', 'Attribute')); lg.appendChild(el('b', '', 'Value'));
        [['Life Used', '2%'], ['Available Spare', '100%'], ['Spare Threshold', '10%'], ['Total Read', '9.8 TB'], ['Total Written', '6.2 TB'], ['Power Cycles', '1,284'], ['Unsafe Shutdowns', '3'], ['Media Errors', '0']].forEach(function (p) { lg.appendChild(el('span', '', p[0])); lg.appendChild(el('span', 'v', p[1])); });
        db.appendChild(lg);
        show(o.drives[0].id, false);
        return { el: root, parts: parts, api: function (api) {
          apiRef = api;
          var det = page.querySelector('.sui-flat'); if (det) api.parts['details'] = { hit: det };
          api.drive = function (id) { show(id, true); };
          api.volume = function (i) { showVol(cur, i, true); };
          api.health = function (on) { dlg.classList.toggle('on', !!on); };
          var r0 = api.reset; api.reset = function () { r0(); api.health(false); show(o.drives[0].id, false); };
        } };
      },
      clipboard: function (o) {
        var card = el('div', 'sui-clip sui-float'), parts = [], head = el('div', 'sui-clip-head');
        card.style.left = (o.left || 0) + 'px'; card.style.top = (o.top || 0) + 'px';
        head.appendChild(el('b', '', 'Clipboard')); var clr = el('span', 'sui-pill small', 'Clear All'); head.appendChild(clr); card.appendChild(head);
        var srch = el('div', 'sui-search focus'); srch.appendChild(icon('system-search-symbolic')); var q = el('span', 'sui-search-t'), ph = el('span', 'sui-search-ph', 'Search Clipboard'); srch.appendChild(q); srch.appendChild(ph); card.appendChild(srch);
        var list = el('div', 'sui-clip-list'), rows = [];
        (o.items || []).forEach(function (t, i) {
          var r = el('div', 'sui-clip-row'), pin = el('span', 'sui-cbtn round'), del = el('span', 'sui-cbtn round');
          pin.appendChild(icon('view-pin-symbolic')); del.appendChild(icon('user-trash-symbolic'));
          r.appendChild(el('span', 'sui-clip-t', t)); r.appendChild(pin); r.appendChild(del); list.appendChild(r);
          rows.push({ row: r, text: t }); parts.push(['pin:' + i, { hit: pin }], ['del:' + i, { hit: del }]);
        });
        card.appendChild(list); card.appendChild(el('div', 'sui-clip-hint', 'Enter pastes, Delete removes, Esc closes'));
        return { el: card, parts: parts, api: function (api) {
          var sel = 0;
          var paint = function () { rows.forEach(function (r, i) { r.row.classList.toggle('sel', i === sel); }); };
          api.show = function (on) { card.classList.toggle('on', !!on); };
          api.select = function (i) { sel = i; paint(); };
          api.type = function (text, step) {
            var n = 0; step = step || 110;
            (function next() { q.textContent = text.slice(0, n); ph.style.display = n || text ? 'none' : ''; var k = text.slice(0, n).toLowerCase();
              var first = -1; rows.forEach(function (r, i) { var hit = !k || r.text.toLowerCase().indexOf(k) >= 0 || r.row.classList.contains('gone-x'); r.row.classList.toggle('hide', !hit); if (hit && first < 0 && !r.row.classList.contains('gone-x')) first = i; });
              if (first >= 0) { sel = first; paint(); }
              if (n++ < text.length) setTimeout(next, step); })();
          };
          api.clear = function () { q.textContent = ''; ph.style.display = ''; rows.forEach(function (r) { r.row.classList.remove('hide'); }); };
          api.pinRow = function (i) { var r = rows[i]; r.row.classList.add('pinned'); r.row.classList.add('hide'); setTimeout(function () { list.insertBefore(r.row, list.firstChild); rows.splice(i, 1); rows.unshift(r); r.row.classList.remove('hide'); sel = 0; paint(); }, 320); };
          api.removeRow = function (i) { var r = rows.filter(function (x) { return x.text === o.items[i]; })[0]; if (!r) return; r.row.classList.add('hide', 'gone-x'); };
          var r0 = api.reset; api.reset = function () { r0(); api.show(false); api.clear(); rows.sort(function (a, b) { return o.items.indexOf(a.text) - o.items.indexOf(b.text); }); rows.forEach(function (r) { r.row.classList.remove('pinned', 'gone-x', 'hide'); list.appendChild(r.row); }); sel = 0; paint(); };
          paint();
        } };
      },
      emoji: function (o) {
        var card = el('div', 'sui-emo sui-float'), parts = [];
        card.style.left = (o.left || 0) + 'px'; card.style.top = (o.top || 0) + 'px';
        var srch = el('div', 'sui-search focus'); srch.appendChild(icon('system-search-symbolic')); var q = el('span', 'sui-search-t'), ph = el('span', 'sui-search-ph', 'Search emoji\u2026'); srch.appendChild(q); srch.appendChild(ph); card.appendChild(srch);
        var grid = el('div', 'sui-emo-grid'); card.appendChild(grid);
        card.appendChild(el('div', 'sui-clip-hint', 'Enter or click to copy, then paste with Ctrl+V. Esc to close.'));
        var cells = [];
        var fill = function (list) { grid.textContent = ''; cells = []; list.forEach(function (e, i) { var c = el('span', 'sui-emo-c' + (i === 0 ? ' sel' : ''), e); c.style.setProperty('--n', i); grid.appendChild(c); cells.push(c); }); };
        fill(o.all);
        return { el: card, parts: parts, api: function (api) {
          api.show = function (on) { card.classList.toggle('on', !!on); };
          api.cell = function (i) { return cells[i]; };
          api.select = function (i) { cells.forEach(function (c, j) { c.classList.toggle('sel', j === i); }); };
          api.type = function (text, step) { var n = 0; (function next() { q.textContent = text.slice(0, n); ph.style.display = n ? 'none' : ''; if (n === text.length) { grid.classList.add('swap'); setTimeout(function () { fill((o.search || {})[text] || o.all); grid.classList.remove('swap'); }, 160); } if (n++ < text.length) setTimeout(next, step || 120); })(); };
          var r0 = api.reset; api.reset = function () { r0(); api.show(false); q.textContent = ''; ph.style.display = ''; fill(o.all); };
        } };
      },
      shot: function (o) {
        var root = el('div', 'sui-shot'), parts = [];
        var bar = el('div', 'sui-shotbar'), modes = el('div', 'sui-shot-modes'), tiles = {};
        [['region', 'singularity-markup-crop-symbolic'], ['screen', 'video-display-symbolic'], ['window', 'window-symbolic']].forEach(function (t) {
          var b = el('span', 'sui-shot-tile' + (t[0] === 'region' ? ' on' : '')); b.appendChild(icon(t[1])); modes.appendChild(b); tiles[t[0]] = b; parts.push(['tile:' + t[0], { hit: b }]);
        });
        var bottom = el('div', 'sui-shot-bottom'), kind = el('span', 'sui-shot-kind'), ph = el('span', 'on'), vd = el('span');
        ph.appendChild(icon('camera-photo-symbolic')); vd.appendChild(icon('camera-video-symbolic')); kind.appendChild(ph); kind.appendChild(vd);
        var shutter = el('span', 'sui-shot-shutter'); shutter.appendChild(el('i'));
        var extra = el('span', 'sui-shot-extra'), tm = el('span', 'sui-shot-opt'); tm.appendChild(icon('alarm-symbolic')); tm.appendChild(el('small', '', '0')); extra.appendChild(tm);
        bottom.appendChild(kind); bottom.appendChild(shutter); bottom.appendChild(extra);
        bar.appendChild(modes); bar.appendChild(bottom); root.appendChild(bar);
        parts.push(['shutter', { hit: shutter }]);
        var dim = el('div', 'sui-shot-dim'), sel = el('div', 'sui-shot-sel'), flash = el('div', 'sui-shot-flash');
        root.appendChild(dim); root.appendChild(sel); root.appendChild(flash);
        var th = el('div', 'sui-thumb'), ov = el('div', 'sui-thumb-ov'), pic = el('div', 'sui-thumb-img'), x = el('span', 'sui-bub ic sui-thumb-x');
        x.appendChild(icon('window-close-symbolic')); ov.appendChild(pic); ov.appendChild(x); th.appendChild(ov);
        th.appendChild(el('div', 'sui-thumb-st', 'Region saved and copied to clipboard'));
        var acts = el('div', 'sui-thumb-acts');
        ['singularity-markup-symbolic', 'document-send-symbolic', 'edit-copy-symbolic', 'singularity-share-symbolic', 'folder-open-symbolic', 'user-trash-symbolic'].forEach(function (n) { var b = el('span', 'sui-cbtn'); b.appendChild(icon(n)); acts.appendChild(b); parts.push(['act:' + n.replace('-symbolic', ''), { hit: b }]); });
        th.appendChild(acts); root.appendChild(th);
        parts.push(['thumb-close', { hit: x }]);
        return { el: root, parts: parts, api: function (api) {
          var W = o.width || 840, H = o.height || 1050;
          api.bar = function (on) { bar.classList.toggle('on', !!on); };
          api.selStart = function (x0, y0) { root.classList.add('selecting'); sel.style.transition = 'none'; sel.style.left = x0 + 'px'; sel.style.top = y0 + 'px'; sel.style.width = '0px'; sel.style.height = '0px'; sel.offsetWidth; sel.style.transition = ''; api.pointXY(x0, y0); };
          api.selTo = function (x0, y0, x1, y1) {
            sel.style.width = (x1 - x0) + 'px'; sel.style.height = (y1 - y0) + 'px'; api.pointXY(x1, y1);
            var k = 254 / (x1 - x0), cw = H * 1.6;
            pic.style.height = Math.round((y1 - y0) * k) + 'px';
            pic.style.backgroundSize = Math.round(cw * k) + 'px ' + Math.round(H * k) + 'px';
            pic.style.backgroundPosition = Math.round(-((cw - W) / 2 + x0) * k) + 'px ' + Math.round(-y0 * k) + 'px';
          };
          api.capture = function () { flash.classList.remove('go'); flash.offsetWidth; flash.classList.add('go'); root.classList.remove('selecting'); setTimeout(function () { th.classList.add('on'); }, 260); };
          api.thumb = function (on) { th.classList.toggle('on', !!on); };
          var r0 = api.reset; api.reset = function () { r0(); api.bar(false); api.thumb(false); root.classList.remove('selecting'); };
        } };
      },
      timer: function (o) {
        var root = el('div', 'sui-tmr'), parts = [], head = el('div', 'sui-tmr-head');
        head.appendChild(icon('go-previous-symbolic')); head.appendChild(el('b', '', 'Timer')); root.appendChild(head);
        var box = el('div', 'sui-tmr-box'), phase = el('div', 'sui-tmr-phase'), big = el('div', 'sui-tmr-big', 'Choose how long'), ctl = el('div', 'sui-tmr-ctl');
        var pause = el('span', 'sui-pill', 'Pause'), cancel = el('span', 'sui-pill destructive', 'Cancel');
        ctl.appendChild(pause); ctl.appendChild(cancel);
        var pomo = el('span', 'sui-pill suggested'); pomo.appendChild(icon('singularity-pomodoro-symbolic')); pomo.appendChild(el('span', '', 'Start Pomodoro'));
        var grid = el('div', 'sui-tmr-grid');
        [1, 3, 5, 10, 15, 20, 30, 60].forEach(function (m) { var b = el('span', 'sui-pill', m + ' min'); grid.appendChild(b); parts.push(['min:' + m, { hit: b }]); });
        var open = el('span', 'sui-pill small', 'Open Clock');
        [phase, big, ctl, pomo, grid, open].forEach(function (n) { box.appendChild(n); });
        root.appendChild(box);
        parts.push(['pause', { hit: pause }], ['cancel', { hit: cancel }], ['pomodoro', { hit: pomo }]);
        return { el: root, parts: parts, api: function (api) {
          var left = 0, state = 'idle', tick = null;
          var fmt = function (s) { return Math.floor(s / 60) + ':' + ('0' + s % 60).slice(-2); };
          var draw = function () {
            var on = state !== 'idle';
            root.classList.toggle('active', on);
            phase.textContent = on ? (state === 'paused' ? 'Timer, paused' : 'Timer') : '';
            big.textContent = on ? fmt(left) : 'Choose how long';
            pause.textContent = state === 'paused' ? 'Resume' : 'Pause';
            api.indicator(on ? fmt(left) : null, state === 'paused');
          };
          api.start = function (min) { left = min * 60; state = 'running'; clearInterval(tick); tick = setInterval(function () { if (state === 'running' && left > 0) { left--; draw(); } }, 1000); draw(); };
          api.pause = function (p) { state = p ? 'paused' : 'running'; draw(); };
          api.cancel = function () { state = 'idle'; clearInterval(tick); draw(); };
          var r0 = api.reset; api.reset = function () { r0(); api.open(false); api.cancel(); };
        } };
      },
      agenda: function (o) {
        var root = el('div', 'sui-cal'), parts = [], head = el('div', 'sui-cal-head');
        var pv = el('span', 'sui-cbtn'); pv.appendChild(icon('go-previous-symbolic'));
        var nx = el('span', 'sui-cbtn'); nx.appendChild(icon('go-next-symbolic'));
        head.appendChild(pv); head.appendChild(el('b', '', o.month || 'November 2026')); head.appendChild(nx);
        root.appendChild(head);
        var grid = el('div', 'sui-cal-grid'), days = {}, ev = o.events || {};
        ['Su', 'Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa'].forEach(function (d) { grid.appendChild(el('span', 'sui-cal-wd', d)); });
        for (var s = 0; s < (o.start || 0); s++) grid.appendChild(el('span'));
        for (var d = 1; d <= (o.days || 30); d++) {
          var b = el('span', 'sui-day' + (d === o.today ? ' today' : ''), String(d));
          if (ev[d] && ev[d].length || (o.dots || []).indexOf(d) >= 0) b.appendChild(el('i'));
          grid.appendChild(b); days[d] = b;
          parts.push(['day:' + d, { hit: b, row: b }]);
        }
        root.appendChild(grid);
        var grp = el('div', 'sui-evg'), title = el('h5'), list = el('div', 'sui-evl'), add = el('div', 'sui-evadd', 'Add Event');
        grp.appendChild(title); grp.appendChild(list); grp.appendChild(add); root.appendChild(grp);
        parts.push(['add', { hit: add }]);
        var made = [];
        var fill = function (day, anim) {
          var h0 = list.offsetHeight;
          list.textContent = ''; made = [];
          title.textContent = 'Events - ' + (o.monthName || 'November') + ' ' + day + ', ' + (o.year || 2026);
          var items = ev[day] || [];
          if (!items.length) {
            var em = el('div', 'sui-evempty'); em.appendChild(icon('x-office-calendar-symbolic'));
            em.appendChild(el('b', '', 'No Events')); em.appendChild(el('small', '', 'Nothing is planned for this day.'));
            list.appendChild(em);
          }
          items.forEach(function (e, i) {
            var r = el('div', 'sui-ev'); r.style.setProperty('--n', anim ? i : 0); if (!anim) r.style.animation = 'none';
            var c = el('s'); if (e[2]) c.style.setProperty('--c', e[2]); r.appendChild(c);
            var t = el('div'); t.appendChild(el('b', '', e[0])); t.appendChild(el('small', '', e[1] || 'All day')); r.appendChild(t);
            var ed = el('span', 'sui-cbtn'); ed.appendChild(icon('edit-symbolic')); r.appendChild(ed);
            var dl = el('span', 'sui-cbtn'); dl.appendChild(icon('user-trash-symbolic')); r.appendChild(dl);
            list.appendChild(r); made.push({ row: r, del: dl, edit: ed });
          });
          if (anim) { var h1 = list.scrollHeight; list.style.height = h0 + 'px'; list.offsetHeight; list.style.height = h1 + 'px'; setTimeout(function () { list.style.height = ''; }, 420); }
        };
        fill(o.today, false);
        return { el: root, parts: parts, api: function (api) {
          api.day = function (d) { fill(d, true); };
          api.hover = function (d) { Object.keys(days).forEach(function (k) { days[k].classList.toggle('hover', +k === d && !days[k].classList.contains('today')); }); };
          api.eventPart = function (i, which) { return made[i] && made[i][which]; };
          api.remove = function (i) { var m = made[i]; if (!m) return; m.row.style.height = m.row.offsetHeight + 'px'; m.row.offsetHeight; m.row.classList.add('gone'); m.row.style.height = ''; };
          var r0 = api.reset; api.reset = function () { r0(); api.open(false); api.hover(0); fill(o.today, false); };
        } };
      },
      calculator: function () {
        var root = el('div', 'sui-calc'), disp = el('div', 'sui-calc-disp'), hist = el('div', 'sui-calc-hist'), num = el('div', 'sui-calc-num', '0'), pad = el('div', 'sui-calc-pad'), parts = [];
        disp.appendChild(hist); disp.appendChild(num); root.appendChild(disp); root.appendChild(pad);
        [['C'], ['bs', 'edit-clear-symbolic'], ['%'], ['\u00f7', 0, 'op'], ['7'], ['8'], ['9'], ['\u00d7', 0, 'op'], ['4'], ['5'], ['6'], ['\u2212', 0, 'op'], ['1'], ['2'], ['3'], ['+', 0, 'op'], ['0'], ['.'], ['\u00b1'], ['=', 0, 'eq']].forEach(function (k) {
          var key = el('span', 'sui-key' + (k[2] ? ' ' + k[2] : ''));
          if (k[1]) key.appendChild(icon(k[1])); else key.textContent = k[0];
          pad.appendChild(key);
          parts.push(['key:' + k[0], { hit: key }]);
        });
        return { el: root, parts: parts, api: function (api) { api.display = function (v, h) { num.textContent = v; hist.textContent = h || ''; }; } };
      }
    },
    dialog: function (host, opts) {
      var card = el('div', 'sui-dialog'), made = [];
      if (opts.icon) card.appendChild(icon(opts.icon));
      card.appendChild(el('h4', '', opts.title));
      if (opts.body) card.appendChild(el('p', '', opts.body));
      var bar = el('div', 'sui-btns');
      (opts.buttons || []).forEach(function (b) { var bt = el('span', 'sui-btn' + (b.kind ? ' ' + b.kind : ''), b.label); bar.appendChild(bt); made.push([b.id || b.label, { hit: bt }]); });
      card.appendChild(bar);
      var api = stage(host, card, opts);
      made.forEach(function (m) { api.parts[m[0]] = m[1]; });
      return api;
    }
  };
  var mapSvg = function () {
    var land = '#f2efe9', sea = '#aad3df', park = '#c8e6b4', road = '#f7fabf', lab = '#5b6b78';
    var s = '<svg class="sui-map" viewBox="0 0 1120 70" preserveAspectRatio="none" xmlns="http://www.w3.org/2000/svg"><rect width="1120" height="70" fill="' + sea + '"/>';
    s += '<path fill="' + land + '" d="M150 70C142 52 158 40 176 34C188 28 196 14 214 12C232 10 246 22 262 20C278 18 290 30 286 44C282 58 270 64 268 70Z"/>';
    s += '<path fill="' + land + '" d="M318 70C322 58 314 48 324 40C336 30 330 18 344 8C352 2 362 0 370 0H452C458 10 470 18 476 30C482 44 470 52 478 62C482 66 480 70 480 70Z"/>';
    s += '<path fill="' + land + '" d="M560 70C556 56 572 46 586 42C600 38 604 26 616 22C636 16 656 30 676 26C700 20 716 4 744 0H1120V70Z"/>';
    s += '<path fill="' + park + '" d="M196 46c10-6 26-4 32 4s-6 16-18 14-20-12-14-18Z M372 30c8-4 18 0 18 8s-12 10-18 6-6-10 0-14Z M820 40c14-8 40-6 46 6s-18 18-34 14-20-14-12-20Z M980 16c10-6 30-2 32 8s-16 14-28 10-12-12-4-18Z"/>';
    s += '<path fill="none" stroke="#e8a2a8" stroke-width="2" d="M352 0C360 20 372 36 400 52S446 66 450 70 M610 70C640 52 700 46 760 40S900 30 1000 34 1120 30 1120 30"/>';
    s += '<path fill="none" stroke="' + road + '" stroke-width="3" d="M392 14C402 30 420 42 448 46 M700 70C720 54 760 50 800 52S880 62 920 58 M840 0C846 20 858 36 880 46"/>';
    s += '<path fill="none" stroke="#c4b3d4" stroke-width="1" stroke-dasharray="6 3" d="M716 0C720 20 736 40 732 70 M900 0C904 24 918 44 912 70"/>';
    [['Great Britain', 384, 16, 1], ['Isle of Man', 304, 26, 1], ['Leeds', 410, 32, 0], ['Éire / Ireland', 196, 54, 1], ['Manchester', 360, 48, 0], ['Sheffield', 420, 58, 0], ['Groningen', 612, 54, 0], ['Hamburg', 690, 56, 0], ['Schleswig-Holstein', 668, 14, 1], ['Szczecin', 800, 62, 0], ['Bydgoszcz', 880, 58, 0], ['Białystok', 1040, 62, 0], ['Berlin', 760, 34, 0]].forEach(function (L) { s += '<text x="' + L[1] + '" y="' + L[2] + '" fill="' + lab + '" font-size="' + (L[3] ? 13 : 12.5) + '" font-style="' + (L[3] ? 'italic' : 'normal') + '" font-family="Inter, sans-serif">' + L[0] + '</text>'; });
    return s + '</svg>';
  };
  var STRIPS = {
    notes: { side: 302, bubbles: [{ seg: ['Home', 'Insert', 'Draw', 'View'] }, { search: 'Search Notes', w: 249 }, 'list-add', 'starred:star', 'view-more', 'user-trash', 'list-drag-handle', 'window-close'], lead: 'sidebar-show', line: 57, title: 'All Pages', fmt: true, demo: 'seg' },
    files: { side: 180, rows: [['document-open-recent', 'Recent', 26], ['user-home', 'Home', 63]], sideLine: 46, bubbles: ['sidebar-show', 'go-previous', { crumb: ['Home', 'Pictures'] }, 'system-search', 'view-grid', 'zoom-out', 'zoom-in', 'list-drag-handle', 'window-close'], demo: 'crumb' },
    calendar: { side: 289, bubbles: ['go-previous', 'x-office-calendar', 'go-next', { pill: 'November 2026' }, { seg: ['Month', 'Week', 'Day', 'List'] }, 'system-search', 'list-add', 'list-drag-handle', 'window-close'], days: true, demo: 'seg' },
    maps: { map: true, bubbles: [{ search: 'Search for a Place', w: 249 }, 'find-location', 'route-directions', 'starred', 'map-layers', 'list-drag-handle', 'window-close'], demo: 'type', type: 'Berlin' },
    contacts: { side: 251, rows: [['system-users', 'All Contacts', 26, '22', 1], ['starred', 'Favorites', 60, '0']], mid: 562, bubbles: [{ search: 'Search Contacts', w: 250 }, 'list-add', 'document-edit', 'view-more', 'list-drag-handle', 'window-close'], avatar: true, demo: 'type', type: 'Tom' },
  };
  SintyUI.strip = function (host, id) {
    var S = STRIPS[id], win = el('div', 'sui-strip sui-win'), bubs = el('div', 'sui-sbubs'), parts = {}, n = 0;
    if (S.map) { var mp = el('div', 'sui-smap'); mp.innerHTML = mapSvg(); win.appendChild(mp); }
    if (S.side) {
      var sd = el('div', 'sui-sside'); sd.style.width = S.side + 'px'; win.appendChild(sd);
      if (S.title) { var hl = el('i', 'sui-sline'); hl.style.cssText = 'left:21px;width:260px;top:57px'; sd.appendChild(hl); sd.appendChild(el('b', 'sui-stitle', S.title)); }
      if (S.sideLine) { var sl = el('i', 'sui-sline'); sl.style.cssText = 'left:12px;right:12px;top:' + S.sideLine + 'px'; sd.appendChild(sl); }
      (S.rows || []).forEach(function (r) { var rw = el('div', 'sui-srow' + (r[4] ? ' sel' : '')); rw.style.top = (r[2] - 17) + 'px'; rw.appendChild(icon(r[0] + '-symbolic')); rw.appendChild(el('span', '', r[1])); if (r[3] != null) rw.appendChild(el('em', '', r[3])); sd.appendChild(rw); });
    }
    if (S.mid) { var md = el('i', 'sui-svline'); md.style.left = S.mid + 'px'; win.appendChild(md); }
    if (S.line) { var ml = el('i', 'sui-sline'); ml.style.cssText = 'left:' + S.side + 'px;right:0;top:' + S.line + 'px'; win.appendChild(ml); }
    if (S.fmt) {
      var fm = el('div', 'sui-sfmt'); fm.style.left = (S.side + 30) + 'px';
      ['Body', 'Font', '11'].forEach(function (t) { var f = el('span', 'sui-sdd', t); f.appendChild(icon('pan-down-symbolic')); fm.appendChild(f); });
      ['format-text-bold', 'format-text-italic', 'format-text-underline', 'format-text-strikethrough', 'code', 'format-text-color', 'singularity-markup-highlighter', 'edit-clear-all'].forEach(function (t) { fm.appendChild(icon(t + '-symbolic')); });
      win.appendChild(fm);
    }
    if (S.days) {
      var dy = el('div', 'sui-sdays'); dy.style.left = S.side + 'px';
      ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'].forEach(function (d) { dy.appendChild(el('span', '', d)); });
      win.appendChild(dy);
      var mh = el('div', 'sui-smini'); mh.appendChild(icon('go-previous-symbolic')); mh.appendChild(el('b', '', 'November 2026')); mh.appendChild(el('span', '', 'Today')); mh.appendChild(icon('go-next-symbolic')); win.appendChild(mh);
    }
    if (S.avatar) { var av = el('div', 'sui-savatar', 'TB'); win.appendChild(av); var dl = el('i', 'sui-sline'); dl.style.cssText = 'left:587px;width:506px;top:56px'; win.appendChild(dl); }
    if (S.lead) { var lb = el('span', 'sui-bub ic sui-slead'); lb.style.setProperty('--d', 0); lb.appendChild(icon(S.lead + '-symbolic')); win.appendChild(lb); }
    S.bubbles.forEach(function (b) {
      var bb;
      if (typeof b === 'string') { var nm = b.split(':'); bb = el('span', 'sui-bub ic' + (nm[1] ? ' ' + nm[1] : '')); bb.appendChild(icon(nm[0] + '-symbolic')); }
      else if (b.seg) { bb = el('span', 'sui-bub sui-sseg'); bb.appendChild(el('i', 'sui-sseg-ind')); b.seg.forEach(function (t, i) { bb.appendChild(el('span', i === 0 ? 'on' : '', t)); }); parts.seg = bb; }
      else if (b.search) { bb = el('span', 'sui-bub sui-ssearch'); bb.style.width = b.w + 'px'; bb.appendChild(icon('system-search-symbolic')); var q = el('span', 'ph', b.search); bb.appendChild(q); parts.search = bb; parts.q = q; parts.ph = b.search; }
      else if (b.crumb) { bb = el('span', 'sui-bub sui-scrumb'); bb.appendChild(icon('go-home-symbolic')); var cw = el('span', 'sui-scrumb-w'); cw.appendChild(el('span', 'sep', '/')); cw.appendChild(el('span', '', b.crumb[1])); bb.appendChild(cw); parts.crumb = bb; }
      else if (b.pill) bb = el('span', 'sui-bub sui-spill', b.pill);
      bb.style.setProperty('--d', n++); bubs.appendChild(bb);
    });
    win.appendChild(bubs);
    var segTo = function (i) {
      var sg = parts.seg; if (!sg) return;
      var ss = sg.querySelectorAll('span'), t = ss[i], ind = sg.querySelector('.sui-sseg-ind');
      ss.forEach(function (s, j) { s.classList.toggle('on', j === i); });
      ind.style.left = t.offsetLeft + 'px'; ind.style.width = t.offsetWidth + 'px';
    };
    var typer = 0;
    var clearDemo = function () { clearTimeout(typer); segTo(0); if (parts.search) { parts.search.classList.remove('focus'); parts.q.textContent = parts.ph; parts.q.className = 'ph'; } if (parts.crumb) parts.crumb.classList.add('deep'); };
    var api = stage(host, win, { app: true, fit: false, rest: 900, threshold: 0.2, script: [
      { at: 60, fn: function () { win.classList.add('in'); } },
      { at: 1700, fn: function () {
        if (S.demo === 'seg') segTo(1);
        if (S.demo === 'crumb') parts.crumb.classList.remove('deep');
        if (S.demo === 'type') { var t = S.type, k = 0; parts.search.classList.add('focus'); parts.q.textContent = ''; parts.q.className = 'typed'; (function step() { k++; parts.q.textContent = t.slice(0, k); if (k < t.length) typer = setTimeout(step, 120); })(); }
      } },
      { at: 3000, fn: function () { if (S.demo === 'seg') segTo(2); if (S.demo === 'crumb') parts.crumb.classList.add('deep'); } },
      { at: 4600, fn: function () { clearDemo(); } },
      { at: 5400, fn: function () {} },
    ] });
    var r0 = api.reset; api.reset = function () { r0(); win.classList.remove('in'); clearDemo(); };
    var st = api.el; st.style.position = 'absolute'; st.style.left = st.style.top = '0'; st.style.transformOrigin = '0 0';
    var fit = function () { var w = host.clientWidth, h = host.clientHeight, narrow = h > 0 && w / h < 12, k = w / (narrow ? 560 : 1120); st.style.transform = 'scale(' + k.toFixed(4) + ')' + (narrow ? ' translateX(-560px)' : ''); };
    if (window.ResizeObserver) new ResizeObserver(fit).observe(host); FITS.push(fit);
    fit(); requestAnimationFrame(function () { clearDemo(); });
    return api;
  };
  var bub = function (name, cls) { var b = el('span', 'sui-bub ic' + (cls ? ' ' + cls : '')); b.appendChild(icon(name + '-symbolic')); return b; };
  var dd = function (text, w) { var d = el('span', 'wr-dd', text); if (w) d.style.width = w + 'px'; d.appendChild(icon('pan-down-symbolic')); return d; };
  var tool = function (ic, text, drop) { var t = el('span', 'wr-tool'); t.appendChild(icon(ic + '-symbolic')); if (text) t.appendChild(el('span', '', text)); if (drop) t.appendChild(icon('pan-down-symbolic')); return t; };
  var RIBBONS = [
    [['tool', 'edit-paste', '', 1], ['tool', 'wr-painter'], '|', ['dd', 'Title', 116], ['dd', 'Calibri', 126], ['dd', '26', 52], '|', ['tool', 'format-text-bold'], ['tool', 'format-text-italic'], ['tool', 'format-text-underline'], ['tool', 'format-text-strikethrough'], ['tool', 'wr-sup'], ['tool', 'wr-sub'], ['tool', 'wr-textsize', '', 1], ['tool', 'format-text-color', '', 1, 'red'], ['tool', 'singularity-markup-highlighter', '', 1, 'yel'], ['tool', 'edit-clear-all'], '|', ['tool', 'format-justify-left', '', 0, 'on'], ['tool', 'format-justify-center']],
    [['tool', 'wr-break', 'Breaks', 1], '|', ['tool', 'wr-table', 'Table'], ['tool', 'image-x-generic', 'Picture'], ['tool', 'wr-shape', 'Shape', 1], ['tool', 'wr-chart', 'Chart'], ['tool', 'insert-text', 'Text', 1], '|', ['tool', 'wr-sigma', 'Equation', 1], ['tool', 'font-x-generic', 'Symbol'], '|', ['tool', 'insert-link', 'Link', 1], ['tool', 'wr-comment', 'Comment']],
    [['tool', 'wr-margins', 'Margins', 1], ['tool', 'wr-orient', 'Orientation', 1], ['tool', 'view-paged', 'Size', 1], ['tool', 'wr-columns', 'Columns', 1], '|', ['tool', 'wr-break', 'Breaks', 1], '|', ['tool', 'wr-indent', 'Indent'], ['tool', 'wr-spacing', 'Spacing'], '|', ['tool', 'wr-wrap', 'Wrap Text', 1], ['tool', 'image-x-generic', 'Position', 1]],
  ];
  var buildRibbon = function (spec) {
    var r = el('div', 'wr-rib');
    spec.forEach(function (s, i) {
      var n;
      if (s === '|') n = el('i', 'wr-sep');
      else if (s[0] === 'dd') n = dd(s[1], s[2]);
      else { n = tool(s[1], s[2], s[3]); if (s[4]) n.classList.add(s[4]); }
      n.style.setProperty('--d', i); r.appendChild(n);
    });
    return r;
  };
  var ruler = function () {
    var r = el('div', 'wr-ruler'), inner = el('div', 'wr-ruler-in'), s = '';
    for (var i = -3; i <= 18; i++) { s += '<span class="n">' + Math.abs(i || '') + '</span><span class="t"></span><span class="t s"></span><span class="t"></span>'; }
    inner.innerHTML = s; r.appendChild(inner);
    var m1 = el('i', 'wr-mark'); m1.style.left = '271px'; r.appendChild(m1);
    var m2 = el('i', 'wr-mark up'); m2.style.left = '271px'; r.appendChild(m2);
    var m3 = el('i', 'wr-mark up'); m3.style.left = '1016px'; r.appendChild(m3);
    return r;
  };
  var page = function () {
    var p = el('div', 'wr-page');
    p.innerHTML = '<h1>Northwind Studio: Q3 Report</h1><p class="by">Prepared by the operations team, October 2026</p><h2>Summary</h2><p>The third quarter closed with steady growth across every region. Subscriptions grew by 18%, churn fell below 3% for the first time, and the new onboarding flow cut support tickets by a fifth.</p><h2>Highlights</h2><ul><li>Revenue reached 412,000 euro, up 15% on Q2</li><li>1,240 new customers, most of them from referrals</li><li>Average response time down from 9 to 4 hours</li><li>Two new partners in Lisbon and Rotterdam</li></ul>';
    return p;
  };
  var writeWin = function () {
    var w = el('div', 'sui-win sui-app wr-win'), parts = {};
    var head = el('div', 'wr-head'); w.appendChild(head);
    var bubs = el('div', 'wr-bubs'), n = 0;
    var add = function (b) { b.style.setProperty('--d', n++); bubs.appendChild(b); return b; };
    add(bub('go-previous')); add(bub('sidebar-show'));
    var seg = el('span', 'sui-bub sui-sseg wr-seg'); seg.appendChild(el('i', 'sui-sseg-ind'));
    ['Home', 'Insert', 'Layout', 'References', 'Review', 'Mailings', 'View'].forEach(function (t, i) { seg.appendChild(el('span', i === 0 ? 'on' : '', t)); });
    add(seg); parts.seg = seg;
    var mini = el('span', 'sui-bub wr-mini'); var mt = el('span', '', 'Insert'); mini.appendChild(mt); mini.appendChild(icon('pan-down-symbolic')); add(mini); parts.mini = mt;
    var srch = el('span', 'sui-bub sui-ssearch wr-search'); srch.appendChild(icon('system-search-symbolic')); srch.appendChild(el('span', 'ph', 'Search Document')); add(srch);
    add(bub('wr-download')); add(bub('singularity-share')); add(bub('list-drag-handle')); add(bub('window-close'));
    w.appendChild(bubs);
    var ribs = el('div', 'wr-ribs');
    parts.ribs = RIBBONS.map(function (spec, i) { var r = buildRibbon(spec); if (i === 0) r.classList.add('on'); ribs.appendChild(r); return r; });
    var more = el('span', 'wr-more'); more.appendChild(icon('view-more-symbolic')); ribs.appendChild(more);
    w.appendChild(ribs);
    w.appendChild(ruler());
    var canvas = el('div', 'wr-canvas'); var pg = page(); canvas.appendChild(pg); w.appendChild(canvas);
    var st = el('div', 'wr-status');
    st.innerHTML = '<span>Page 1 of 1</span><span>124 words</span><span>en-US</span><b></b><span class="v">Read</span><span class="v on">Print Layout</span><span class="v">Web Layout</span><span class="v">Outline</span>';
    st.appendChild(icon('zoom-out-symbolic')); var sl = el('span', 'wr-slider'); sl.appendChild(el('i')); st.appendChild(sl); st.appendChild(icon('zoom-in-symbolic'));
    var zz = el('span', 'wr-zoom', '100%'); zz.appendChild(icon('pan-down-symbolic')); st.appendChild(zz);
    w.appendChild(st);
    var segTo = function (i) {
      var ss = seg.querySelectorAll('span'), t = ss[i], ind = seg.querySelector('.sui-sseg-ind');
      ss.forEach(function (s, j) { s.classList.toggle('on', j === i); });
      ind.style.left = t.offsetLeft + 'px'; ind.style.width = t.offsetWidth + 'px';
      parts.ribs.forEach(function (r, j) { r.classList.toggle('on', j === i); });
      mt.textContent = ['Home', 'Insert', 'Layout'][i] || 'Home';
    };
    return { el: w, tab: segTo };
  };
  var editWin = function () {
    var w = el('div', 'sui-win sui-app ed-win');
    var side = el('div', 'ed-side');
    var sg = el('span', 'ed-seg'); sg.appendChild(el('span', 'on', 'Files')); sg.appendChild(el('span', '', 'Search')); side.appendChild(sg);
    var pj = el('div', 'ed-proj'); pj.appendChild(el('b', '', 'northwind')); pj.appendChild(el('small', '', '~/Projects/northwind')); pj.appendChild(icon('window-close-symbolic')); side.appendChild(pj);
    var r1 = el('div', 'ed-row sel'); r1.appendChild(icon('go-next-symbolic')); r1.appendChild(icon('folder-symbolic')); r1.appendChild(el('span', '', 'src')); side.appendChild(r1);
    var r2 = el('div', 'ed-row f'); r2.appendChild(icon('text-x-generic-symbolic')); r2.appendChild(el('span', '', 'README.md')); side.appendChild(r2);
    w.appendChild(side);
    var main = el('div', 'ed-main'); w.appendChild(main);
    var bb = el('div', 'wr-bubs ed-bubs'); bb.appendChild(bub('list-drag-handle')); bb.appendChild(bub('window-close')); w.appendChild(bb);
    var card = el('div', 'ed-card'); var ci = el('img'); ci.alt = ''; ci.src = base + '../appicons/files.svg'; card.appendChild(ci);
    var ct = el('div', ''); ct.appendChild(el('b', '', 'Open Folder')); ct.appendChild(el('small', '', 'Work on a project with its files in the sidebar.')); card.appendChild(ct); card.appendChild(icon('go-next-symbolic')); main.appendChild(card);
    var pal = el('div', 'ed-pal'), inp = el('div', 'ed-in'); inp.appendChild(icon('system-search-symbolic')); var q = el('span', 'ph', 'Type a command or file...'); inp.appendChild(q); pal.appendChild(inp);
    var list = el('div', 'ed-list'); pal.appendChild(list);
    var CMDS = [['document-new', 'New File', 'Create a blank document', 'Ctrl+N'], ['folder-open', 'Open File...', 'Choose a file from disk', 'Ctrl+O'], ['folder-open', 'Open Folder...', 'Open a project folder in the sidebar', 'Ctrl+Shift+O'], ['window-close', 'Close Folder', 'northwind', ''], ['document-save', 'Save', '', 'Ctrl+S'], ['document-save-as', 'Save As...', '', 'Ctrl+Shift+S'], ['edit-undo', 'Revert', 'Reload from disk', '']];
    var rows = CMDS.map(function (c, i) { var r = el('div', 'ed-cmd' + (i === 0 ? ' sel' : '')); r.appendChild(icon(c[0] + '-symbolic')); var t = el('div', 'ed-ct'); t.appendChild(el('b', '', c[1])); if (c[2]) t.appendChild(el('small', '', c[2])); r.appendChild(t); r.appendChild(el('kbd', '', c[3])); list.appendChild(r); return { el: r, name: c[1].toLowerCase() }; });
    main.appendChild(pal);
    var typer = 0;
    var filter = function (s) {
      var first = true;
      rows.forEach(function (r) { var hit = !s || r.name.indexOf(s) >= 0; r.el.classList.toggle('gone', !hit); r.el.classList.toggle('sel', hit && first); if (hit) first = false; });
    };
    return { el: w, open: function (on) { pal.classList.toggle('open', !!on); }, type: function (s) { clearTimeout(typer); var k = 0; q.className = 'typed'; q.textContent = ''; (function step() { k++; q.textContent = s.slice(0, k); filter(s.slice(0, k).toLowerCase()); if (k < s.length) typer = setTimeout(step, 160); })(); }, clear: function () { clearTimeout(typer); q.className = 'ph'; q.textContent = 'Type a command or file...'; filter(''); }, down: function () { var vis = rows.filter(function (r) { return !r.el.classList.contains('gone'); }), i = vis.findIndex(function (r) { return r.el.classList.contains('sel'); }); if (vis[i + 1]) { vis[i].el.classList.remove('sel'); vis[i + 1].el.classList.add('sel'); } } };
  };
  SintyUI.uxScene = function (host) {
    var wr = writeWin(), ed = editWin();
    var api = SintyUI.desk(host, { width: 1440, height: 900, fit: false, menu: ['Write', 'File', 'Edit', 'View', 'Insert', 'Format', 'Table', 'References', 'Review', 'Mailings', 'Tools', 'Help', 'Window'], clock: ['Fri, Nov 13', '12:13'], dock: ['notes', 'files', 'store', 'calendar', 'edit', 'leafs', 'calculator', 'write'] });
    var desk = api.desk, menuApp = desk.querySelector('.sui-menu');
    desk.classList.add('ux-desk');
    desk.appendChild(wr.el); desk.appendChild(ed.el);
    var sync = function () { wr.el.dataset.suiTheme = ed.el.dataset.suiTheme = appThemeOf(); };
    sync(); document.addEventListener('rc-theme', sync);
    var setMenu = function (items) { api.setMenu(items); };
    var timers = [], cur = -1;
    var clear = function () { timers.forEach(clearTimeout); timers.forEach(clearInterval); timers = []; };
    var st = api.el; st.style.position = 'absolute'; st.style.left = st.style.top = '0'; st.style.transformOrigin = '0 0';
    var fit = function () { var k = host.clientWidth / 1440; zfit(st, k, 0, 0); };
    if (window.ResizeObserver) new ResizeObserver(fit).observe(host); FITS.push(fit); fit();
    var dockImgs = desk.querySelectorAll('.sui-dock img');
    var running = function (name) { dockImgs.forEach(function (im) { im.classList.toggle('run', im.src.indexOf('/' + name + '.svg') > 0); }); };
    var cur3 = el('img', 'sui-cursor ux-cur'); cur3.alt = ''; desk.appendChild(cur3);
    var prev = el('div', 'ux-snap-prev'); desk.appendChild(prev);
    var pick = el('div', 'ux-snap-pick'); pick.appendChild(el('b', '', 'Snap Layouts'));
    var grid = el('div', 'ux-snap-grid'), firstZone = null;
    [[[0, 0, 500, 1000], [500, 0, 500, 1000]], [[0, 0, 667, 1000], [667, 0, 333, 1000]], [[0, 0, 333, 1000], [333, 0, 334, 1000], [667, 0, 333, 1000]], [[0, 0, 500, 500], [500, 0, 500, 500], [0, 500, 500, 500], [500, 500, 500, 500]], [[0, 0, 500, 1000], [500, 0, 500, 500], [500, 500, 500, 500]]].forEach(function (zs) {
      var t = el('div', 'ux-snap-tile');
      zs.forEach(function (z) { var b = el('i'); b.style.left = 'calc(' + z[0] / 10 + '% + 2px)'; b.style.top = 'calc(' + z[1] / 10 + '% + 2px)'; b.style.width = 'calc(' + z[2] / 10 + '% - 4px)'; b.style.height = 'calc(' + z[3] / 10 + '% - 4px)'; t.appendChild(b); if (!firstZone) firstZone = b; });
      grid.appendChild(t);
    });
    pick.appendChild(grid); desk.appendChild(pick);
    var thumbs = [];
    var assist = el('div', 'ux-snap-assist'), aflow = el('div', 'ux-snap-flow'), edCard = null;
    [['edit', 'Edit', 'northwind'], ['files', 'Files', 'Home'], ['calendar', 'Calendar', 'Calendar']].forEach(function (a) {
      var c = el('div', 'ux-snap-card'), h = el('div', 'ux-snap-ch'), im = el('img'); im.alt = ''; im.src = base + '../appicons/' + a[0] + '.svg';
      h.appendChild(im); h.appendChild(el('span', '', a[2])); c.appendChild(h);
      var th = el('div', 'ux-snap-thumb'), tw = a[0] === 'edit' ? ed.el.cloneNode(true) : a[0] === 'files' ? heroFiles() : heroCal(), W = { edit: 1238, files: 1079, calendar: 1119 }[a[0]];
      tw.classList.add('ux-th-win'); tw.style.transform = 'scale(' + (220 / W).toFixed(4) + ')'; th.appendChild(tw); thumbs.push(tw); c.appendChild(th); aflow.appendChild(c); if (a[0] === 'edit') edCard = c;
    });
    assist.appendChild(aflow); desk.appendChild(assist);
    var syncTh = function () { thumbs.forEach(function (t) { t.dataset.suiTheme = appThemeOf(); }); }; syncTh(); document.addEventListener('rc-theme', syncTh);
    var curAt = function (x, y, img) { cur3.src = base + '../cursors/sing-' + (img || 'default') + '.png'; cur3.style.opacity = 1; cur3.style.transform = 'translate(' + x + 'px,' + y + 'px)'; };
    var snapLoop = function () {
      desk.dataset.snap = '0'; cur3.style.opacity = 0; edCard.classList.remove('hover'); firstZone.classList.remove('hover');
      timers.push(setTimeout(function () { curAt(560, 160); }, 300));
      timers.push(setTimeout(function () { curAt(560, 66, 'grab'); desk.dataset.snap = '1'; }, 1200));
      timers.push(setTimeout(function () { curAt(560, 40, 'grab'); desk.dataset.snap = '2'; }, 2000));
      timers.push(setTimeout(function () { var r = firstZone.getBoundingClientRect(), b = desk.getBoundingClientRect(), k = b.width / desk.offsetWidth; curAt((r.left - b.left + r.width / 2) / k, (r.top - b.top + r.height / 2) / k, 'grab'); }, 2800));
      timers.push(setTimeout(function () { firstZone.classList.add('hover'); desk.dataset.snap = '3'; }, 3500));
      timers.push(setTimeout(function () { curAt(1080, 470); desk.dataset.snap = '4'; }, 4500));
      timers.push(setTimeout(function () { var r = edCard.getBoundingClientRect(), b = desk.getBoundingClientRect(), k = b.width / desk.offsetWidth; curAt((r.left - b.left + r.width / 2) / k, (r.top - b.top + r.height / 2) / k, 'pointer'); }, 5600));
      timers.push(setTimeout(function () { edCard.classList.add('hover'); }, 6300));
      timers.push(setTimeout(function () { desk.dataset.snap = '5'; cur3.style.opacity = 0; }, 6900));
    };
    api.step = function (i) {
      if (i === cur) return; cur = i; clear();
      desk.dataset.step = i;
      if (i !== 3) desk.dataset.snap = '';
      if (i === 3) { setMenu(['Write', 'File', 'Edit', 'View', 'Insert', 'Format', 'Table', 'References', 'Review', 'Mailings', 'Tools', 'Help', 'Window']); running('write'); wr.tab(0); ed.clear(); ed.open(false); snapLoop(); timers.push(setInterval(snapLoop, 10500)); return; }
      if (i === 2) { setMenu(['Edit', 'File', 'Edit', 'View', 'Go', 'Help', 'Window']); running('edit'); ed.clear(); ed.open(false); timers.push(setTimeout(function () { ed.open(true); }, 500)); timers.push(setTimeout(function () { ed.type('sa'); }, 1600)); timers.push(setTimeout(function () { ed.down(); }, 2700)); timers.push(setTimeout(function () { ed.clear(); }, 4200)); timers.push(setInterval(function () { ed.clear(); timers.push(setTimeout(function () { ed.type('sa'); }, 900)); timers.push(setTimeout(function () { ed.down(); }, 2000)); }, 4200)); return; }
      setMenu(['Write', 'File', 'Edit', 'View', 'Insert', 'Format', 'Table', 'References', 'Review', 'Mailings', 'Tools', 'Help', 'Window']); running('write');
      if (i === 1) { wr.tab(1); return; }
      var f = 0; wr.tab(0); api.frame(0);
      timers.push(setInterval(function () { f = (f + 1) % 3; wr.tab(f); api.frame(f); }, 1700));
    };
    api.frame = function () {};
    requestAnimationFrame(function () { wr.tab(0); });
    return api;
  };
  var FOLD_TPL = ['#21628c', '#2c6c98', '#00315f', '#001d3c', '#4889b3', '#71bcf1', '#0b98bd', '#048cc4', '#03d1d6', '#e6f7ff', '#06456d'];
  var FOLD_PRE = { '#3584e4': ['#3e5c91', '#47659d', '#192d60', '#0d1a3d', '#6282b9', '#8db4f8', '#578ccf', '#5181ce', '#78bffc', '#edf4ff', '#274070'], '#2190a4': FOLD_TPL,
    '#3a944a': ['#2b6b43', '#34764c', '#013c21', '#012412', '#549266', '#7cc793', '#559c5f', '#3a9759', '#8ccc77', '#ebf8ec', '#094f2b'], '#e5a50a': ['#73580a', '#7e6217', '#3d2f01', '#251c01', '#9a7d3b', '#d1af5f', '#ae8127', '#a47a06', '#eca84e', '#fbf3e4', '#533e00'],
    '#e66100': ['#854c26', '#91552e', '#4c2503', '#301400', '#ae714d', '#ea9f73', '#c3714a', '#be6732', '#fd9a7e', '#fff0ea', '#653108'], '#e01b24': ['#894739', '#955041', '#571a07', '#370d03', '#b26c5e', '#ef9a87', '#c66c63', '#c36150', '#fe959a', '#fff0ee', '#692d1f'],
    '#d56199': ['#86445c', '#914d65', '#55162d', '#350b1a', '#ae6a82', '#eb96b3', '#bf6a91', '#bd5e83', '#f294ce', '#ffeff5', '#662a40'], '#9141ac': ['#75497b', '#805286', '#491c4a', '#2d0f2e', '#9c6fa2', '#d49cdb', '#a672b8', '#a466b0', '#cfa0f9', '#faf0fd', '#582f5c'],
    '#787878': ['#555e63', '#5e686d', '#2a3237', '#181e21', '#7a8388', '#a9b5bc', '#7f8c91', '#76848b', '#aabbc0', '#f2f4f5', '#3a4347'] };
  var okLin = function (c) { return c <= 0.04045 ? c / 12.92 : Math.pow((c + 0.055) / 1.055, 2.4); };
  var okSrgb = function (c) { return c <= 0.0031308 ? 12.92 * c : 1.055 * Math.pow(c, 1 / 2.4) - 0.055; };
  var okParse = function (hex) {
    var h = hex.replace('#', ''), r = okLin(parseInt(h.slice(0, 2), 16) / 255), g = okLin(parseInt(h.slice(2, 4), 16) / 255), b = okLin(parseInt(h.slice(4, 6), 16) / 255);
    var l = Math.cbrt(0.4122214708 * r + 0.5363325363 * g + 0.0514459929 * b), m = Math.cbrt(0.2119034982 * r + 0.6806995451 * g + 0.1073969566 * b), s = Math.cbrt(0.0883024619 * r + 0.2817188376 * g + 0.6299787005 * b);
    var L = 0.2104542553 * l + 0.7936177850 * m - 0.0040720468 * s, A = 1.9779984951 * l - 2.4285922050 * m + 0.4505937099 * s, B = 0.0259040371 * l + 0.7827717662 * m - 0.8086757660 * s;
    var hue = Math.atan2(B, A) * 180 / Math.PI; if (hue < 0) hue += 360;
    return { l: L, c: Math.sqrt(A * A + B * B), h: hue };
  };
  var okRgb = function (L, C, H) {
    var a = C * Math.cos(H * Math.PI / 180), b = C * Math.sin(H * Math.PI / 180);
    var l = Math.pow(L + 0.3963377774 * a + 0.2158037573 * b, 3), m = Math.pow(L - 0.1055613458 * a - 0.0638541728 * b, 3), s = Math.pow(L - 0.0894841775 * a - 1.2914855480 * b, 3);
    return [4.0767416621 * l - 3.3077115913 * m + 0.2309699292 * s, -1.2684380046 * l + 2.6097574011 * m - 0.3413193965 * s, -0.0041960863 * l - 0.7034186147 * m + 1.7076147010 * s];
  };
  var okFormat = function (L, C, H) {
    var v = okRgb(L, C, H);
    for (var i = 0; i < 80; i++) { if (v.every(function (x) { return x >= -0.0001 && x <= 1.0001; })) break; C *= 0.95; v = okRgb(L, C, H); }
    return '#' + v.map(function (x) { var n = Math.round(Math.min(1, Math.max(0, okSrgb(Math.min(1, Math.max(0, x))))) * 255); return ('0' + n.toString(16)).slice(-2); }).join('');
  };
  var foldPalette = function (hex) {
    hex = hex.toLowerCase(); if (FOLD_PRE[hex]) return FOLD_PRE[hex];
    var ac = okParse(hex), fr = okParse(FOLD_TPL[6]), ratio = Math.min(1, Math.max(0.15, ac.c / fr.c)), hue = ac.c < 0.02 ? fr.h : ac.h;
    return FOLD_TPL.map(function (t) { var p = okParse(t), off = p.h - fr.h + 180; off = off - Math.floor(off / 360) * 360 - 180; return okFormat(p.l, p.c * ratio, hue + off * 0.35); });
  };
  var foldSrc = {}, foldUrls = {}, foldHex = null, foldJob = 0;
  var foldName = function (src) { var m = /(?:^|\/)(c-(?:folder[\w-]*|user-desktop))\.svg$/.exec(src); return m ? m[1] : null; };
  var foldApply = function () {
    if (!foldHex) return;
    var pal = foldPalette(foldHex), job = ++foldJob, names = {};
    [].forEach.call(document.querySelectorAll('img:not([data-fold])'), function (im) { var fn = foldName(im.getAttribute('src') || ''); if (fn) im.dataset.fold = fn; });
    [].forEach.call(document.querySelectorAll('img[data-fold]'), function (im) { names[im.dataset.fold] = 1; });
    Object.keys(names).forEach(function (n) {
      (foldSrc[n] || (foldSrc[n] = fetch(base + n + '.svg').then(function (r) { return r.text(); }))).then(function (txt) {
        if (job !== foldJob) return;
        var out = txt; FOLD_TPL.forEach(function (t, i) { out = out.split(t).join('\u0001' + i + '\u0001').split(t.toUpperCase()).join('\u0001' + i + '\u0001'); });
        FOLD_TPL.forEach(function (t, i) { out = out.split('\u0001' + i + '\u0001').join(pal[i]); });
        var key = n + pal[6]; if (!foldUrls[key]) foldUrls[key] = URL.createObjectURL(new Blob([out], { type: 'image/svg+xml' }));
        [].forEach.call(document.querySelectorAll('img[data-fold="' + n + '"]'), function (im) { im.src = foldUrls[key]; });
      });
    });
  };
  SintyUI.folderAccent = function (hex) { if (!/^#[0-9a-f]{6}$/i.test(hex || '')) return; foldHex = hex; foldApply(); };
  SintyUI.folderPalette = foldPalette;
  var img = function (src, cls) { var i = el('img', cls); i.alt = ''; i.src = base + src; var fn = foldName(src); if (fn) { i.dataset.fold = fn; if (foldHex) setTimeout(foldApply, 0); } return i; };
  var heroFiles = function () {
    var w = el('div', 'sui-win sui-app hl-win hl-files');
    var side = el('div', 'hl-side');
    [['document-open-recent', 'Recent'], ['user-home', 'Home', 1], ['folder-documents', 'Documents'], ['folder-download', 'Downloads'], ['folder-pictures', 'Pictures'], ['folder-music', 'Music'], ['folder-videos', 'Videos']].forEach(function (r) { var d = el('div', 'hl-srow' + (r[2] ? ' sel' : '')); d.appendChild(icon(r[0] + '-symbolic')); d.appendChild(el('span', '', r[1])); side.appendChild(d); });
    w.appendChild(side);
    var list = el('div', 'hl-flist');
    [['folder-cloud', 'Cloud'], ['user-desktop', 'Desktop'], ['folder-documents', 'Documents'], ['folder-download', 'Downloads'], ['folder-music', 'Music'], ['folder-pictures', 'Pictures'], ['folder-publicshare', 'Public'], ['folder-templates', 'Templates'], ['folder-videos', 'Videos'], ['folder', 'Projects']].forEach(function (r) { var d = el('div', 'hl-frow'); d.appendChild(img('c-' + r[0] + '.svg')); d.appendChild(el('span', '', r[1])); d.appendChild(icon('go-next-symbolic')); list.appendChild(d); });
    w.appendChild(list);
    w.appendChild(el('span', 'hl-count', '22 items'));
    var bb = el('div', 'wr-bubs hl-bubs');
    bb.appendChild(bub('sidebar-show'));
    var cr = el('span', 'sui-bub hl-crumb'); cr.appendChild(icon('go-home-symbolic')); cr.appendChild(el('span', '', 'Tester')); bb.appendChild(cr);
    ['system-search', 'view-pin', 'list-drag-handle', 'window-close'].forEach(function (n) { bb.appendChild(bub(n)); });
    w.appendChild(bb);
    return w;
  };
  var CAL_EV = {
    4: [['', 'Holiday', 'g']], 5: [['14:00', 'Interview', 'o']], 6: [['09:00', 'Team standup', 'b']], 8: [['10:00', 'Family brunch', 'g']],
    9: [['08:00', 'Morning run', 'b'], ['09:00', 'Team standup', 'b'], ['10:00', 'Design review', 'o'], 1],
    10: [['10:00', 'Call with Rosa', 'o'], ['14:00', 'Release planning', 'o'], ['18:00', 'Climbing', 'g']],
    11: [['09:00', 'Team standup', 'b'], ['12:00', 'Lunch with Ana', 'g'], ['19:00', 'Dinner with Leo', 'b']],
    12: [['09:00', 'Standup', 'o'], ['15:00', 'Quarterly review', 'p'], ['18:00', 'Parent meeting', 'g']],
    13: [['', 'Book the Lisbon flat', 't'], ['', 'Send the Q3 report', 't'], ['', 'Review the roadmap', 't'], 5],
    14: [['', 'Call the plumber', 't'], ['', 'Book the dentist', 't'], ['', 'Update the release notes', 't'], 1],
    15: [['', 'Plan the weekend', 't'], ['', 'Send the Q4 budget', 't'], ['12:00', 'Lunch at Nonna', 'g']],
    16: [['', 'Renew the passport', 't'], ['11:00', 'Dentist', 'o']], 17: [['', 'Buy a gift for Nora', 't'], ['09:00', 'Team standup', 'b']],
    18: [['16:00', 'Workshop: SIX', 'p']], 19: [['', 'Plan the Lisbon trip', 't'], ['19:00', 'Dinner with Leo', 'g']], 20: [['', 'Prepare the accounts', 't']],
    22: [['10:00', 'Release planning', 'p']], 23: [['09:00', 'Team standup', 'b']], 24: [['17:00', 'Yoga', 'g']],
    25: [['', 'Renew the car insurance', 't'], ['08:00', 'Trip to Lisbon', 'r']], 26: [['', 'Lisbon', 'r']], 29: [['', 'Mom birthday', 'r']],
  };
  var heroCal = function () {
    var w = el('div', 'sui-win sui-app hl-win hl-cal');
    var side = el('div', 'hl-cside');
    var mh = el('div', 'hl-mhead'); mh.appendChild(icon('go-previous-symbolic')); mh.appendChild(el('b', '', 'November 2026')); mh.appendChild(el('span', '', 'Today')); mh.appendChild(icon('go-next-symbolic')); side.appendChild(mh);
    var mg = el('div', 'hl-mini');
    ['M', 'T', 'W', 'T', 'F', 'S', 'S'].forEach(function (d) { mg.appendChild(el('i', 'h', d)); });
    for (var k = 0; k < 6; k++) mg.appendChild(el('i', '', ''));
    for (var d = 1; d <= 30; d++) mg.appendChild(el('i', (CAL_EV[d] ? 'ev' : '') + (d === 14 ? ' today' : ''), String(d)));
    side.appendChild(mg);
    var grp = function (title, rows) { var g = el('div', 'hl-cgrp'); g.appendChild(el('b', 'hl-cgt', title)); rows.forEach(function (r) { var rw = el('div', 'hl-crow'); var dot = el('i', 'dot'); dot.style.background = r[2]; rw.appendChild(dot); var t = el('div', ''); t.appendChild(el('span', '', r[0])); if (r[1]) t.appendChild(el('small', '', r[1])); rw.appendChild(t); rw.appendChild(el('span', 'sui-switch on')); rw.appendChild(icon('view-more-symbolic')); g.appendChild(rw); }); return g; };
    side.appendChild(grp('Calendars', [['Local', 'Default', '#3584e4'], ['Tasks', '', '#9a9996']]));
    side.appendChild(grp('Sinty Cloud', [['Personal', 'Offline, changes will sync later', '#3584e4'], ['Work', 'Offline, changes will sync later', '#e66100'], ['Family', 'Offline, changes will sync later', '#2ec27e']]));
    var bt = el('div', 'hl-cbtns'); bt.appendChild(el('span', '', 'New Calendar')); bt.appendChild(el('span', '', 'Import')); side.appendChild(bt);
    w.appendChild(side);
    var main = el('div', 'hl-month');
    var hd = el('div', 'hl-days'); ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'].forEach(function (x) { hd.appendChild(el('span', '', x)); }); main.appendChild(hd);
    var grid = el('div', 'hl-grid'), cells = [];
    for (var c = 0; c < 42; c++) {
      var day = c - 5, out = day < 1 || day > 30, num = out ? (day < 1 ? 31 + day - 1 + 1 : day - 30) : day;
      if (day < 1) num = 25 + c + 1;
      var cell = el('div', 'hl-cell' + (out ? ' out' : '') + (day === 14 ? ' today' : ''));
      cell.appendChild(el('span', 'n', String(num)));
      (out ? [] : CAL_EV[day] || []).forEach(function (e) { if (typeof e === 'number') { cell.appendChild(el('span', 'more', e + ' more')); return; } var ch = el('span', 'hl-ev ' + e[2]); if (e[0]) ch.appendChild(el('em', '', e[0])); ch.appendChild(document.createTextNode(e[1])); cell.appendChild(ch); });
      grid.appendChild(cell); cells.push(cell);
    }
    main.appendChild(grid); w.appendChild(main);
    var bb = el('div', 'wr-bubs hl-bubs');
    ['go-previous', 'x-office-calendar', 'go-next'].forEach(function (n) { bb.appendChild(bub(n)); });
    bb.appendChild(el('span', 'sui-bub hl-pill', 'November 2026'));
    var seg = el('span', 'sui-bub sui-sseg hl-seg'); var ind = el('i', 'sui-sseg-ind'); seg.appendChild(ind); ['Month', 'Week', 'Day', 'List'].forEach(function (t, i) { seg.appendChild(el('span', i === 0 ? 'on' : '', t)); }); bb.appendChild(seg);
    ['system-search', 'list-add', 'list-drag-handle', 'window-close'].forEach(function (n) { bb.appendChild(bub(n)); });
    w.appendChild(bb);
    requestAnimationFrame(function () { var t = seg.querySelector('span'); ind.style.left = t.offsetLeft + 'px'; ind.style.width = t.offsetWidth + 'px'; });
    return w;
  };
  var heroSet = function () {
    var p = el('div', 'sui-panel hl-set');
    var head = el('div', 'sui-head'); head.appendChild(icon('go-previous-symbolic')); head.appendChild(el('h4', '', 'Desktop')); var rv = icon('edit-undo-symbolic'); rv.classList.add('rv'); head.appendChild(rv); p.appendChild(head);
    var g1 = el('div', 'sui-group'); var gh = el('div', 'sui-ghead'); gh.appendChild(el('strong', '', 'Current Wallpaper')); g1.appendChild(gh);
    var pv = el('div', 'hl-wall'); g1.appendChild(pv); g1.appendChild(el('div', 'hl-pick', 'Select Picture...'));
    var row = function (ic, t, s, tail) { var r = el('div', 'sui-row'); if (ic) r.appendChild(icon(ic + '-symbolic')); var tx = el('div', 'sui-rtext'); tx.appendChild(el('b', '', t)); if (s) tx.appendChild(el('small', '', s)); r.appendChild(tx); if (tail === 'sw') r.appendChild(el('span', 'sui-switch')); else if (tail) { var v = el('span', 'sui-val', tail); v.appendChild(icon('go-down-symbolic')); r.appendChild(v); } else r.appendChild(icon('go-next-symbolic')); return r; };
    g1.appendChild(row('preferences-desktop-wallpaper', 'Wallpapers', 'Gallery, rotation and dynamic wallpapers'));
    p.appendChild(g1);
    var g2 = el('div', 'sui-group'); var gh2 = el('div', 'sui-ghead'); gh2.appendChild(el('strong', '', 'Appearance and Layout')); g2.appendChild(gh2);
    g2.appendChild(row('', 'Theme', '', 'Dual (Default)'));
    g2.appendChild(row('', 'Show Desktop Icons', 'Display files from your desktop folder on screen', 'sw'));
    g2.appendChild(row('preferences-color', 'Colors and Effects', 'Accent color, dark schedule and transparency'));
    g2.appendChild(row('video-display', 'Dock', 'Visibility, position, style and icon size'));
    g2.appendChild(row('view-app-grid', 'Panel and Launcher', 'Top panel, items, launcher and Settings window'));
    g2.appendChild(row('window', 'Windows and Snap', 'Snap layouts, tiling, titlebars and switcher'));
    g2.appendChild(row('view-dual', 'Workspaces', 'Dynamic or fixed, one set per display'));
    p.appendChild(g2);
    return p;
  };
  SintyUI.heroScene = function (host) {
    var api = SintyUI.desk(host, { width: 1920, height: 1080, fit: false, menu: ['Calendar', 'File', 'Edit', 'View', 'Go', 'Help', 'Window'], clock: ['Sat, Nov 14', '09:19'], dock: ['notes', 'files', 'store', 'calendar', 'edit', 'leafs', 'calculator'] });
    var desk = api.desk; desk.classList.add('hl-desk');
    var f = heroFiles(), c = heroCal(), s = heroSet();
    desk.appendChild(f); desk.appendChild(c); desk.appendChild(s);
    var sync = function () { f.dataset.suiTheme = c.dataset.suiTheme = appThemeOf(); };
    var MENUS = { Files: ['Files', 'File', 'Edit', 'View', 'Go', 'Help', 'Window'], Calendar: ['Calendar', 'File', 'Edit', 'View', 'Go', 'Help', 'Window'], Settings: ['Settings', 'Edit', 'View', 'Help', 'Window'] };
    var cur = 'Calendar', zc = 10, wins = { Files: f, Calendar: c, Settings: s };
    var wallG = s.querySelector('.hl-wall'); wallG = wallG && wallG.parentNode !== s ? wallG.parentNode : wallG;
    api.focus = function (name) { if (name === cur || !MENUS[name]) return; cur = name; api.setMenu(MENUS[name]); var w = wins[name]; if (w) w.style.zIndex = ++zc; SintyUI.liftNode(desk, name === 'Settings' ? wallG : null, 900); };
    Object.keys(wins).forEach(function (k) { wins[k].addEventListener('pointerdown', function () { api.focus(k); }); });
    sync(); document.addEventListener('rc-theme', sync);
    desk.querySelectorAll('.sui-dock img').forEach(function (im) { if (/\/(files|calendar)\.svg$/.test(im.src)) im.classList.add('run'); });
    var st = api.el; st.style.position = 'absolute'; st.style.left = st.style.top = '0'; st.style.transformOrigin = '0 0';
    var fit = function () { zfit(st, host.clientWidth / 1920); };
    if (window.ResizeObserver) new ResizeObserver(fit).observe(host); FITS.push(fit); fit();
    return api;
  };
  var fitStage = function (host, st, w) {
    st.style.position = 'absolute'; st.style.left = st.style.top = '0'; st.style.transformOrigin = '0 0';
    var fit = function () { zfit(st, host.clientWidth / w); };
    if (window.ResizeObserver) new ResizeObserver(fit).observe(host); FITS.push(fit); fit();
  };
  var hhmm = function (d) { return String(d.getHours()).padStart(2, '0') + ':' + String(d.getMinutes()).padStart(2, '0'); };
  var appImg = function (n) { var im = el('img'); im.alt = ''; im.src = base + '../appicons/' + n + '.svg'; return im; };
  var hsv2rgb = function (h, s, v) {
    var i = Math.floor(h * 6), f = h * 6 - i, p = v * (1 - s), q = v * (1 - f * s), t = v * (1 - (1 - f) * s);
    var c = [[v, t, p], [q, v, p], [p, v, t], [p, q, v], [t, p, v], [v, p, q]][i % 6];
    return 'rgb(' + c.map(function (x) { return Math.round(x * 255); }).join(',') + ')';
  };
  var tvTone = function (ban, im) {
    var run = function () {
      var cv = document.createElement('canvas'); cv.width = cv.height = 24;
      var cx = cv.getContext('2d'); if (!cx) return;
      try { cx.drawImage(im, 0, 0, 24, 24); var d = cx.getImageData(0, 0, 24, 24).data; } catch (e) { return; }
      var r = 0, g = 0, b = 0, tot = 0;
      for (var i = 0; i < d.length; i += 4) {
        if (d[i + 3] < 160) continue;
        var pr = d[i] / 255, pg = d[i + 1] / 255, pb = d[i + 2] / 255, mx = Math.max(pr, pg, pb), mn = Math.min(pr, pg, pb);
        var sa = mx > 0 ? (mx - mn) / mx : 0, w = sa * sa * mx + 0.02;
        r += pr * w; g += pg * w; b += pb * w; tot += w;
      }
      if (!tot) return;
      r /= tot; g /= tot; b /= tot;
      var mx2 = Math.max(r, g, b), mn2 = Math.min(r, g, b), dl = mx2 - mn2, h = 0;
      if (dl) h = mx2 === r ? ((g - b) / dl + 6) % 6 : mx2 === g ? (b - r) / dl + 2 : (r - g) / dl + 4;
      h /= 6;
      var sat = Math.min(mx2 ? dl / mx2 : 0, 0.8), viv = Math.min(sat / 0.45, 1);
      ban.style.setProperty('--t1', hsv2rgb(h, sat * 0.8, 0.3 + 0.3 * viv));
      ban.style.setProperty('--t2', hsv2rgb(h, Math.min(sat * 1.05, 0.85), 0.12 + 0.08 * viv));
      ban.style.setProperty('--glow', hsv2rgb(h, Math.min(sat * 1.2, 0.9), 0.95));
      ban.style.setProperty('--amb', String(0.1 + 0.25 * viv));
    };
    if (im.complete && im.naturalWidth) run(); else im.addEventListener('load', run, { once: true });
  };
  var tvTile = function (n, label, cls) {
    var t = el('div', cls), ban = el('div', 'ff-tv-ban'), amb = el('i', 'ff-tv-amb'), im = appImg(n);
    amb.style.backgroundImage = 'url("' + im.src + '")';
    ban.appendChild(amb); ban.appendChild(im); t.appendChild(ban); t.appendChild(el('span', '', label));
    tvTone(ban, im);
    return t;
  };
  SintyUI.tvScene = function (host) {
    var st = el('div', 'sui sui-stage ff-tv');
    var head = el('div', 'ff-tv-head'), hi = el('b', 'ff-tv-hi'), side = el('div', 'ff-tv-side'), clk = el('span', 'ff-tv-clock');
    side.appendChild(clk); side.appendChild(icon('emblem-system-symbolic'));
    head.appendChild(hi); head.appendChild(side); st.appendChild(head);
    st.appendChild(el('span', 'ff-tv-sec', 'Apps'));
    var row = el('div', 'ff-tv-row');
    [['web-netflix', 'Netflix'], ['web-youtube', 'YouTube'], ['web-spotify', 'Spotify'], ['music', 'Music'], ['browser', 'Browser'], ['store', 'Store']].forEach(function (a, i) {
      var t = tvTile(a[0], a[1], 'ff-tv-tile' + (i === 0 ? ' on' : '')); row.appendChild(t);
    });
    st.appendChild(row);
    var tick = function () { var d = new Date(), h = d.getHours(); hi.textContent = h < 12 ? 'Good morning' : h < 18 ? 'Good afternoon' : 'Good evening'; clk.textContent = hhmm(d); };
    tick(); setInterval(tick, 15000);
    host.appendChild(st); fitStage(host, st, 1920);
    var tiles = row.children, k = 0;
    return { el: st, step: function () { tiles[k].classList.remove('on'); k = (k + 1) % tiles.length; tiles[k].classList.add('on'); } };
  };
  SintyUI.phoneScene = function (host) {
    var st = el('div', 'sui sui-stage ff-ph'), cells = {};
    var bar = el('div', 'ff-ph-bar'), clk = el('b', '', ''), ic = el('span', 'ff-ph-ic');
    ['preferences-system-notifications-symbolic', 'gap', 'network-wireless-symbolic', 'audio-volume-high-symbolic'].forEach(function (n) { ic.appendChild(n === 'gap' ? el('span', 'gap') : icon(n)); });
    bar.appendChild(clk); bar.appendChild(ic); st.appendChild(bar);
    var grid = el('div', 'ff-ph-grid');
    [['browser', 'Browser'], ['messages', 'Messages'], ['photos', 'Photos'], ['music', 'Music'], ['camera', 'Camera'], ['calendar', 'Calendar'], ['maps', 'Maps'], ['weather', 'Weather'], ['clock', 'Clock'], ['notes', 'Notes'], ['podcasts', 'Podcasts'], ['store', 'Store']].forEach(function (a) {
      var c = el('div', 'ff-ph-app'); c.appendChild(appImg(a[0])); c.appendChild(el('span', '', a[1])); grid.appendChild(c); cells[a[0]] = c;
    });
    st.appendChild(grid);
    var layer = el('div', 'ff-ph-open'); st.appendChild(layer);
    var tap = el('span', 'ff-ph-tap'); st.appendChild(tap);
    var nav = el('div', 'ff-ph-nav'); nav.appendChild(icon('go-previous-symbolic')); nav.appendChild(el('i', 'ff-ph-pill')); nav.appendChild(icon('view-app-grid-symbolic')); st.appendChild(nav);
    var tick = function () { clk.textContent = hhmm(new Date()); };
    tick(); setInterval(tick, 15000);
    host.appendChild(st); fitStage(host, st, 412);
    var wins = {}, cur = null, ts = [], at = function (ms, fn) { ts.push(setTimeout(fn, ms)); };
    var themeW = function () { Object.keys(wins).forEach(function (k) { wins[k].dataset.suiTheme = appThemeOf(); }); }; document.addEventListener('rc-theme', themeW);
    var touchAt = function (x, y) { tap.style.left = x + 'px'; tap.style.top = y + 'px'; tap.classList.remove('on'); void tap.offsetWidth; tap.classList.add('on'); };
    var open = function (id) {
      var c = cells[id], gx = c.offsetLeft + grid.offsetLeft + c.offsetWidth / 2, gy = c.offsetTop + grid.offsetTop + 32;
      touchAt(gx, gy);
      if (!wins[id]) { var w = el('div', 'ff-ph-win'); layer.appendChild(w); wins[id] = w; if (SintyUI.appWin) SintyUI.appWin(w, id, 0, true); themeW(); }
      Object.keys(wins).forEach(function (k) { wins[k].classList.toggle('on', k === id); });
      layer.style.transformOrigin = gx + 'px ' + (gy - 30) + 'px';
      cur = id; st.classList.add('app');
    };
    var home = function () { touchAt(206, 892); st.classList.remove('app'); };
    var reduce = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
    var loop = function () {
      ts.forEach(clearTimeout); ts = [];
      at(1200, function () { if (wins.messages) wins.messages.classList.remove('conv'); open('messages'); });
      at(2800, function () { touchAt(160, 175); });
      at(3000, function () { wins.messages.classList.add('conv'); });
      at(6400, home);
      at(7800, function () { open('weather'); });
      at(11400, home);
      at(12800, function () { open('music'); });
      at(16600, home);
    };
    if (!reduce) { loop(); setInterval(loop, 18000); }
    return { el: st };
  };
  SintyUI.tabletScene = function (host) {
    var st = el('div', 'sui sui-stage ff-tb');
    var top = el('div', 'ff-tb-top'), lg = icon('emblem-singularity'); lg.classList.add('lg');
    var nm = el('b', '', 'Notes'), rt = el('span', 'ff-tb-rt'), dt = el('span', '', '');
    top.appendChild(lg); top.appendChild(nm);
    ['network-wireless-symbolic', 'audio-volume-high-symbolic', 'gap', 'preferences-system-notifications-symbolic'].forEach(function (n) { rt.appendChild(n === 'gap' ? el('span', 'gap') : icon(n)); });
    rt.appendChild(dt); top.appendChild(rt);
    var dim = el('div', 'ff-tb-dim'), strip = el('div', 'ff-tb-strip'), ws = el('div', 'ff-tb-ws'), wsl = el('span', '', 'Workspace 1'), add = el('div', 'ff-tb-add');
    ws.appendChild(wsl); add.appendChild(icon('list-add-symbolic')); strip.appendChild(ws); strip.appendChild(add);
    st.appendChild(dim); st.appendChild(strip); st.appendChild(top);
    var guides = el('div', 'ff-tb-guides'); [1 / 3, 1 / 2, 2 / 3].forEach(function (f) { var g = el('i'); g.style.left = (f * 100) + '%'; guides.appendChild(g); }); st.appendChild(guides);
    var mk = function (id, name, ic, side) { var p = el('div', 'ff-tb-pane ' + side), body = el('div', 'ff-tb-body'), pill = el('span', 'ff-tb-name'), im = el('img'); im.alt = ''; im.src = base + '../appicons/' + ic + '.svg'; pill.appendChild(im); pill.appendChild(el('span', '', name)); p.appendChild(body); p.appendChild(pill); st.appendChild(p); return { el: p, body: body, id: id }; };
    var L = mk('notes', 'Notes', 'notes', 'l'), R = mk('calendar', 'Calendar', 'calendar', 'r');
    var div = el('div', 'ff-tb-div'); div.appendChild(el('i')); var touch = el('span', 'ff-tb-touch'); div.appendChild(touch); st.appendChild(div);
    var dock = el('div', 'ff-tb-dock'), grid = el('span', 'ff-tb-grid'); for (var g = 0; g < 9; g++) grid.appendChild(el('i')); dock.appendChild(grid);
    var ovb = el('span', 'ff-tb-ovb'); ovb.appendChild(el('i')); ovb.appendChild(el('i')); dock.appendChild(ovb);
    ['files', 'photos', 'music', 'store', 'write', 'calculator', '|', 'notes', 'calendar'].forEach(function (n, i) { if (n === '|') { dock.appendChild(el('span', 'sep')); return; } var im = el('img', i > 6 ? 'run' : ''); im.alt = ''; im.src = base + '../appicons/' + n + '.svg'; dock.appendChild(im); });
    st.appendChild(dock);
    host.appendChild(st); fitStage(host, st, 1180);
    var sync = function () { [L.el, R.el].forEach(function (p) { p.dataset.suiTheme = appThemeOf(); }); }; sync(); document.addEventListener('rc-theme', sync);
    var X0 = 0, Y0 = 36, W = 1180, H = 676, GAP = 4;
    var place = function (f) {
      var lw = Math.round(W * f - GAP / 2);
      L.el.style.left = X0 + 'px'; L.el.style.top = Y0 + 'px'; L.el.style.width = lw + 'px'; L.el.style.height = H + 'px';
      R.el.style.left = (lw + GAP) + 'px'; R.el.style.top = Y0 + 'px'; R.el.style.width = (W - lw - GAP) + 'px'; R.el.style.height = H + 'px';
      div.style.left = (lw + GAP / 2) + 'px';
    };
    var tick = function () { var d = new Date(); dt.textContent = d.toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' }).replace(',', '') + '  ' + hhmm(d); };
    tick(); setInterval(tick, 15000);
    place(0.5);
    var built = false, build = function () { if (built || !SintyUI.appWin) return; built = true; SintyUI.appWin(L.body, L.id, 0, true); SintyUI.appWin(R.body, R.id, 0, true); };
    var ts = [], at = function (ms, fn) { ts.push(setTimeout(fn, ms)); };
    var drag = function (f) { st.classList.add('dragging'); place(f); };
    var drop = function (f) { st.classList.remove('dragging'); place(f); };
    var loop = function () {
      ts.forEach(clearTimeout); ts = []; build();
      st.classList.remove('ov', 'held'); drop(0.5);
      at(900, function () { st.classList.add('held'); });
      at(1300, function () { drag(0.6); });
      at(1700, function () { drag(0.7); });
      at(2200, function () { drop(2 / 3); st.classList.remove('held'); });
      at(3400, function () { st.classList.add('held'); });
      at(3800, function () { drag(0.5); });
      at(4300, function () { drag(0.36); });
      at(4800, function () { drop(1 / 3); st.classList.remove('held'); });
      at(6000, function () { st.classList.add('held'); drag(0.42); });
      at(6500, function () { drop(0.5); st.classList.remove('held'); });
      at(7600, function () { ovb.classList.add('press'); });
      at(7800, function () { ovb.classList.remove('press'); st.classList.add('ov'); });
      at(10800, function () { st.classList.remove('ov'); });
    };
    var reduce = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
    requestAnimationFrame(function () { build(); if (!reduce) { loop(); setInterval(loop, 12000); } });
    return { el: st };
  };
  SintyUI.watchScene = function (host) {
    var cv = el('canvas', 'ff-wt'); host.appendChild(cv);
    var ink = [243, 241, 236], dial = [16, 20, 28], acc = '#ff6a2b';
    var rgba = function (c, a) { return 'rgba(' + c[0] + ',' + c[1] + ',' + c[2] + ',' + a + ')'; };
    var mix = function (a, b, t) { return [0, 1, 2].map(function (i) { return Math.round(a[i] + (b[i] - a[i]) * t); }); };
    var rr = function (g, x, y, w, h, r) { g.beginPath(); g.moveTo(x + r, y); g.arcTo(x + w, y, x + w, y + h, r); g.arcTo(x + w, y + h, x, y + h, r); g.arcTo(x, y + h, x, y, r); g.arcTo(x, y, x + w, y, r); g.closePath(); };
    var dauph = function (g, len, tail, w, lc, dc) {
      var sh = -len * 0.12;
      g.beginPath(); g.moveTo(0, tail); g.lineTo(-w / 2, sh); g.lineTo(0, -len); g.closePath(); g.fillStyle = lc; g.fill();
      g.beginPath(); g.moveTo(0, tail); g.lineTo(w / 2, sh); g.lineTo(0, -len); g.closePath(); g.fillStyle = dc; g.fill();
    };
    var txt = function (g, t, x, y, px, wt, track) { g.font = wt + ' ' + px + 'px Inter, sans-serif'; if ('letterSpacing' in g) g.letterSpacing = track + 'px'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(t, x + track / 2, y); if ('letterSpacing' in g) g.letterSpacing = '0px'; };
    var draw = function () {
      var dpr = Math.min(window.devicePixelRatio || 1, 3), W = host.clientWidth, H = host.clientHeight;
      if (!W || !H) return;
      if (cv.width !== Math.round(W * dpr)) { cv.width = Math.round(W * dpr); cv.height = Math.round(H * dpr); }
      var g = cv.getContext('2d'); g.setTransform(dpr, 0, 0, dpr, 0, 0);
      var s = Math.min(W, H), cx = W / 2, cy = H / 2, r = s / 2, d = new Date();
      g.fillStyle = rgba(dial, 1); g.fillRect(0, 0, W, H);
      var vg = g.createRadialGradient(cx, cy, r * 0.35, cx, cy, r * 1.42);
      vg.addColorStop(0, 'rgba(255,255,255,0)'); vg.addColorStop(1, 'rgba(255,255,255,0.13)');
      g.fillStyle = vg; g.fillRect(0, 0, W, H);
      g.strokeStyle = rgba(ink, 0.5); g.lineWidth = s * 0.004;
      for (var i = 0; i < 60; i++) { if (i % 5 === 0) continue; var a = i * Math.PI / 30; g.beginPath(); g.moveTo(cx + Math.sin(a) * r * 0.93, cy - Math.cos(a) * r * 0.93); g.lineTo(cx + Math.sin(a) * r * 0.88, cy - Math.cos(a) * r * 0.88); g.stroke(); }
      for (var h = 0; h < 12; h++) {
        var bw = s * 0.022, offs = h === 0 ? [-bw * 0.75, bw * 0.75] : [0];
        g.save(); g.translate(cx, cy); g.rotate(h * Math.PI / 6);
        offs.forEach(function (o) { var lg = g.createLinearGradient(o - bw / 2, 0, o + bw / 2, 0); lg.addColorStop(0, rgba(ink, 1)); lg.addColorStop(0.5, rgba(ink, 0.82)); lg.addColorStop(1, rgba(ink, 0.6)); g.fillStyle = lg; rr(g, o - bw / 2, -r * 0.87, bw * (h === 0 ? 0.8 : 1), r * 0.17, bw * 0.2); g.fill(); });
        g.restore();
      }
      g.fillStyle = rgba(ink, 0.72); txt(g, 'SINGULARITY', cx, cy - r * 0.42, s * 0.03, 600, s * 0.008);
      g.fillStyle = rgba(ink, 0.42); txt(g, 'AUTOMATIC', cx, cy + r * 0.42, s * 0.022, 500, s * 0.006);
      var ww = s * 0.11, wh = s * 0.075, wx = cx + r * 0.55 - ww / 2, wy = cy - wh / 2;
      g.fillStyle = rgba(ink, 0.35); rr(g, wx - 1.5, wy - 1.5, ww + 3, wh + 3, s * 0.008); g.fill();
      g.fillStyle = 'rgb(247,245,240)'; rr(g, wx, wy, ww, wh, s * 0.006); g.fill();
      g.fillStyle = 'rgb(26,26,31)'; txt(g, String(d.getDate()), cx + r * 0.55, cy, s * 0.045, 600, 0);
      var sec = d.getSeconds(), ha = ((d.getHours() % 12) + d.getMinutes() / 60 + sec / 3600) * Math.PI / 6, ma = (d.getMinutes() + sec / 60) * Math.PI / 30, sa = sec * Math.PI / 30;
      var dark = rgba(mix(ink, dial, 0.38), 1);
      [0, 1].forEach(function (pass) {
        var dx = pass ? 0 : s * 0.006, dy = pass ? 0 : s * 0.014, lc = pass ? rgba(ink, 1) : 'rgba(0,0,0,0.28)', dc = pass ? dark : 'rgba(0,0,0,0.28)';
        g.save(); g.translate(cx + dx, cy + dy); g.rotate(ha); dauph(g, r * 0.54, r * 0.08, s * 0.05, lc, dc); g.restore();
        g.save(); g.translate(cx + dx, cy + dy); g.rotate(ma); dauph(g, r * 0.84, r * 0.09, s * 0.04, lc, dc); g.restore();
      });
      g.fillStyle = rgba(ink, 1); g.beginPath(); g.arc(cx, cy, s * 0.022, 0, Math.PI * 2); g.fill();
      g.save(); g.translate(cx + s * 0.004, cy + s * 0.01); g.rotate(sa); g.fillStyle = 'rgba(0,0,0,0.25)'; g.fillRect(-s * 0.003, -r * 0.9, s * 0.006, r * 1.12); g.restore();
      g.save(); g.translate(cx, cy); g.rotate(sa); g.fillStyle = acc; g.fillRect(-s * 0.003, -r * 0.9, s * 0.006, r * 1.12); g.beginPath(); g.arc(0, r * 0.2, s * 0.018, 0, Math.PI * 2); g.fill(); g.restore();
      g.fillStyle = acc; g.beginPath(); g.arc(cx, cy, s * 0.011, 0, Math.PI * 2); g.fill();
    };
    var loop = function () { draw(); setTimeout(loop, 1000 - Date.now() % 1000 + 5); };
    if (window.ResizeObserver) new ResizeObserver(draw).observe(host);
    loop();
    return { el: cv };
  };
  var fxImg = function (src, cls) { var i = el('img', cls || ''); i.alt = ''; i.src = src; return i; };
  var fxIc = function (n) { return fxImg(base + '../icons/' + n + '.svg'); };
  var fxWall = function (n) { return base + '../wall/' + n + '.webp'; };
  var fxReduce = function () { return window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches; };
  var fxTimeline = function () {
    var ts = [];
    return { at: function (ms, fn) { ts.push(setTimeout(fn, ms)); }, clear: function () { ts.forEach(clearTimeout); ts = []; } };
  };
  var fxBar = function (dark) {
    var bar = el('div', 'fx-pbar'), clk = el('b', '', ''), ic = el('span', 'fx-pbar-ic');
    ['preferences-system-notifications-symbolic', 'gap', 'network-wireless-symbolic', 'audio-volume-high-symbolic'].forEach(function (n) { ic.appendChild(n === 'gap' ? el('span', 'gap') : icon(n)); });
    bar.appendChild(clk); bar.appendChild(ic);
    var tick = function () { clk.textContent = hhmm(new Date()); }; tick(); setInterval(tick, 15000);
    return bar;
  };
  var FX_SHOWS = [['nebula', 'The Long Orbit'], ['gate', 'Castle Walls'], ['aurora', 'Northern Line'], ['epic', 'Summit'], ['waves', 'Low Tide'], ['passage', 'The Passage'], ['topology', 'Fault Lines'], ['void', 'Deep Field'], ['loophole', 'Loophole'], ['prospective', 'Vanishing Point']];
  SintyUI.ffTvDemo = function (tvHost, phHost, onCap) {
    var st = el('div', 'sui sui-stage fx-tv');
    var lay = function (cls) { var l = el('div', 'fx-l ' + cls); st.appendChild(l); return l; };
    var cur = null, focus = function (n) { if (cur) cur.classList.remove('on'); cur = n; if (n) n.classList.add('on'); };

    var home = lay('fx-home');
    var head = el('div', 'ff-tv-head'), hi = el('b', 'ff-tv-hi'), side = el('div', 'ff-tv-side'), clk = el('span', 'ff-tv-clock'), gear = el('span', 'fx-gear');
    gear.appendChild(fxIc('singularity-settings')); side.appendChild(clk); side.appendChild(gear); head.appendChild(hi); head.appendChild(side); home.appendChild(head);
    var resT = el('span', 'fx-sec fx-res-t', 'Resume'), resRow = el('div', 'fx-res'); home.appendChild(resT); home.appendChild(resRow);
    var appT = el('span', 'fx-sec fx-app-t', 'Apps'), appRow = el('div', 'fx-apps'); home.appendChild(appT); home.appendChild(appRow);
    var tiles = {};
    [['web-netflix', 'Netflix'], ['web-youtube', 'YouTube'], ['web-spotify', 'Spotify'], ['music', 'Music'], ['browser', 'Browser'], ['store', 'Store']].forEach(function (a) {
      var t = tvTile(a[0], a[1], 'ff-tv-tile fx-t'); appRow.appendChild(t); tiles[a[0]] = t;
    });
    var resCards = {};
    var resCard = function (id, name, bg) {
      var c = el('div', 'fx-rc fx-t'), shot = el('div', 'fx-rc-shot'); shot.style.backgroundImage = 'url("' + bg + '")';
      var lb = el('span', 'fx-rc-l'); lb.appendChild(appImg(id)); lb.appendChild(el('span', '', name));
      c.appendChild(shot); c.appendChild(lb); resCards[id] = c; return c;
    };
    var setResume = function (ids) {
      resRow.textContent = ''; resCards = {};
      ids.forEach(function (id) { resRow.appendChild(resCard(id, id === 'web-netflix' ? 'Netflix' : 'YouTube', fxWall(id === 'web-netflix' ? 'nebula' : 'waves'))); });
      home.classList.toggle('res', ids.length > 0);
    };

    var str = lay('fx-st');
    var sbg = el('div', 'fx-st-bg'); sbg.style.backgroundImage = 'url("' + fxWall('nebula') + '")'; str.appendChild(sbg);
    var rail = el('div', 'fx-st-rail'); ['system-search-symbolic', 'go-home-symbolic', 'video-display-symbolic', 'camera-video-symbolic', 'list-add-symbolic'].forEach(function (n, i) { var s = el('span', i === 1 ? 'on' : ''); s.appendChild(icon(n)); rail.appendChild(s); }); str.appendChild(rail);
    var sh = el('div', 'fx-st-hero');
    sh.appendChild(el('span', 'fx-st-tag', 'Series'));
    sh.appendChild(el('b', 'fx-st-title', 'The Long Orbit'));
    sh.appendChild(el('span', 'fx-st-meta', '2026  ·  3 Seasons  ·  Science Fiction'));
    sh.appendChild(el('p', '', 'A cargo crew wakes up eleven years late, a long way from home, with one working engine and a message nobody remembers sending.'));
    var sbtn = el('div', 'fx-st-btns'), play = el('span', 'fx-st-b w'); play.appendChild(icon('media-playback-start-symbolic')); play.appendChild(el('span', '', 'Play')); sbtn.appendChild(play); sbtn.appendChild(el('span', 'fx-st-b', 'More Info')); sh.appendChild(sbtn);
    str.appendChild(sh);
    var rows = el('div', 'fx-st-rows'), cards = [];
    [['Continue Watching', 0, true], ['Trending Now', 5, false]].forEach(function (r) {
      rows.appendChild(el('span', 'fx-st-rt', r[0]));
      var line = el('div', 'fx-st-line');
      for (var k = 0; k < 6; k++) {
        var s = FX_SHOWS[(r[1] + k) % FX_SHOWS.length], c = el('div', 'fx-st-c fx-t'); c.style.backgroundImage = 'url("' + fxWall(s[0]) + '")';
        c.appendChild(el('b', '', s[1]));
        if (r[2]) { var pb = el('i', 'fx-st-pb'), pf = el('i'); pf.style.width = (22 + (k * 17) % 60) + '%'; pb.appendChild(pf); c.appendChild(pb); }
        line.appendChild(c); cards.push(c);
      }
      rows.appendChild(line);
    });
    str.appendChild(rows);

    var yt = lay('fx-yt');
    var ytop = el('div', 'fx-yt-top'), yrail = el('div', 'fx-yt-rail');
    ['go-home-symbolic', 'system-search-symbolic', 'media-playlist-repeat-symbolic', 'folder-videos-symbolic', 'avatar-default-symbolic'].forEach(function (n, i) { var s = el('span', i === 0 ? 'on' : ''); s.appendChild(icon(n)); yrail.appendChild(s); });
    yt.appendChild(yrail);
    ['All', 'Music', 'Space', 'Live', 'Cooking', 'Travel', 'Podcasts'].forEach(function (c, i) { ytop.appendChild(el('span', i === 0 ? 'on' : '', c)); });
    yt.appendChild(ytop);
    var ygrid = el('div', 'fx-yt-grid');
    [['waves', 'Ten hours of ocean, filmed from a sailboat', 'Open Water', '1.2M views'], ['aurora', 'Chasing the aurora at minus thirty', 'Field Notes', '840K views'], ['epic', 'We climbed it in one day', 'Vertical', '2.1M views'], ['gate', 'Inside a castle that is still lived in', 'Old Stones', '310K views'], ['nebula', 'What a telescope actually sees', 'Deep Field', '4.6M views'], ['passage', 'The quietest train in Europe', 'Slow Rails', '520K views'], ['topology', 'How mountains are made, in nine minutes', 'Earthworks', '1.9M views'], ['prospective', 'Drawing perspective without a ruler', 'Line Study', '690K views']].forEach(function (v) {
      var c = el('div', 'fx-yt-v'), th = el('div', 'fx-yt-th'); th.style.backgroundImage = 'url("' + fxWall(v[0]) + '")'; th.appendChild(el('i', '', (8 + v[1].length % 30) + ':' + String(10 + v[2].length * 3 % 49)));
      c.appendChild(th); c.appendChild(el('b', '', v[1])); c.appendChild(el('span', '', v[2] + '  ·  ' + v[3])); ygrid.appendChild(c);
    });
    yt.appendChild(ygrid);

    var setL = lay('fx-set');
    var glow = el('i', 'fx-glow'); setL.appendChild(glow);
    var shead = el('div', 'fx-set-head'); shead.appendChild(fxIc('singularity-settings')); shead.appendChild(el('b', '', 'Settings')); setL.appendChild(shead);
    var mkGrid = function (items) {
      var g = el('div', 'fx-set-grid'), out = [];
      items.forEach(function (it) { var t = el('div', 'fx-st-tile fx-t'); t.appendChild(fxIc(it[0])); t.appendChild(el('span', '', it[1])); g.appendChild(t); out.push(t); });
      setL.appendChild(g); return { el: g, tiles: out };
    };
    var main = mkGrid([['network-wireless', 'Network'], ['video-television', 'Displays'], ['audio-headphones', 'Sound'], ['singularity-bluetooth', 'Bluetooth'], ['phone', 'Connected Devices'], ['dev.sinty.apps', 'Apps'], ['singularity-screen-reader', 'Accessibility'], ['singularity-dynamic-wallpaper', 'Desktop'], ['../appicons/clock', 'Date & Time'], ['singularity-screen-time', 'Wellbeing'], ['singularity-updates', 'Updates'], ['singularity-settings', 'All Settings']]);
    var more = mkGrid([['singularity-autostart', 'Autostart'], ['preferences-system-notifications', 'Notifications'], ['preferences-system-privacy', 'Privacy'], ['singularity-parental-controls', 'Parental Controls'], ['preferences-desktop-remote-desktop', 'Sharing'], ['singularity-account-generic', 'Online Accounts'], ['input-keyboard', 'Keyboard'], ['printer', 'Printers'], ['drive-harddisk', 'Storage'], ['computer', 'System'], ['sinty-key', 'Sinty Key'], ['singularity-input-methods', 'Region'], ['computer-laptop', 'Power'], ['singularity-equalizer', 'Performance'], ['applications-engineering', 'Developer']]);
    more.el.classList.add('more');
    var page = el('div', 'fx-page'), ph = el('div', 'fx-page-hero');
    ph.appendChild(fxIc('audio-headphones')); ph.appendChild(el('b', '', 'Sound'));
    var back = el('span', 'fx-page-back'); back.appendChild(icon('phone-symbolic')); back.appendChild(icon('go-previous-symbolic')); back.appendChild(el('span', '', 'Back')); ph.appendChild(back);
    page.appendChild(ph);
    var panel = el('div', 'fx-panel'); panel.appendChild(el('b', 'fx-panel-t', 'Sound'));
    var prow = [], grp = function (title) { var g = el('div', 'fx-grp'); if (title) g.appendChild(el('span', 'fx-grp-t', title)); panel.appendChild(g); return g; };
    var row = function (g, ic, t, sub, val, kind) {
      var r = el('div', 'fx-row fx-t'); if (ic) r.appendChild(icon(ic));
      var tx = el('div', 'fx-row-tx'); tx.appendChild(el('span', '', t)); if (sub) tx.appendChild(el('small', '', sub)); r.appendChild(tx);
      if (kind === 'slider') { var sl = el('i', 'fx-sl'), f = el('i'), k = el('i', 'k'); f.style.width = val + '%'; k.style.left = val + '%'; sl.appendChild(f); sl.appendChild(k); r.appendChild(sl); r.slider = { f: f, k: k }; }
      else if (kind === 'switch') r.appendChild(el('i', 'fx-sw on'));
      else if (val) { var v = el('span', 'fx-row-v', val); v.appendChild(icon(kind === 'drop' ? 'pan-down-symbolic' : 'go-next-symbolic')); r.appendChild(v); }
      g.appendChild(r); prow.push(r); return r;
    };
    var g1 = grp('Output');
    row(g1, 'audio-volume-high-symbolic', 'Volume', null, 64, 'slider');
    row(g1, 'video-display-symbolic', 'Output Device', null, 'TV Speakers (HDMI)', 'drop');
    var bal = row(g1, null, 'Balance', null, 50, 'slider');
    row(g1, 'singularity-equalizer-symbolic', 'Equalizer', null, 'Off', 'next');
    var g2 = grp('Media');
    row(g2, null, 'One Player at a Time', 'Pause other media when something starts playing', null, 'switch');
    var g3 = grp('Input'); g3.appendChild(el('span', 'fx-empty', 'No input devices found'));
    page.appendChild(panel); setL.appendChild(page);

    var cursor = fxImg(base + '../cursors/sing-default.png', 'fx-cur'); st.appendChild(cursor);
    var tick = function () { var d = new Date(), h = d.getHours(); hi.textContent = h < 12 ? 'Good morning' : h < 18 ? 'Good afternoon' : 'Good evening'; clk.textContent = hhmm(d); };
    tick(); setInterval(tick, 15000);
    tvHost.appendChild(st); fitStage(tvHost, st, 1920);

    var rm = el('div', 'sui sui-stage fx-rm');
    rm.appendChild(fxBar());
    var rh = el('div', 'fx-rm-head'), rt = el('b', '', 'Remote'), sw = el('span', 'fx-rm-sw'), swI = icon('input-touchpad-symbolic'); sw.appendChild(swI);
    rh.appendChild(rt); rh.appendChild(sw); rh.appendChild(el('span', 'fx-rm-done', 'Done')); rm.appendChild(rh);
    var pad = el('div', 'fx-rm-pad'), keys = {};
    [['up', 'go-up-symbolic'], ['left', 'go-previous-symbolic'], ['ok', null], ['right', 'go-next-symbolic'], ['down', 'go-down-symbolic']].forEach(function (k) {
      var b = el('span', 'fx-k ' + k[0]); if (k[1]) b.appendChild(icon(k[1])); else b.textContent = 'OK'; pad.appendChild(b); keys[k[0]] = b;
    });
    rm.appendChild(pad);
    var tp = el('div', 'fx-rm-tp'), surf = el('div', 'fx-tp-s'), strip = el('div', 'fx-tp-strip');
    surf.appendChild(el('span', '', 'Move with one finger, tap to click, hold for more options')); tp.appendChild(surf); tp.appendChild(strip);
    var lc = el('span', 'fx-tp-b', 'Left Click'), rc = el('span', 'fx-tp-b', 'Right Click'), tpb = el('div', 'fx-tp-bs'); tpb.appendChild(lc); tpb.appendChild(rc); tp.appendChild(tpb);
    rm.appendChild(tp);
    var bot = el('div', 'fx-rm-bot'), kb = el('span', 'fx-k back'), kh = el('span', 'fx-k home'); kb.appendChild(icon('go-previous-symbolic')); kh.appendChild(icon('go-home-symbolic')); bot.appendChild(kb); bot.appendChild(kh); rm.appendChild(bot);
    keys.back = kb; keys.home = kh;
    var finger = el('i', 'fx-finger'); rm.appendChild(finger);
    phHost.appendChild(rm); fitStage(phHost, rm, 412);

    var fingerOn = function (node, cls) {
      var r = node.getBoundingClientRect(), b = rm.getBoundingClientRect(), s = b.width / 412;
      finger.style.left = ((r.left - b.left + r.width / 2) / s) + 'px'; finger.style.top = ((r.top - b.top + r.height / 2) / s) + 'px';
      finger.className = 'fx-finger ' + (cls || 'tap'); void finger.offsetWidth; finger.classList.add('go');
    };
    var press = function (k) { var b = keys[k]; b.classList.add('press'); fingerOn(b); setTimeout(function () { b.classList.remove('press'); }, 260); };
    var mode = function (m) { rm.classList.toggle('tp', m === 'tp'); rt.textContent = m === 'tp' ? 'Touchpad' : 'Remote'; swI.style.setProperty('--i', 'url("' + base + (m === 'tp' ? 'input-gaming-symbolic' : 'input-touchpad-symbolic') + '.svg")'); };
    var show = function (name) { st.dataset.l = name; };
    var setView = function (v) { setL.dataset.v = v; };
    var glowOn = function (t) { glow.style.left = (t.offsetLeft + t.offsetWidth / 2) + 'px'; glow.style.top = (t.offsetTop + t.parentNode.offsetTop + 70) + 'px'; };
    var tfocus = function (t) { focus(t); if (t && t.classList.contains('fx-st-tile')) glowOn(t); };
    var at2 = function (x, y) { cursor.style.transform = 'translate(' + x + 'px,' + y + 'px)'; };
    var cap = function (t) { if (onCap) onCap(t); };
    var tl = fxTimeline();
    var reset = function () {
      tl.clear(); mode('rm'); setResume([]); show('home'); setView('main'); st.classList.remove('ptr'); bal.slider.f.style.width = '50%'; bal.slider.k.style.left = '50%';
      ygrid.style.transform = ''; tfocus(tiles['web-netflix']); cap(0);
    };
    var loop = function () {
      reset(); var at = tl.at;
      at(900, function () { press('right'); tfocus(tiles['web-youtube']); });
      at(1600, function () { press('left'); tfocus(tiles['web-netflix']); });
      at(2400, function () { press('ok'); focus(null); show('st'); cap(1); });
      at(3700, function () { press('down'); tfocus(cards[0]); });
      at(4400, function () { press('right'); tfocus(cards[1]); });
      at(5100, function () { press('right'); tfocus(cards[2]); });
      at(5800, function () { press('down'); tfocus(cards[8]); });
      at(6900, function () { press('home'); setResume(['web-netflix']); show('home'); tfocus(resCards['web-netflix']); cap(2); });
      at(8000, function () { press('up'); tfocus(gear); });
      at(8800, function () { press('ok'); show('set'); setView('main'); tfocus(main.tiles[0]); cap(3); });
      at(9600, function () { press('right'); tfocus(main.tiles[1]); });
      at(10200, function () { press('right'); tfocus(main.tiles[2]); });
      at(10800, function () { press('down'); tfocus(main.tiles[8]); });
      at(11400, function () { press('up'); tfocus(main.tiles[2]); });
      at(12100, function () { press('ok'); setView('page'); tfocus(prow[0]); cap(4); });
      at(12900, function () { press('down'); tfocus(prow[1]); });
      at(13500, function () { press('down'); tfocus(prow[2]); });
      at(14100, function () { press('right'); bal.slider.f.style.width = '62%'; bal.slider.k.style.left = '62%'; });
      at(14600, function () { press('right'); bal.slider.f.style.width = '74%'; bal.slider.k.style.left = '74%'; });
      at(15400, function () { press('back'); setView('main'); tfocus(main.tiles[2]); });
      at(16100, function () { press('down'); tfocus(main.tiles[8]); });
      at(16700, function () { press('right'); tfocus(main.tiles[9]); });
      at(17200, function () { press('right'); tfocus(main.tiles[10]); });
      at(17700, function () { press('right'); tfocus(main.tiles[11]); });
      at(18400, function () { press('ok'); setView('more'); tfocus(more.tiles[0]); cap(5); });
      at(19200, function () { press('right'); tfocus(more.tiles[1]); });
      at(19800, function () { press('down'); tfocus(more.tiles[7]); });
      at(20400, function () { press('right'); tfocus(more.tiles[8]); });
      at(21300, function () { press('home'); show('home'); tfocus(resCards['web-netflix']); });
      at(22300, function () { fingerOn(sw); mode('tp'); focus(null); cap(6); });
      at(23100, function () { st.classList.add('ptr'); at2(1300, 820); fingerOn(surf, 'drag'); });
      at(23300, function () { at2(560, 700); });
      at(24300, function () { tfocus(tiles['web-youtube']); });
      at(25000, function () { fingerOn(surf, 'tap'); });
      at(25200, function () { focus(null); show('yt'); st.classList.remove('ptr'); });
      at(26300, function () { fingerOn(strip, 'scroll'); ygrid.style.transform = 'translateY(-300px)'; });
      at(28200, function () { press('home'); setResume(['web-youtube', 'web-netflix']); show('home'); ygrid.style.transform = ''; cap(7); });
      at(29400, function () { st.classList.add('ptr'); at2(700, 520); fingerOn(surf, 'drag'); });
      at(31600, function () { st.classList.remove('ptr'); fingerOn(sw); mode('rm'); tfocus(resCards['web-youtube']); });
    };
    var api = { el: st, remote: rm, running: false };
    var iv = 0;
    api.start = function () { if (api.running) return; api.running = true; if (fxReduce()) { reset(); return; } loop(); iv = setInterval(loop, 33500); };
    api.stop = function () { api.running = false; clearInterval(iv); tl.clear(); };
    reset();
    return api;
  };
  SintyUI.ffTabletDemo = function (host, onCap) {
    var st = el('div', 'sui sui-stage ff-tb fx-tb');
    var top = el('div', 'ff-tb-top'), lg = icon('emblem-singularity'); lg.classList.add('lg');
    var nm = el('b', '', 'Browser'), rt = el('span', 'ff-tb-rt'), dt = el('span', '', '');
    top.appendChild(lg); top.appendChild(nm);
    ['network-wireless-symbolic', 'audio-volume-high-symbolic', 'gap', 'preferences-system-notifications-symbolic'].forEach(function (n) { rt.appendChild(n === 'gap' ? el('span', 'gap') : icon(n)); });
    rt.appendChild(dt); top.appendChild(rt); st.appendChild(top);
    var mk = function (side) { var p = el('div', 'ff-tb-pane ' + side), body = el('div', 'ff-tb-body'); p.appendChild(body); st.appendChild(p); return { el: p, body: body }; };
    var L = mk('l'), R = mk('r');
    var div = el('div', 'ff-tb-div'); div.appendChild(el('i')); st.appendChild(div);
    var dock = el('div', 'ff-tb-dock'), grid = el('span', 'ff-tb-grid'); for (var g = 0; g < 9; g++) grid.appendChild(el('i')); dock.appendChild(grid);
    var ovb = el('span', 'ff-tb-ovb'); ovb.appendChild(el('i')); ovb.appendChild(el('i')); dock.appendChild(ovb);
    ['files', 'photos', 'music', 'tasks', 'write', 'calculator', '|', 'browser', 'notes'].forEach(function (n, i) { if (n === '|') { dock.appendChild(el('span', 'sep')); return; } var im = el('img', i > 6 ? 'run' : ''); im.alt = ''; im.src = base + '../appicons/' + n + '.svg'; dock.appendChild(im); });
    st.appendChild(dock);

    var w = el('div', 'sui-win sui-app bw-win fx-bw'), hd = bwHead(true);
    w.appendChild(hd.el); w.appendChild(bwTabs('Northwind Journal: Notes fr...'));
    var hu = hd.el.querySelector('.bw-url'); hu.querySelector('.u').textContent = 'northwindjournal.com'; hu.replaceChild(icon('web-browser-symbolic'), hu.firstChild);
    var bar = el('div', 'bw-sk'), tools = SK_TOOLS.slice(0, 6).map(function (n) { var t = el('span', 'bw-tool'); t.appendChild(icon(n + '-symbolic')); bar.appendChild(t); return t; });
    var sw = el('i', 'bw-sw'); bar.appendChild(sw); bar.appendChild(el('span', 'gap'));
    var toNote = null;
    ['edit-undo', 'edit-copy', 'sk-note', 'sk-check'].forEach(function (n) { var t = el('span', 'bw-tool'); t.appendChild(icon(n + '-symbolic')); bar.appendChild(t); if (n === 'sk-note') toNote = t; });
    w.appendChild(bar);
    var view = el('div', 'bw-view'), pg = journal(true); view.appendChild(pg); w.appendChild(view);
    var ns = 'http://www.w3.org/2000/svg', svg = document.createElementNS(ns, 'svg'); svg.setAttribute('class', 'bw-ink'); pg.appendChild(svg);
    var pick = el('div', 'fx-pick'); pick.appendChild(el('span', 'fx-pick-i n', 'New Note'));
    var pickTo = el('span', 'fx-pick-i', 'Weekend at Gull Point'); pick.appendChild(pickTo); pick.appendChild(el('span', 'fx-pick-i', 'Launch plan')); pick.appendChild(el('span', 'fx-pick-i', 'Reading list'));
    w.appendChild(pick);
    var toast = el('div', 'fx-toast'); toast.appendChild(el('span', '', 'Sketch added to Weekend at Gull Point')); toast.appendChild(el('b', '', 'Open Notes')); w.appendChild(toast);
    L.body.appendChild(w);

    var fly = el('div', 'fx-fly'); st.appendChild(fly);
    var pen = el('i', 'fx-pen'); st.appendChild(pen);
    host.appendChild(st); fitStage(host, st, 1180);
    var sync = function () { [w, R.el].forEach(function (p) { p.dataset.suiTheme = appThemeOf(); }); }; sync(); document.addEventListener('rc-theme', sync);
    var X0 = 0, Y0 = 36, W = 1180, H = 676, GAP = 4, FR = 0.56;
    var place = function (f) {
      var lw = Math.round(W * f - GAP / 2);
      L.el.style.left = X0 + 'px'; L.el.style.top = Y0 + 'px'; L.el.style.width = lw + 'px'; L.el.style.height = H + 'px';
      R.el.style.left = (lw + GAP) + 'px'; R.el.style.top = Y0 + 'px'; R.el.style.width = (W - lw - GAP) + 'px'; R.el.style.height = H + 'px';
      div.style.left = (lw + GAP / 2) + 'px';
    };
    place(FR);
    var tick = function () { var d = new Date(); dt.textContent = d.toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' }).replace(',', '') + '  ' + hhmm(d); };
    tick(); setInterval(tick, 15000);

    var page = null, shot = null, typed = null, task = null, taskTag = null;
    var buildNotes = function () {
      if (page || !SintyUI.appWin) return;
      SintyUI.appWin(R.body, 'notes', 0, true); sync();
      page = R.body.querySelector('.aw-page');
      if (!page) return;
      page.innerHTML = '';
      page.classList.add('fx-np');
      page.appendChild(el('h1', 'fx-np-h', 'Weekend at Gull Point'));
      page.appendChild(el('div', 'aw-date', 'Sunday,   15 November 2026   10:20'));
      page.appendChild(el('p', 'fx-np-p', 'The lighthouse is lit again after eleven winters. Worth the trip before the season ends.'));
      shot = el('figure', 'fx-np-shot'); var im = el('div', 'fx-np-img'); shot.appendChild(im); shot.appendChild(el('figcaption', '', 'Page Sketch')); page.appendChild(shot);
      typed = el('p', 'fx-np-p fx-np-ty'); page.appendChild(typed);
      task = el('div', 'fx-np-task'); task.appendChild(el('i', 'fx-np-ck')); var tt = el('span', '', 'Book the lighthouse tour'); task.appendChild(tt);
      taskTag = el('span', 'fx-np-tag'); taskTag.appendChild(icon('x-office-calendar-symbolic')); var tagL = el('span', '', 'Add to Tasks'); taskTag.appendChild(tagL); taskTag.tagL = tagL; task.appendChild(taskTag);
      page.appendChild(task);
      var sel = R.body.querySelector('.aw-nr.on b, .aw-nr.on');
      var nr = R.body.querySelector('.aw-nr.on'); if (nr && nr.firstChild && nr.firstChild.nodeType === 3) nr.firstChild.textContent = 'Weekend at Gull Point';
    };
    var marks = null;
    var mkp = function (d, cls) { var p = document.createElementNS(ns, 'path'); p.setAttribute('d', d); p.setAttribute('class', cls); svg.appendChild(p); return p; };
    var buildMarks = function () {
      if (marks) return marks;
      svg.setAttribute('width', pg.offsetWidth); svg.setAttribute('height', pg.offsetHeight);
      var a = findRect(pg, 'lighthouse', pg), g = findRect(pg, 'Gull Point', pg);
      if (!a || !g) return null;
      var y = a.y + a.h * 0.62, x0 = a.x - 2, x1 = a.x + a.w + 6;
      var hl = mkp('M' + x0 + ' ' + (y + 2) + ' C ' + (x0 + (x1 - x0) * 0.3) + ' ' + (y - 2) + ', ' + (x0 + (x1 - x0) * 0.7) + ' ' + (y + 3) + ', ' + x1 + ' ' + (y - 1), 'hl');
      var cx = g.x + g.w / 2, cy = g.y + g.h / 2 + 1, rx = g.w / 2 + 12, ry = g.h / 2 + 7, e = 'M' + (cx - rx * 0.2) + ' ' + (cy - ry);
      for (var t = 1; t <= 40; t++) { var an = -Math.PI / 2 - 0.2 - t / 40 * Math.PI * 2.08; e += ' L' + (cx + Math.cos(an) * rx * (1 + t * 0.002)).toFixed(1) + ' ' + (cy + Math.sin(an) * ry).toFixed(1); }
      var ell = mkp(e, 'ln');
      var ax = g.x + g.w * 0.3, ay = g.y + g.h + 10, bx = ax + 120, by = ay + 70;
      var arr = mkp('M' + bx + ' ' + by + ' L' + ax + ' ' + ay, 'ln'), tip = mkp('M' + (ax + 4) + ' ' + (ay + 14) + ' L' + ax + ' ' + ay + ' L' + (ax + 14) + ' ' + (ay + 4), 'ln');
      marks = [hl, ell, arr, tip];
      marks.forEach(function (p) { var Ln = p.getTotalLength(); p.style.strokeDasharray = Ln; p.dataset.len = Ln; });
      marks.rects = { a: a, g: g, ax: ax, ay: ay, bx: bx, by: by };
      return marks;
    };
    var stroke = function (p, s, d) { p.style.transition = 'none'; p.style.strokeDashoffset = p.dataset.len; void p.getBoundingClientRect(); p.style.transition = 'stroke-dashoffset ' + s + 's cubic-bezier(0.5, 0, 0.4, 1) ' + (d || 0) + 's'; p.style.strokeDashoffset = 0; };
    var clearMarks = function () { if (marks) marks.forEach(function (p) { p.style.transition = 'none'; p.style.strokeDashoffset = p.dataset.len; }); };
    var rel = function (node) { var r = node.getBoundingClientRect(), b = st.getBoundingClientRect(), k = b.width / 1180; return { x: (r.left - b.left) / k, y: (r.top - b.top) / k, w: r.width / k, h: r.height / k }; };
    var penAt = function (x, y, on) { pen.style.transform = 'translate(' + x + 'px,' + y + 'px)'; pen.classList.toggle('on', !!on); };
    var pgPt = function (x, y) { var r = rel(pg), k = pg.offsetWidth ? r.w / pg.offsetWidth : 1; return { x: r.x + x * k, y: r.y + y * k }; };
    var tapOn = function (node) { var r = rel(node); pen.classList.remove('tap'); penAt(r.x + r.w / 2, r.y + r.h / 2, true); void pen.offsetWidth; pen.classList.add('tap'); };
    var typeIn = function (node, text, ms) { var i = 0; node.textContent = ''; var go = function () { node.textContent = text.slice(0, ++i); if (i < text.length) tl.at(ms, go); }; go(); };
    var cap = function (t) { if (onCap) onCap(t); };
    var tl = fxTimeline();
    var reset = function () {
      tl.clear(); buildNotes(); clearMarks(); w.classList.remove('sk-open'); hd.sk.classList.remove('on'); pick.classList.remove('on'); toast.classList.remove('on'); fly.className = 'fx-fly'; pen.className = 'fx-pen';
      tools.forEach(function (t) { t.classList.remove('on'); }); if (toNote) toNote.classList.remove('on');
      nm.textContent = 'Browser'; L.el.classList.add('act'); R.el.classList.remove('act');
      if (shot) { shot.classList.remove('on', 'in'); typed.textContent = ''; task.classList.remove('on', 'linked'); taskTag.tagL.textContent = 'Add to Tasks'; }
      cap(0);
    };
    var loop = function () {
      reset(); var at = tl.at;
      at(900, function () { tapOn(hd.sk); });
      at(1150, function () { w.classList.add('sk-open'); hd.sk.classList.add('on'); tools[1].classList.add('on'); sw.style.background = '#f6d32d'; cap(1); });
      at(1900, function () { var M = buildMarks(); if (!M) return; var r = M.rects, p0 = pgPt(r.a.x, r.a.y + r.a.h * 0.6), p1 = pgPt(r.a.x + r.a.w, r.a.y + r.a.h * 0.6); penAt(p0.x, p0.y, true); at(80, function () { pen.classList.add('slow'); penAt(p1.x, p1.y, true); stroke(M[0], 0.8); }); });
      at(3000, function () { tools[1].classList.remove('on'); tools[5].classList.add('on'); sw.style.background = '#e01b24'; });
      at(3300, function () { var M = buildMarks(); if (!M) return; var g = M.rects.g, p = pgPt(g.x + g.w / 2, g.y + g.h + 6); pen.classList.remove('slow'); penAt(p.x, p.y, true); stroke(M[1], 0.9); });
      at(4500, function () { tools[5].classList.remove('on'); tools[3].classList.add('on'); var M = buildMarks(); if (!M) return; var r = M.rects, p = pgPt(r.bx, r.by); penAt(p.x, p.y, true); stroke(M[2], 0.6, 0.1); stroke(M[3], 0.25, 0.7); var q = pgPt(r.ax, r.ay); at(150, function () { pen.classList.add('slow'); penAt(q.x, q.y, true); }); });
      at(5900, function () { pen.classList.remove('slow'); tapOn(toNote); toNote.classList.add('on'); pick.classList.add('on'); cap(2); });
      at(7000, function () { tapOn(pickTo); pickTo.classList.add('hov'); });
      at(7300, function () {
        pick.classList.remove('on'); pickTo.classList.remove('hov'); toNote.classList.remove('on');
        var a = rel(view), im = shot.firstChild, iw = im.offsetWidth, ih = Math.round(iw * a.h / a.w);
        im.textContent = ''; im.style.height = ih + 'px';
        var c2 = view.cloneNode(true); c2.classList.add('fx-np-cl'); c2.style.width = a.w + 'px'; c2.style.height = a.h + 'px'; c2.style.transform = 'scale(' + (iw / a.w) + ')'; im.appendChild(c2);
        fly.textContent = ''; var c1 = view.cloneNode(true); c1.style.width = a.w + 'px'; c1.style.height = a.h + 'px'; fly.appendChild(c1);
        shot.classList.add('on');
        var r0 = rel(im), b = { x: r0.x, y: r0.y, w: iw, h: ih };
        fly.style.left = a.x + 'px'; fly.style.top = a.y + 'px'; fly.style.width = a.w + 'px'; fly.style.height = a.h + 'px';
        fly.className = 'fx-fly on'; void fly.offsetWidth;
        fly.style.transform = 'translate(' + (b.x - a.x) + 'px,' + (b.y - a.y) + 'px) scale(' + (b.w / a.w) + ',' + (b.h / a.h) + ')';
        fly.classList.add('go');
      });
      at(8150, function () { shot.classList.add('in'); fly.className = 'fx-fly'; fly.style.transform = ''; toast.classList.add('on'); R.el.classList.add('pulse'); cap(3); });
      at(8900, function () { R.el.classList.remove('pulse'); });
      at(10400, function () { toast.classList.remove('on'); tapOn(typed); L.el.classList.remove('act'); R.el.classList.add('act'); nm.textContent = 'Notes'; });
      at(10700, function () { typeIn(typed, 'Ferry at 9:40 from the old pier. Lunch at the harbour, then up to the light.', 32); cap(4); });
      at(14100, function () { task.classList.add('on'); });
      at(15000, function () { tapOn(taskTag); });
      at(15200, function () { task.classList.add('linked'); taskTag.tagL.textContent = 'Task in Tasks'; cap(5); });
      at(17800, function () { pen.className = 'fx-pen'; });
    };
    var api = { el: st, running: false }, iv = 0;
    api.start = function () { if (api.running) return; api.running = true; if (fxReduce()) { reset(); return; } loop(); iv = setInterval(loop, 19000); };
    api.stop = function () { api.running = false; clearInterval(iv); tl.clear(); };
    requestAnimationFrame(reset);
    return api;
  };
  SintyUI.ffPhoneDemo = function (host, onCap) {
    var st = el('div', 'sui sui-stage ff-ph fx-ph'), cells = {};
    var bar = el('div', 'ff-ph-bar'), clk = el('b', '', ''), ic = el('span', 'ff-ph-ic');
    ['preferences-system-notifications-symbolic', 'gap', 'network-wireless-symbolic', 'audio-volume-high-symbolic'].forEach(function (n) { ic.appendChild(n === 'gap' ? el('span', 'gap') : icon(n)); });
    bar.appendChild(clk); bar.appendChild(ic); st.appendChild(bar);
    var grid = el('div', 'ff-ph-grid');
    [['browser', 'Browser'], ['messages', 'Messages'], ['photos', 'Photos'], ['music', 'Music'], ['camera', 'Camera'], ['calendar', 'Calendar'], ['maps', 'Maps'], ['weather', 'Weather'], ['clock', 'Clock'], ['notes', 'Notes'], ['podcasts', 'Podcasts'], ['store', 'Store']].forEach(function (a) {
      var c = el('div', 'ff-ph-app'); c.appendChild(appImg(a[0])); c.appendChild(el('span', '', a[1])); grid.appendChild(c); cells[a[0]] = c;
    });
    st.appendChild(grid);
    var layer = el('div', 'ff-ph-open'); st.appendChild(layer);
    var rec = el('div', 'fx-rec'), recRow = el('div', 'fx-rec-row'), recX = el('span', 'fx-rec-x'); recX.appendChild(icon('window-close-symbolic'));
    rec.appendChild(recX); rec.appendChild(recRow); rec.appendChild(el('span', 'fx-rec-all', 'Close All')); st.appendChild(rec);
    var sh = el('div', 'fx-shade'), shp = el('div', 'fx-shade-p');
    var r1 = el('div', 'fx-sh-top'); ['camera-photo-symbolic', 'edit-symbolic', 'emblem-system-symbolic'].forEach(function (n) { r1.appendChild(icon(n)); }); var pw = el('span', 'fx-sh-pw'); pw.appendChild(icon('system-shutdown-symbolic')); r1.appendChild(pw); shp.appendChild(r1);
    var tg = el('div', 'fx-sh-tg'), tgs = {};
    [['weather-few-clouds-symbolic', 1], ['weather-clear-symbolic', 0], ['airplane-mode-symbolic', 0], ['weather-clear-night-symbolic', 1], ['audio-card-symbolic', 1], ['notifications-disabled-symbolic', 0], ['network-vpn-symbolic', 0], ['sidebar-show-symbolic', 0]].forEach(function (t, i) { var b = el('span', 'fx-sh-t' + (t[1] ? ' on' : '')); b.appendChild(icon(t[0])); tg.appendChild(b); tgs[i] = b; });
    shp.appendChild(tg);
    var sl = el('div', 'fx-sh-sl'), mkS = function (n, v) { var r = el('div', 'fx-sh-r'); r.appendChild(icon(n)); var s = el('i', 'fx-sh-s'), f = el('i'), k = el('i', 'k'); f.style.width = v + '%'; k.style.left = v + '%'; s.appendChild(f); s.appendChild(k); r.appendChild(s); sl.appendChild(r); return { f: f, k: k }; };
    var vol = mkS('audio-volume-high-symbolic', 52);
    var od = el('div', 'fx-sh-r od'); od.appendChild(icon('audio-card-symbolic')); od.appendChild(el('span', '', 'Phone Speaker')); od.appendChild(icon('pan-down-symbolic')); sl.appendChild(od);
    var bri = mkS('weather-clear-symbolic', 70);
    shp.appendChild(sl);
    var nh = el('div', 'fx-sh-nh'); nh.appendChild(el('b', '', 'Notifications')); nh.appendChild(el('span', '', 'Clear All')); shp.appendChild(nh);
    var nt = el('div', 'fx-sh-n'); nt.appendChild(appImg('messages')); var ntx = el('div', ''); ntx.appendChild(el('b', '', 'Luca Ferri')); ntx.appendChild(el('span', '', 'Ferry is at 9:40, see you at the pier')); nt.appendChild(ntx); nt.appendChild(el('small', '', 'now')); shp.appendChild(nt);
    var nt2 = el('div', 'fx-sh-n'); nt2.appendChild(appImg('calendar')); var ntx2 = el('div', ''); ntx2.appendChild(el('b', '', 'Lighthouse tour')); ntx2.appendChild(el('span', '', 'Tomorrow at 11:00, Gull Point')); nt2.appendChild(ntx2); nt2.appendChild(el('small', '', '9 min')); shp.appendChild(nt2);
    sh.appendChild(shp); st.appendChild(sh);
    var tap = el('span', 'ff-ph-tap'); st.appendChild(tap);
    var swipe = el('span', 'fx-swipe'); st.appendChild(swipe);
    var nav = el('div', 'ff-ph-nav'); nav.appendChild(icon('go-previous-symbolic')); nav.appendChild(el('i', 'ff-ph-pill')); var recB = icon('view-app-grid-symbolic'); nav.appendChild(recB); st.appendChild(nav);
    var tick = function () { clk.textContent = hhmm(new Date()); }; tick(); setInterval(tick, 15000);
    host.appendChild(st); fitStage(host, st, 412);
    var wins = {}, tl = fxTimeline();
    var themeW = function () { Object.keys(wins).forEach(function (k) { wins[k].dataset.suiTheme = appThemeOf(); }); recRow.querySelectorAll('.fx-rec-shot').forEach(function (s) { s.dataset.suiTheme = appThemeOf(); }); }; document.addEventListener('rc-theme', themeW);
    var touchAt = function (x, y) { tap.style.left = x + 'px'; tap.style.top = y + 'px'; tap.classList.remove('on'); void tap.offsetWidth; tap.classList.add('on'); };
    var swipeAt = function (x, y, cls) { swipe.style.left = x + 'px'; swipe.style.top = y + 'px'; swipe.className = 'fx-swipe'; void swipe.offsetWidth; swipe.className = 'fx-swipe ' + cls; };
    var winOf = function (id) { if (!wins[id]) { var w = el('div', 'ff-ph-win'); layer.appendChild(w); wins[id] = w; if (SintyUI.appWin) SintyUI.appWin(w, id, 0, true); themeW(); } return wins[id]; };
    var open = function (id) {
      var c = cells[id], gx = c.offsetLeft + grid.offsetLeft + c.offsetWidth / 2, gy = c.offsetTop + grid.offsetTop + 32;
      touchAt(gx, gy); winOf(id);
      Object.keys(wins).forEach(function (k) { wins[k].classList.toggle('on', k === id); });
      layer.style.transformOrigin = gx + 'px ' + (gy - 30) + 'px';
      st.classList.add('app');
    };
    var home = function () { touchAt(206, 892); st.classList.remove('app', 'rec'); };
    var names = { messages: 'Messages', weather: 'Weather', music: 'Music', photos: 'Photos' };
    var recCards = {};
    var showRecents = function (ids) {
      recRow.textContent = ''; recCards = {};
      ids.forEach(function (id) {
        var c = el('div', 'fx-rec-c'), h = el('div', 'fx-rec-h'); h.appendChild(appImg(id)); h.appendChild(el('b', '', names[id])); c.appendChild(h);
        var s = el('div', 'fx-rec-shot'), inner = el('div', 'fx-rec-in ff-ph-win on'); s.appendChild(inner); c.appendChild(s);
        var src = winOf(id).firstChild; if (src) { var cl = src.cloneNode(true); inner.appendChild(cl); }
        recRow.appendChild(c); recCards[id] = c;
      });
      themeW(); touchAt(356, 892); st.classList.remove('app'); st.classList.add('rec');
    };
    var cap = function (t) { if (onCap) onCap(t); };
    var reset = function () {
      tl.clear(); st.classList.remove('app', 'rec', 'shade'); tgs[3].classList.add('on'); tgs[2].classList.remove('on'); bri.f.style.width = '70%'; bri.k.style.left = '70%';
      if (wins.messages) wins.messages.classList.remove('conv'); cap(0);
    };
    var loop = function () {
      reset(); var at = tl.at;
      at(1000, function () { swipeAt(300, 10, 'down'); });
      at(1250, function () { st.classList.add('shade'); cap(1); });
      at(2400, function () { touchAt(255, 150); tgs[2].classList.add('on'); });
      at(3200, function () { touchAt(255, 150); tgs[2].classList.remove('on'); });
      at(3900, function () { swipeAt(250, 381, 'side'); bri.f.style.width = '38%'; bri.k.style.left = '38%'; });
      at(5200, function () { swipeAt(206, 760, 'up'); });
      at(5400, function () { st.classList.remove('shade'); });
      at(6300, function () { if (wins.messages) wins.messages.classList.remove('conv'); open('messages'); cap(2); });
      at(7800, function () { touchAt(160, 175); });
      at(8000, function () { wins.messages.classList.add('conv'); });
      at(10200, home);
      at(11300, function () { open('weather'); cap(3); });
      at(13800, function () { showRecents(['weather', 'messages', 'music']); cap(4); });
      at(15400, function () { swipeAt(recCards.messages ? 206 : 206, 520, 'up'); var c = recCards.messages; if (c) c.classList.add('gone'); });
      at(16300, function () { var c = recCards.messages; if (c) c.remove(); recRow.classList.add('shift'); });
      at(17400, function () { recRow.classList.remove('shift'); touchAt(206, 470); open('music'); st.classList.remove('rec'); cap(5); });
      at(20400, home);
    };
    var api = { el: st, running: false }, iv = 0;
    api.start = function () { if (api.running) return; api.running = true; if (fxReduce()) { reset(); return; } loop(); iv = setInterval(loop, 22000); };
    api.stop = function () { api.running = false; clearInterval(iv); tl.clear(); };
    reset();
    return api;
  };
  var wf = (function () {
    var rgba = function (c, a) { return 'rgba(' + c[0] + ',' + c[1] + ',' + c[2] + ',' + a + ')'; };
    var hex = function (h) { return [parseInt(h.slice(1, 3), 16), parseInt(h.slice(3, 5), 16), parseInt(h.slice(5, 7), 16)]; };
    var mix = function (a, b, t) { return [0, 1, 2].map(function (i) { return Math.round(a[i] + (b[i] - a[i]) * t); }); };
    var rr = function (g, x, y, w, h, r) { g.beginPath(); g.moveTo(x + r, y); g.arcTo(x + w, y, x + w, y + h, r); g.arcTo(x + w, y + h, x, y + h, r); g.arcTo(x, y + h, x, y, r); g.arcTo(x, y, x + w, y, r); g.closePath(); };
    var txt = function (g, t, x, y, px, wt, track, ax, ay) { g.font = wt + ' ' + px + 'px Inter, sans-serif'; if ('letterSpacing' in g) g.letterSpacing = (track || 0) + 'px'; g.textAlign = ax || 'center'; g.textBaseline = ay || 'middle'; g.fillText(t, x + (track || 0) / 2, y); if ('letterSpacing' in g) g.letterSpacing = '0px'; };
    var dauph = function (g, len, tail, w, lc, dc) {
      var sh = -len * 0.12;
      g.beginPath(); g.moveTo(0, tail); g.lineTo(-w / 2, sh); g.lineTo(0, -len); g.closePath(); g.fillStyle = lc; g.fill();
      g.beginPath(); g.moveTo(0, tail); g.lineTo(w / 2, sh); g.lineTo(0, -len); g.closePath(); g.fillStyle = dc; g.fill();
    };
    var DAYS = ['SUN', 'MON', 'TUE', 'WED', 'THU', 'FRI', 'SAT'], MON = ['JAN', 'FEB', 'MAR', 'APR', 'MAY', 'JUN', 'JUL', 'AUG', 'SEP', 'OCT', 'NOV', 'DEC'];
    var LONGD = ['SUNDAY', 'MONDAY', 'TUESDAY', 'WEDNESDAY', 'THURSDAY', 'FRIDAY', 'SATURDAY'];
    var two = function (n) { return String(n).padStart(2, '0'); };
    var meridian = function (g, s, d, o) {
      var ink = [243, 241, 236], dial = hex(o.dial || '#10141c'), acc = o.accent || '#ff6a2b', cx = s / 2, cy = s / 2, r = s / 2;
      if (o.dial === '#efe9dc') ink = [26, 26, 31];
      g.fillStyle = rgba(dial, 1); g.fillRect(0, 0, s, s);
      var vg = g.createRadialGradient(cx, cy, r * 0.35, cx, cy, r * 1.42); vg.addColorStop(0, 'rgba(255,255,255,0)'); vg.addColorStop(1, 'rgba(255,255,255,0.13)'); g.fillStyle = vg; g.fillRect(0, 0, s, s);
      g.strokeStyle = rgba(ink, 0.5); g.lineWidth = s * 0.004;
      for (var i = 0; i < 60; i++) { if (i % 5 === 0) continue; var a = i * Math.PI / 30; g.beginPath(); g.moveTo(cx + Math.sin(a) * r * 0.93, cy - Math.cos(a) * r * 0.93); g.lineTo(cx + Math.sin(a) * r * 0.88, cy - Math.cos(a) * r * 0.88); g.stroke(); }
      for (var h = 0; h < 12; h++) {
        var bw = s * 0.022, offs = h === 0 ? [-bw * 0.75, bw * 0.75] : [0];
        g.save(); g.translate(cx, cy); g.rotate(h * Math.PI / 6);
        offs.forEach(function (of) { var lg = g.createLinearGradient(of - bw / 2, 0, of + bw / 2, 0); lg.addColorStop(0, rgba(ink, 1)); lg.addColorStop(0.5, rgba(ink, 0.82)); lg.addColorStop(1, rgba(ink, 0.6)); g.fillStyle = lg; rr(g, of - bw / 2, -r * 0.87, bw * (h === 0 ? 0.8 : 1), r * 0.17, bw * 0.2); g.fill(); });
        g.restore();
      }
      g.fillStyle = rgba(ink, 0.72); txt(g, 'SINGULARITY', cx, cy - r * 0.42, s * 0.03, 600, s * 0.008);
      g.fillStyle = rgba(ink, 0.42); txt(g, 'AUTOMATIC', cx, cy + r * 0.42, s * 0.022, 500, s * 0.006);
      var ww = s * 0.11, wh = s * 0.075, wx = cx + r * 0.55 - ww / 2, wy = cy - wh / 2;
      g.fillStyle = rgba(ink, 0.35); rr(g, wx - 1.5, wy - 1.5, ww + 3, wh + 3, s * 0.008); g.fill();
      g.fillStyle = 'rgb(247,245,240)'; rr(g, wx, wy, ww, wh, s * 0.006); g.fill();
      g.fillStyle = 'rgb(26,26,31)'; txt(g, String(d.getDate()), cx + r * 0.55, cy, s * 0.045, 600, 0);
      var sec = d.getSeconds(), ha = ((d.getHours() % 12) + d.getMinutes() / 60 + sec / 3600) * Math.PI / 6, ma = (d.getMinutes() + sec / 60) * Math.PI / 30, sa = sec * Math.PI / 30;
      var dark = rgba(mix(ink, dial, 0.38), 1);
      [0, 1].forEach(function (pass) {
        var dx = pass ? 0 : s * 0.006, dy = pass ? 0 : s * 0.014, lc = pass ? rgba(ink, 1) : 'rgba(0,0,0,0.28)', dc = pass ? dark : 'rgba(0,0,0,0.28)';
        g.save(); g.translate(cx + dx, cy + dy); g.rotate(ha); dauph(g, r * 0.54, r * 0.08, s * 0.05, lc, dc); g.restore();
        g.save(); g.translate(cx + dx, cy + dy); g.rotate(ma); dauph(g, r * 0.84, r * 0.09, s * 0.04, lc, dc); g.restore();
      });
      g.fillStyle = rgba(ink, 1); g.beginPath(); g.arc(cx, cy, s * 0.022, 0, Math.PI * 2); g.fill();
      g.save(); g.translate(cx + s * 0.004, cy + s * 0.01); g.rotate(sa); g.fillStyle = 'rgba(0,0,0,0.25)'; g.fillRect(-s * 0.003, -r * 0.9, s * 0.006, r * 1.12); g.restore();
      g.save(); g.translate(cx, cy); g.rotate(sa); g.fillStyle = acc; g.fillRect(-s * 0.003, -r * 0.9, s * 0.006, r * 1.12); g.beginPath(); g.arc(0, r * 0.2, s * 0.018, 0, Math.PI * 2); g.fill(); g.restore();
      g.fillStyle = acc; g.beginPath(); g.arc(cx, cy, s * 0.011, 0, Math.PI * 2); g.fill();
    };
    var photo = new Image(); photo.src = base + '../wall/gate.webp';
    var portrait = function (g, s, d) {
      g.fillStyle = '#000'; g.fillRect(0, 0, s, s);
      if (photo.complete && photo.naturalWidth) { var k = Math.max(s / photo.naturalWidth, s / photo.naturalHeight), w = photo.naturalWidth * k, h = photo.naturalHeight * k; g.drawImage(photo, (s - w) / 2, (s - h) / 2, w, h); }
      var gr = g.createLinearGradient(0, 0, 0, s); gr.addColorStop(0, 'rgba(0,0,0,0.05)'); gr.addColorStop(0.55, 'rgba(0,0,0,0.15)'); gr.addColorStop(1, 'rgba(0,0,0,0.55)'); g.fillStyle = gr; g.fillRect(0, 0, s, s);
      g.fillStyle = 'rgba(255,255,255,0.92)'; txt(g, LONGD[d.getDay()] + ' ' + d.getDate(), s / 2, s * 0.53, s * 0.042, 600, s * 0.008);
      g.fillStyle = '#fff'; txt(g, two(d.getHours()) + ':' + two(d.getMinutes()), s / 2, s * 0.74, s * 0.27, 300, -s * 0.004);
    };
    var stack = function (g, s, d, o) {
      var acc = o.accent || '#ff7a2f', cx = s / 2, cy = s / 2, r = s / 2, left = cx - s * 0.05, px = s * 0.38;
      g.fillStyle = '#000'; g.fillRect(0, 0, s, s);
      g.fillStyle = '#fff'; txt(g, two(d.getHours()), left, cy - s * 0.02, px, 800, -s * 0.012, 'center', 'alphabetic');
      g.fillStyle = acc; txt(g, two(d.getMinutes()), left, cy + s * 0.02 + px * 0.74, px, 800, -s * 0.012, 'center', 'alphabetic');
      g.save(); g.translate(cx + s * 0.33, cy); g.rotate(Math.PI / 2); g.fillStyle = 'rgba(255,255,255,0.85)'; txt(g, DAYS[d.getDay()] + ' ' + d.getDate() + ' ' + MON[d.getMonth()], 0, 0, s * 0.042, 700, s * 0.01); g.restore();
      g.save(); g.translate(cx + s * 0.40, cy); g.rotate(Math.PI / 2); g.fillStyle = acc; txt(g, '82%', 0, 0, s * 0.03, 600, s * 0.008); g.restore();
      var sec = d.getSeconds(); g.lineCap = 'round'; g.lineWidth = s * 0.007;
      for (var i = 0; i < 60; i++) { var a = i * Math.PI / 30; g.strokeStyle = i <= sec ? acc : 'rgba(255,255,255,0.14)'; g.beginPath(); g.moveTo(cx + Math.sin(a) * r * 0.97, cy - Math.cos(a) * r * 0.97); g.lineTo(cx + Math.sin(a) * r * 0.93, cy - Math.cos(a) * r * 0.93); g.stroke(); }
    };
    var PAL = { activity: ['#fa114f', '#92e82a', '#1eeaef'], ocean: ['#2f6bff', '#00b8ff', '#7ff0ff'], sunset: ['#ff4d3a', '#ff9f0a', '#ffd60a'], mono: ['#ffffff', '#b8bcc4', '#70757e'] };
    var ring = function (g, cx, cy, rad, w, f, c) {
      var cc = hex(c); g.lineWidth = w; g.lineCap = 'round';
      g.strokeStyle = rgba(cc, 0.2); g.beginPath(); g.arc(cx, cy, rad, 0, Math.PI * 2); g.stroke();
      var st = -Math.PI / 2, en = st + Math.max(f, 0.002) * Math.PI * 2;
      var lg = g.createLinearGradient(cx - rad, cy - rad, cx + rad, cy + rad); lg.addColorStop(0, rgba(mix(cc, [0, 0, 0], 0.25), 1)); lg.addColorStop(1, rgba(cc, 1));
      g.strokeStyle = lg; g.beginPath(); g.arc(cx, cy, rad, st, en); g.stroke();
      g.fillStyle = c; g.beginPath(); g.arc(cx + rad * Math.cos(en), cy + rad * Math.sin(en), w / 2, 0, Math.PI * 2); g.fill();
    };
    var rings = function (g, s, d, o) {
      var p = PAL[o.palette || 'activity'], cx = s / 2, cy = s / 2, r = s / 2, ms = d.getSeconds() + d.getMilliseconds() / 1000;
      g.fillStyle = '#000'; g.fillRect(0, 0, s, s);
      var hours = ((d.getHours() % 12) + d.getMinutes() / 60) / 12, mins = (d.getMinutes() + ms / 60) / 60, w = s * 0.075, gap = w * 1.18, outer = r * 0.86;
      ring(g, cx, cy, outer, w, hours, p[0]); ring(g, cx, cy, outer - gap, w, mins, p[1]); ring(g, cx, cy, outer - gap * 2, w, ms / 60, p[2]);
      g.fillStyle = '#fff'; txt(g, two(d.getHours()) + ':' + two(d.getMinutes()), cx, cy - s * 0.01, s * 0.1, 700, -s * 0.002);
      g.fillStyle = 'rgba(255,255,255,0.6)'; txt(g, DAYS[d.getDay()] + ' ' + d.getDate(), cx, cy + s * 0.075, s * 0.03, 600, s * 0.006);
    };
    var GRID = ['ITLISASAMPM', 'ACQUARTERDC', 'TWENTYFIVEX', 'HALFSTENFTO', 'PASTERUNINE', 'ONESIXTHREE', 'FOURFIVETWO', 'EIGHTELEVEN', 'SEVENTWELVE', 'TENSEOCLOCK'];
    var HW = { 1: [5, 0, 3], 2: [6, 8, 3], 3: [5, 6, 5], 4: [6, 0, 4], 5: [6, 4, 4], 6: [5, 3, 3], 7: [8, 0, 5], 8: [7, 0, 5], 9: [4, 7, 4], 10: [9, 0, 3], 11: [7, 5, 6], 0: [8, 5, 6] };
    var words = function (g, s, d, o) {
      var c = o.color || '#ffffff', cx = s / 2, cy = s / 2, lit = {}, L = function (r, c0, n) { for (var i = 0; i < n; i++) lit[r + ',' + (c0 + i)] = 1; };
      g.fillStyle = '#050506'; g.fillRect(0, 0, s, s);
      var m = d.getMinutes(), step = Math.floor(m / 5), h = d.getHours() % 12;
      L(0, 0, 2); L(0, 3, 2);
      if (step === 1 || step === 11) L(2, 6, 4); else if (step === 2 || step === 10) L(3, 5, 3); else if (step === 3 || step === 9) { L(1, 0, 1); L(1, 2, 7); } else if (step === 4 || step === 8) L(2, 0, 6); else if (step === 5 || step === 7) { L(2, 0, 6); L(2, 6, 4); } else if (step === 6) L(3, 0, 4);
      if (step === 0) L(9, 5, 6); else if (step <= 6) L(4, 0, 4); else { L(3, 9, 2); h = (h + 1) % 12; }
      var hw = HW[h]; L(hw[0], hw[1], hw[2]);
      var area = s * 0.78, cw = area / 11, ch = area / 10, x0 = cx - area / 2 + cw / 2, y0 = cy - area / 2 + ch / 2;
      for (var r = 0; r < 10; r++) for (var k = 0; k < 11; k++) {
        var on = lit[r + ',' + k]; g.fillStyle = on ? c : 'rgba(255,255,255,0.11)';
        if (on) { g.shadowColor = c; g.shadowBlur = s * 0.02; }
        txt(g, GRID[r][k], x0 + k * cw, y0 + r * ch, s * 0.05, on ? 700 : 500); g.shadowBlur = 0;
      }
      var ex = m % 5, dx = [-1, 1, 1, -1], dy = [-1, -1, 1, 1];
      for (var i = 0; i < 4; i++) { g.fillStyle = i < ex ? c : 'rgba(255,255,255,0.11)'; g.beginPath(); g.arc(cx + dx[i] * (area / 2 + s * 0.045), cy + dy[i] * (area / 2 + s * 0.035), s * 0.009, 0, Math.PI * 2); g.fill(); }
    };
    return { meridian: meridian, portrait: portrait, stack: stack, rings: rings, words: words, PAL: PAL };
  })();
  var wfCanvas = function (host, face, opts) {
    var cv = el('canvas', 'fx-wf'); host.appendChild(cv);
    var o = { face: face, opts: opts || {} };
    o.draw = function () {
      var W = cv.clientWidth || host.clientWidth, dpr = Math.min(window.devicePixelRatio || 1, 2);
      if (!W) return;
      if (cv.width !== Math.round(W * dpr)) { cv.width = cv.height = Math.round(W * dpr); }
      var g = cv.getContext('2d'); g.setTransform(dpr, 0, 0, dpr, 0, 0); wf[o.face](g, W, new Date(), o.opts);
    };
    o.el = cv; return o;
  };
  SintyUI.ffWatchDemo = function (host, onCap) {
    var st = el('div', 'sui sui-stage fx-wt');
    var faceL = el('div', 'fx-wt-l fx-wt-face'), main = wfCanvas(faceL, 'meridian'); st.appendChild(faceL);
    var pickL = el('div', 'fx-wt-l fx-wt-pick'), pTitle = el('b', 'fx-wt-pt', 'Meridian'), pager = el('div', 'fx-wt-pager');
    var FACES = [['meridian', 'Meridian'], ['portrait', 'Portrait'], ['stack', 'Stack'], ['rings', 'Rings'], ['words', 'Words']], cardsC = [];
    FACES.forEach(function (f) { var c = el('div', 'fx-wt-card'); var w = wfCanvas(c, f[0]); pager.appendChild(c); cardsC.push(w); });
    var custB = el('span', 'fx-wt-btn', 'Customize');
    pickL.appendChild(pTitle); pickL.appendChild(pager); pickL.appendChild(custB); st.appendChild(pickL);
    var cuL = el('div', 'fx-wt-l fx-wt-cu'), cuH = el('div', 'fx-wt-cuh'), cuBack = el('span', 'fx-wt-back'); cuBack.appendChild(icon('go-previous-symbolic')); cuH.appendChild(cuBack); cuH.appendChild(el('b', '', 'Rings')); cuL.appendChild(cuH);
    var cuPrev = el('div', 'fx-wt-prev'), prevC = wfCanvas(cuPrev, 'rings'); cuL.appendChild(cuPrev);
    cuL.appendChild(el('span', 'fx-wt-cut', 'Colors'));
    var sws = el('div', 'fx-wt-sws'), swList = {};
    ['activity', 'ocean', 'sunset', 'mono'].forEach(function (k) { var s = el('span', 'fx-wt-sw' + (k === 'activity' ? ' on' : '')); s.style.background = 'conic-gradient(' + wf.PAL[k][0] + ' 0 33%,' + wf.PAL[k][1] + ' 0 66%,' + wf.PAL[k][2] + ' 0)'; sws.appendChild(s); swList[k] = s; });
    cuL.appendChild(sws);
    var tr = el('div', 'fx-wt-tg'); tr.appendChild(el('span', '', 'Seconds Ring')); tr.appendChild(el('i', 'fx-sw on')); cuL.appendChild(tr);
    st.appendChild(cuL);
    var apL = el('div', 'fx-wt-l fx-wt-apps'), apBack = el('span', 'fx-wt-back'); apBack.appendChild(icon('go-previous-symbolic')); apL.appendChild(apBack);
    var apG = el('div', 'fx-wt-ag'), apps = {};
    ['weather', 'messages', 'music', 'calendar', 'clock', 'maps', 'tasks', 'podcasts', 'calculator'].forEach(function (n) { var a = el('span', 'fx-wt-a'); a.appendChild(appImg(n)); apG.appendChild(a); apps[n] = a; });
    apL.appendChild(apG); st.appendChild(apL);
    var appL = el('div', 'fx-wt-l fx-wt-app'), appBody = el('div', 'ff-ph-win on fx-wt-win'); appL.appendChild(appBody); st.appendChild(appL);
    var shL = el('div', 'fx-wt-shade'), shG = el('div', 'fx-wt-tgs'), shT = [];
    [['weather-few-clouds-symbolic', 1], ['weather-clear-symbolic', 0], ['airplane-mode-symbolic', 0], ['weather-clear-night-symbolic', 1], ['audio-card-symbolic', 1], ['notifications-disabled-symbolic', 0], ['network-vpn-symbolic', 0], ['sidebar-show-symbolic', 0]].forEach(function (t) { var b = el('span', 'fx-sh-t' + (t[1] ? ' on' : '')); b.appendChild(icon(t[0])); shG.appendChild(b); shT.push(b); });
    var shTop = el('div', 'fx-wt-shtop'); ['camera-photo-symbolic', 'edit-symbolic', 'emblem-system-symbolic', 'system-shutdown-symbolic'].forEach(function (n) { shTop.appendChild(icon(n)); });
    shL.appendChild(shTop); shL.appendChild(shG); st.appendChild(shL);
    var touch = el('i', 'fx-wt-touch'); st.appendChild(touch);
    host.appendChild(st); fitStage(host, st, 396);
    var appBuilt = false;
    var show = function (n) { st.dataset.v = n; };
    var setFace = function (k, opts) { main.face = k; main.opts = opts || {}; main.draw(); };
    var pickAt = function (i) { pager.style.transform = 'translateX(' + (-i * 262) + 'px)'; pTitle.textContent = FACES[i][1]; [].forEach.call(pager.children, function (c, j) { c.classList.toggle('on', j === i); }); };
    var tapAt = function (x, y, cls) { touch.style.left = x + 'px'; touch.style.top = y + 'px'; touch.className = 'fx-wt-touch'; void touch.offsetWidth; touch.className = 'fx-wt-touch ' + (cls || 'tap'); };
    var drawAll = function () { main.draw(); if (st.dataset.v === 'pick') cardsC.forEach(function (c) { c.draw(); }); if (st.dataset.v === 'cu') prevC.draw(); };
    var raf = 0, frame = function () { drawAll(); raf = requestAnimationFrame(frame); };
    var cap = function (t) { if (onCap) onCap(t); };
    var tl = fxTimeline();
    var reset = function () {
      tl.clear(); show('face'); setFace('meridian'); pickAt(0); prevC.opts = { palette: 'activity' }; Object.keys(swList).forEach(function (k) { swList[k].classList.toggle('on', k === 'activity'); });
      st.classList.remove('shade'); cardsC.forEach(function (c) { c.draw(); }); cap(0);
    };
    var loop = function () {
      reset(); var at = tl.at;
      at(2200, function () { tapAt(198, 198, 'hold'); });
      at(2900, function () { show('pick'); cardsC.forEach(function (c) { c.draw(); }); cap(1); });
      at(3800, function () { tapAt(300, 190, 'swipe'); pickAt(1); });
      at(4700, function () { tapAt(300, 190, 'swipe'); pickAt(2); });
      at(5600, function () { tapAt(300, 190, 'swipe'); pickAt(3); });
      at(6600, function () { tapAt(198, 348); });
      at(6800, function () { show('cu'); prevC.draw(); cap(2); });
      at(7900, function () { var r = swList.ocean; tapAt(r.offsetLeft + 20, r.offsetTop + 20); Object.keys(swList).forEach(function (k) { swList[k].classList.toggle('on', k === 'ocean'); }); prevC.opts = { palette: 'ocean' }; });
      at(8900, function () { tapAt(52, 46); });
      at(9100, function () { show('face'); setFace('rings', { palette: 'ocean' }); });
      at(11200, function () { tapAt(198, 198); });
      at(11400, function () { show('apps'); cap(3); });
      at(12600, function () { var a = apps.weather; tapAt(a.offsetLeft + apG.offsetLeft + 40, a.offsetTop + apG.offsetTop + 40); });
      at(12800, function () { if (!appBuilt && SintyUI.appWin) { appBuilt = true; SintyUI.appWin(appBody, 'weather', 0, true); appBody.dataset.suiTheme = 'dark'; } show('app'); });
      at(15400, function () { show('face'); });
      at(16400, function () { tapAt(198, 20, 'pull'); });
      at(16700, function () { st.classList.add('shade'); cap(4); });
      at(17800, function () { tapAt(118, 160); shT[3].classList.toggle('on'); });
      at(19000, function () { st.classList.remove('shade'); });
      at(19800, function () { tapAt(198, 198, 'hold'); });
      at(20400, function () { show('pick'); pickAt(3); });
      at(21200, function () { tapAt(300, 190, 'swipe'); pickAt(4); });
      at(22100, function () { tapAt(198, 190); });
      at(22300, function () { show('face'); setFace('words'); cap(5); });
    };
    var api = { el: st, running: false }, iv = 0;
    api.start = function () { if (api.running) return; api.running = true; frame(); if (fxReduce()) { reset(); return; } loop(); iv = setInterval(loop, 25500); };
    api.stop = function () { api.running = false; clearInterval(iv); tl.clear(); cancelAnimationFrame(raf); };
    reset();
    return api;
  };
  var fxFrame = function (cls, w, h) {
    var f = el('div', 'fx-dev ' + cls), sc = el('div', 'fx-dev-sc');
    f.style.width = w + 'px'; f.style.height = h + 'px'; f.appendChild(sc);
    return { el: f, sc: sc };
  };
  var fxLoop = function (ms, fn) {
    var tl = fxTimeline(), run = function () { tl.clear(); fn(tl.at); };
    if (fxReduce()) { fn(function () {}); return tl; }
    run(); setInterval(run, ms); return tl;
  };
  var tvApp = function (host, o) {
    var st = el('div', 'sui sui-stage tva');
    var head = el('div', 'tva-head'), id = el('div', 'tva-id'), tabs = el('div', 'tva-tabs'), tabEls = [];
    id.appendChild(appImg(o.icon)); id.appendChild(el('b', '', o.name)); head.appendChild(id);
    o.tabs.forEach(function (t, i) { var x = el('span', 'tva-tab' + (i === 0 ? ' on' : ''), t); tabs.appendChild(x); tabEls.push(x); });
    head.appendChild(tabs); st.appendChild(head);
    var body = el('div', 'tva-body'); st.appendChild(body);
    host.appendChild(st); fitStage(host, st, 1920);
    return { el: st, body: body, tabs: tabEls };
  };
  var tvRows = function (body, rows) {
    var list = el('div', 'tva-list'), out = [];
    rows.forEach(function (r) { var row = el('div', 'tva-row'), im = el('span', 'tva-art'); im.style.background = r[2]; im.appendChild(icon('folder-music-symbolic')); row.appendChild(im); var t = el('div', ''); t.appendChild(el('b', '', r[0])); t.appendChild(el('span', '', r[1])); row.appendChild(t); row.appendChild(el('i', 'tva-dur', r[3])); list.appendChild(row); out.push(row); });
    body.appendChild(list); return out;
  };
  var fxRemote = function () {
    var r = el('div', 'fx-tvr'), pad = el('div', 'fx-tvr-pad'), keys = {};
    ['up', 'right', 'down', 'left'].forEach(function (k) { var b = el('i', 'fx-tvr-d ' + k); pad.appendChild(b); keys[k] = b; });
    var ok = el('span', 'fx-tvr-ok'); pad.appendChild(ok); keys.ok = ok; r.appendChild(pad);
    var row = el('div', 'fx-tvr-row');
    [['back', 'go-previous-symbolic'], ['home', 'go-home-symbolic'], ['menu', 'open-menu-symbolic']].forEach(function (k) { var b = el('span', 'fx-tvr-b'); b.appendChild(icon(k[1])); row.appendChild(b); keys[k[0]] = b; });
    r.appendChild(row);
    var press = function (k) { var b = keys[k]; if (!b) return; b.classList.remove('hit'); void b.offsetWidth; b.classList.add('hit'); };
    return { el: r, press: press };
  };
  var FX_CARDS = {
    chooser: function (host) {
      var st = el('div', 'sui sui-stage fx-cd fx-cd-ch');
      st.style.backgroundImage = 'url(' + fxWall('nebula') + ')';
      var tv = fxFrame('tv', 664, 374); tv.el.style.left = '40px'; tv.el.style.top = '470px'; st.appendChild(tv.el);
      var tvSt = el('div', 'fx-cd-tvs'); tv.sc.appendChild(tvSt);
      var card = el('div', 'fx-ch'), head = el('div', 'fx-ch-h'), tx = el('div', 'fx-ch-tx');
      tx.appendChild(el('b', '', 'LG TV Connected'));
      tx.appendChild(el('span', '', 'Choose how this screen behaves. You can change it later in Displays.'));
      var x = el('span', 'fx-ch-x'); x.appendChild(icon('window-close-symbolic'));
      head.appendChild(tx); head.appendChild(x); card.appendChild(head);
      var tiles = el('div', 'fx-ch-tiles'), tv4 = null;
      [['computer', 'Desktop', ''], ['tablet', 'Tablet', ''], ['phone', 'Phone', ''], ['video-television', 'TV', 'Suggested']].forEach(function (k, i) {
        var t = el('div', 'fx-ch-t' + (i === 0 ? ' on' : '')); t.appendChild(fxIc(k[0])); t.appendChild(el('b', '', k[1])); t.appendChild(el('small', '', k[2])); tiles.appendChild(t); if (i === 3) tv4 = t;
      });
      card.appendChild(tiles);
      var cd = el('i', 'fx-ch-cd'), cdf = el('i'); cd.appendChild(cdf); card.appendChild(cd);
      st.appendChild(card);
      var tap = el('span', 'ff-ph-tap'); st.appendChild(tap);
      host.appendChild(st); fitStage(host, st, 744);
      SintyUI.tvScene(tvSt);
      fxLoop(8000, function (at) {
        st.classList.remove('done'); tiles.firstChild.classList.add('on'); tv4.classList.remove('on'); cdf.style.transition = 'none'; cdf.style.width = '100%';
        at(60, function () { cdf.style.transition = 'width 2.8s linear'; cdf.style.width = '62%'; });
        at(2700, function () { tap.style.left = (tv4.offsetLeft + card.offsetLeft + tv4.offsetWidth / 2) + 'px'; tap.style.top = (tv4.offsetTop + card.offsetTop + 60) + 'px'; tap.classList.remove('on'); void tap.offsetWidth; tap.classList.add('on'); });
        at(2900, function () { tiles.firstChild.classList.remove('on'); tv4.classList.add('on'); });
        at(3400, function () { st.classList.add('done'); });
      });
      return { el: st };
    },
    screens: function (host) {
      var st = el('div', 'sui sui-stage fx-cd fx-cd-sc');
      var lap = fxFrame('lap', 560, 350); lap.el.style.left = '92px'; lap.el.style.top = '70px'; st.appendChild(lap.el);
      var base0 = el('i', 'fx-lap-base'); base0.style.left = '62px'; base0.style.top = '432px'; st.appendChild(base0);
      var tv = fxFrame('tv', 664, 374); tv.el.style.left = '40px'; tv.el.style.top = '510px'; st.appendChild(tv.el);
      var lw = el('div', 'fx-cd-host'); lap.sc.appendChild(lw);
      var tw = el('div', 'fx-cd-host'); tw.style.height = '100%'; tv.sc.appendChild(tw);
      var l1 = el('span', 'fx-cd-lab', 'Built-in Display · Desktop'); l1.style.top = '24px'; st.appendChild(l1);
      var l2 = el('span', 'fx-cd-lab', 'LG TV · TV'); l2.style.top = '470px'; st.appendChild(l2);
      host.appendChild(st); fitStage(host, st, 744);
      var d = SintyUI.desk(lw, { gutter: 0, width: 1440, height: 900, menu: ['Write', 'File', 'Edit', 'View', 'Insert', 'Format', 'Help'], dock: ['files', 'browser', 'notes', 'write', 'calendar', 'music', 'store'] });
      var tvs = SintyUI.tvScene(tw);
      fxLoop(6000, function (at) { at(1500, function () { tvs.step(); }); at(3000, function () { tvs.step(); }); at(4500, function () { tvs.step(); }); });
      return { el: st, desk: d };
    },
    split: function (host) {
      var st = el('div', 'sui sui-stage fx-cd fx-cd-sp');
      var tb = fxFrame('tab', 700, 487); tb.el.style.left = '22px'; tb.el.style.top = '220px'; st.appendChild(tb.el);
      var w = el('div', 'fx-cd-host'); w.style.height = '100%'; tb.sc.appendChild(w);
      host.appendChild(st); fitStage(host, st, 744);
      SintyUI.tabletScene(w);
      return { el: st };
    },
    phedit: function (host) {
      var st = el('div', 'sui sui-stage fx-cd fx-cd-pe');
      var ph = fxFrame('ph', 372, 826); ph.el.style.left = '186px'; ph.el.style.top = '52px'; st.appendChild(ph.el);
      var s = el('div', 'sui sui-stage ff-ph fx-pe'), cells = [];
      s.appendChild(fxBar());
      var pg = el('div', 'fx-pe-pg'), grid = el('div', 'ff-ph-grid');
      var wd = el('div', 'fx-pe-wd'), wdi = el('b', '', ''), wdd = el('span', '', '');
      wd.appendChild(wdi); wd.appendChild(wdd); pg.appendChild(wd);
      [['browser', 'Browser'], ['messages', 'Messages'], ['photos', 'Photos'], ['music', 'Music'], ['camera', 'Camera'], ['calendar', 'Calendar'], ['maps', 'Maps'], ['weather', 'Weather']].forEach(function (a) {
        var c = el('div', 'ff-ph-app'); c.appendChild(appImg(a[0])); c.appendChild(el('span', '', a[1])); grid.appendChild(c); cells.push(c);
      });
      pg.appendChild(grid); s.appendChild(pg);
      var dots = el('div', 'fx-pe-dots'); dots.appendChild(el('i', 'on')); dots.appendChild(el('i')); s.appendChild(dots);
      var menu = el('div', 'fx-pe-menu'), mi = el('span', ''); mi.appendChild(icon('document-edit-symbolic')); mi.appendChild(el('b', '', 'Edit Home Screen')); menu.appendChild(mi); s.appendChild(menu);
      var bar = el('div', 'fx-pe-bar');
      [['preferences-desktop-wallpaper-symbolic', 'Wallpaper'], ['view-grid-symbolic', 'Widgets'], ['object-select-symbolic', 'Done']].forEach(function (b) { var p = el('span', 'fx-pe-pill'); p.appendChild(icon(b[0])); p.appendChild(el('b', '', b[1])); bar.appendChild(p); });
      s.appendChild(bar);
      var tap = el('span', 'ff-ph-tap'); s.appendChild(tap);
      var nav = el('div', 'ff-ph-nav'); nav.appendChild(icon('go-previous-symbolic')); nav.appendChild(el('i', 'ff-ph-pill')); nav.appendChild(icon('view-app-grid-symbolic')); s.appendChild(nav);
      ph.sc.appendChild(s);
      host.appendChild(st); fitStage(host, st, 744);
      s.style.transform = 'scale(' + (356 / 412) + ')'; s.style.transformOrigin = '0 0';
      var tick = function () { var d = new Date(); wdi.textContent = hhmm(d); wdd.textContent = d.toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' }); }; tick(); setInterval(tick, 15000);
      var touch = function (x, y, cls) { tap.style.left = x + 'px'; tap.style.top = y + 'px'; tap.className = 'ff-ph-tap'; void tap.offsetWidth; tap.className = 'ff-ph-tap on' + (cls ? ' ' + cls : ''); };
      fxLoop(9000, function (at) {
        s.classList.remove('menu', 'edit', 'wide');
        at(1200, function () { touch(300, 640, 'hold'); });
        at(1900, function () { menu.style.left = '170px'; menu.style.top = '600px'; s.classList.add('menu'); });
        at(2900, function () { touch(250, 624); });
        at(3100, function () { s.classList.remove('menu'); s.classList.add('edit'); });
        at(4600, function () { touch(206, 838); });
        at(4800, function () { s.classList.add('wide'); });
        at(6600, function () { touch(330, 838); });
        at(6800, function () { s.classList.remove('edit'); });
      });
      return { el: st };
    },
    faces: function (host) {
      var st = el('div', 'sui sui-stage fx-cd fx-cd-wf');
      var row = el('div', 'fx-wfr'), list = [['meridian', {}], ['portrait', {}], ['stack', {}], ['rings', { palette: 'sunset' }], ['words', {}]], names = ['Meridian', 'Portrait', 'Stack', 'Rings', 'Words'], cv = [];
      list.forEach(function (f) { var c = el('div', 'fx-wfc'), w = wfCanvas(c, f[0], f[1]); row.appendChild(c); cv.push({ el: c, w: w }); });
      st.appendChild(row);
      var nm = el('b', 'fx-wfn', ''); st.appendChild(nm);
      host.appendChild(st); fitStage(host, st, 744);
      var k = 0, show = function () {
        cv.forEach(function (c, i) { var d = i - k; if (d > 2) d -= 5; if (d < -2) d += 5; c.el.style.transform = 'translateX(' + (d * 250) + 'px) scale(' + (d === 0 ? 1 : 0.62) + ')'; c.el.style.opacity = Math.abs(d) > 1 ? 0 : d === 0 ? 1 : 0.5; c.el.style.zIndex = 3 - Math.abs(d); c.w.draw(); });
        nm.textContent = names[k];
      };
      show();
      if (!fxReduce()) setInterval(function () { k = (k + 1) % 5; show(); }, 2200);
      setInterval(function () { cv.forEach(function (c) { c.w.draw(); }); }, 1000);
      return { el: st };
    },
    move: function (host) {
      var st = el('div', 'sui sui-stage fx-cd fx-cd-mv');
      st.style.backgroundImage = 'url(' + fxWall('nebula') + ')';
      var lap = fxFrame('lap', 560, 350); lap.el.style.left = '92px'; lap.el.style.top = '70px'; st.appendChild(lap.el);
      var base0 = el('i', 'fx-lap-base'); base0.style.left = '62px'; base0.style.top = '432px'; st.appendChild(base0);
      var tv = fxFrame('tv', 664, 374); tv.el.style.left = '40px'; tv.el.style.top = '510px'; st.appendChild(tv.el);
      var l1 = el('span', 'fx-cd-lab', 'Built-in Display · Desktop'); l1.style.top = '24px'; st.appendChild(l1);
      var l2 = el('span', 'fx-cd-lab', 'LG TV · TV'); l2.style.top = '470px'; st.appendChild(l2);
      var deskL = el('div', 'fx-cd-host fx-mv-desk'); deskL.style.backgroundImage = 'url(' + fxWall('nebula') + ')'; lap.sc.appendChild(deskL);
      var win = el('div', 'fx-mv-win'), tb = el('div', 'fx-mv-tb');
      tb.appendChild(appImg('music')); tb.appendChild(el('b', '', 'Music')); var bb = el('span', 'fx-mv-bub'); ['', '', ''].forEach(function () { bb.appendChild(el('i')); }); tb.appendChild(bb); win.appendChild(tb);
      var wb = el('div', 'fx-mv-wb'), side = el('div', 'fx-mv-side');
      ['Songs', 'Albums', 'Artists', 'Playlists'].forEach(function (n, i) { side.appendChild(el('span', i === 0 ? 'on' : '', n)); });
      var wl = el('div', 'fx-mv-list');
      [['Night Drive', 'Aurora Lane'], ['Paper Moons', 'The Lantern Club'], ['Coastline', 'Mira Hale'], ['Slow Orbit', 'Kepler Youth'], ['Glasshouse', 'Oda & the Pines']].forEach(function (r) { var x = el('div', ''); x.appendChild(el('b', '', r[0])); x.appendChild(el('span', '', r[1])); wl.appendChild(x); });
      wb.appendChild(side); wb.appendChild(wl); win.appendChild(wb); st.appendChild(win);
      var tvHome = el('div', 'fx-cd-host'); tvHome.style.height = '100%'; tv.sc.appendChild(tvHome);
      var tvAppL = el('div', 'fx-cd-host fx-mv-tva'); tvAppL.style.height = '100%'; tv.sc.appendChild(tvAppL);
      host.appendChild(st); fitStage(host, st, 744);
      SintyUI.tvScene(tvHome);
      var ta = tvApp(tvAppL, { icon: 'music', name: 'Music', tabs: ['Songs', 'Albums', 'Artists', 'Playlists'] });
      var rows = tvRows(ta.body, [['Night Drive', 'Aurora Lane', 'linear-gradient(135deg,#7b5cff,#2f1d6b)', '3:42'], ['Paper Moons', 'The Lantern Club', 'linear-gradient(135deg,#ff8a5c,#7a2a1d)', '4:05'], ['Coastline', 'Mira Hale', 'linear-gradient(135deg,#34c3d8,#0f4b5c)', '3:18'], ['Slow Orbit', 'Kepler Youth', 'linear-gradient(135deg,#f5c542,#6b4b0f)', '5:01']]);
      fxLoop(9500, function (at) {
        st.classList.remove('fly', 'on'); rows.forEach(function (r, i) { r.classList.toggle('f', i === 0); });
        at(1600, function () { st.classList.add('fly'); });
        at(2500, function () { st.classList.add('on'); });
        at(4200, function () { rows[0].classList.remove('f'); rows[1].classList.add('f'); });
        at(5200, function () { rows[1].classList.remove('f'); rows[2].classList.add('f'); });
        at(7600, function () { st.classList.remove('on'); });
        at(8000, function () { st.classList.remove('fly'); });
      });
      return { el: st };
    },
    remote: function (host) {
      var st = el('div', 'sui sui-stage fx-cd fx-cd-rm');
      var tv = fxFrame('tv', 664, 374); tv.el.style.left = '40px'; tv.el.style.top = '120px'; st.appendChild(tv.el);
      var w = el('div', 'fx-cd-host'); w.style.height = '100%'; tv.sc.appendChild(w);
      var rm = fxRemote(); rm.el.style.left = '302px'; rm.el.style.top = '560px'; st.appendChild(rm.el);
      host.appendChild(st); fitStage(host, st, 744);
      var ta = tvApp(w, { icon: 'weather', name: 'Weather', tabs: ['Places', 'Forecast', 'Maps'] });
      var dlg = el('div', 'tva-dlg'); dlg.appendChild(el('b', 'tva-dlg-t', 'Add Place'));
      var field = el('div', 'tva-field'); field.appendChild(icon('system-search-symbolic')); var ft = el('span', 'tva-ft', ''); field.appendChild(ft); field.appendChild(el('i', 'tva-caret')); dlg.appendChild(field);
      var res = el('div', 'tva-res');
      [['Rome', 'Lazio, Italy'], ['Rome', 'Georgia, United States'], ['Romeo', 'Michigan, United States']].forEach(function (r, i) { var x = el('div', i === 0 ? 'f' : ''); x.appendChild(el('b', '', r[0])); x.appendChild(el('span', '', r[1])); res.appendChild(x); });
      dlg.appendChild(res); ta.body.appendChild(dlg);
      var kb = el('div', 'tva-kb'), keyAt = {}, rowsK = ['1234567890', 'qwertyuiop', 'asdfghjkl@', 'zxcvbnm.-_'];
      rowsK.forEach(function (r, y) { var line = el('div', 'tva-kl'); r.split('').forEach(function (c, x) { var k = el('span', 'tva-k', c); line.appendChild(k); keyAt[x + ',' + y] = k; }); kb.appendChild(line); });
      var last = el('div', 'tva-kl'); [['Shift', 'w'], ['Space', 'sp'], ['', 'w del'], ['Done', 'w ok']].forEach(function (b, x) { var k = el('span', 'tva-k ' + b[1], b[0]); if (b[0] === '') k.appendChild(icon('edit-clear-symbolic')); last.appendChild(k); keyAt[x + ',4'] = k; }); kb.appendChild(last);
      ta.body.appendChild(kb);
      var pos = [0, 1], cur = null, focus = function () { if (cur) cur.classList.remove('f'); cur = keyAt[pos[0] + ',' + pos[1]]; if (cur) cur.classList.add('f'); };
      var step = function (dir) { rm.press(dir); if (dir === 'right') pos[0]++; if (dir === 'left') pos[0]--; if (dir === 'down') { pos[1]++; if (pos[1] === 4) pos[0] = Math.min(3, Math.round(pos[0] / 3)); } if (dir === 'up') pos[1]--; focus(); };
      var ok = function (ch) { rm.press('ok'); if (cur) { cur.classList.remove('hit'); void cur.offsetWidth; cur.classList.add('hit'); } if (ch) ft.textContent += ch; };
      fxLoop(14000, function (at) {
        st.classList.remove('kb', 'done'); ft.textContent = ''; pos = [0, 1]; if (cur) cur.classList.remove('f'); cur = null;
        at(900, function () { rm.press('ok'); st.classList.add('kb'); focus(); });
        var t = 1700, seq = [['right', 'right', 'right', 'ok:r'], ['right', 'right', 'right', 'right', 'right', 'ok:o'], ['down', 'down', 'left', 'left', 'ok:m'], ['up', 'up', 'left', 'left', 'left', 'left', 'left', 'ok:e'], ['down', 'down', 'down', 'right', 'right', 'ok']];
        seq.forEach(function (g) { g.forEach(function (a) { at(t, function () { if (a.indexOf('ok') === 0) { var c = a.split(':')[1]; ok(c); if (!c) st.classList.add('done'); } else step(a); }); t += a.indexOf('ok') === 0 ? 520 : 300; }); });
        at(t + 200, function () { st.classList.remove('kb'); });
      });
      return { el: st };
    },
    webapps: function (host) {
      var st = el('div', 'sui sui-stage fx-cd fx-cd-wa');
      var tv = fxFrame('tv', 664, 374); tv.el.style.left = '40px'; tv.el.style.top = '120px'; st.appendChild(tv.el);
      var w = el('div', 'fx-cd-host'); w.style.height = '100%'; tv.sc.appendChild(w);
      var home = el('div', 'fx-cd-host fx-wa-home'); home.style.height = '100%'; tv.sc.appendChild(home);
      var rm = fxRemote(); rm.el.style.left = '302px'; rm.el.style.top = '560px'; st.appendChild(rm.el);
      host.appendChild(st); fitStage(host, st, 744);
      var ta = tvApp(w, { icon: 'store', name: 'Store', tabs: ['Featured', 'Popular', 'Web', 'Games', 'Education', 'More'] });
      ta.body.appendChild(el('b', 'tva-sec', 'For Your TV'));
      var row = el('div', 'tva-wrow'), cards = [];
      [['web-netflix', 'Netflix'], ['web-youtube', 'YouTube'], ['web-spotify', 'Spotify']].forEach(function (a, i) {
        var c = tvTile(a[0], a[1], 'ff-tv-tile tva-wt' + (i === 0 ? ' on' : '')); var pill = el('i', 'tva-get', 'Get'); c.appendChild(pill); c.appendChild(el('small', '', 'Web app')); row.appendChild(c); cards.push({ el: c, pill: pill });
      });
      ta.body.appendChild(row);
      ta.body.appendChild(el('b', 'tva-sec', 'Editor’s Picks'));
      var picks = el('div', 'tva-picks'); ['podcasts', 'radio', 'videos', 'photos', 'maps', 'news'].forEach(function (n) { var p = el('span', ''); p.appendChild(appImg(n)); picks.appendChild(p); }); ta.body.appendChild(picks);
      var hs = SintyUI.tvScene(home);
      fxLoop(10000, function (at) {
        st.classList.remove('home'); cards.forEach(function (c, i) { c.el.classList.toggle('on', i === 0); c.pill.textContent = 'Get'; c.pill.classList.remove('busy', 'open'); });
        at(1400, function () { rm.press('right'); cards[0].el.classList.remove('on'); cards[1].el.classList.add('on'); });
        at(2600, function () { rm.press('ok'); cards[1].pill.classList.add('busy'); cards[1].pill.textContent = ''; });
        at(4300, function () { cards[1].pill.classList.remove('busy'); cards[1].pill.classList.add('open'); cards[1].pill.textContent = 'Open'; });
        at(5800, function () { rm.press('home'); st.classList.add('home'); });
        at(6900, function () { rm.press('right'); hs.step(); });
      });
      return { el: st };
    },
    tabhome: function (host) {
      var st = el('div', 'sui sui-stage fx-cd fx-cd-th');
      var tb = fxFrame('tab', 700, 487); tb.el.style.left = '22px'; tb.el.style.top = '220px'; st.appendChild(tb.el);
      var app = el('div', 'fx-cd-host'); app.style.height = '100%'; tb.sc.appendChild(app);
      var homeL = el('div', 'fx-th-home'); homeL.style.backgroundImage = 'url(' + fxWall('aurora') + ')';
      var grid = el('div', 'fx-th-grid');
      ['files', 'browser', 'notes', 'write', 'calendar', 'photos', 'music', 'maps', 'weather', 'messages', 'tasks', 'store', 'camera', 'clock', 'contacts', 'reader', 'podcasts', 'videos', 'spreadsheet', 'slides', 'calculator'].forEach(function (n) { var c = el('span', ''); c.appendChild(appImg(n)); grid.appendChild(c); });
      homeL.appendChild(grid);
      var dock = el('div', 'fx-th-dock'); ['files', 'browser', 'notes', 'music', 'store'].forEach(function (n) { dock.appendChild(appImg(n)); }); homeL.appendChild(dock);
      tb.sc.appendChild(homeL);
      var bar = el('div', 'fx-th-bar'), clk = el('b', '', ''); bar.appendChild(clk); var ind = el('span', ''); ['network-wireless-symbolic', 'audio-volume-high-symbolic', 'battery-level-100-charged-symbolic'].forEach(function (n) { ind.appendChild(icon(n)); }); bar.appendChild(ind); tb.sc.appendChild(bar);
      var qs = el('div', 'fx-th-qs'), qg = el('div', 'fx-th-qg');
      [['network-wireless-symbolic', 'Wi-Fi', 1], ['audio-card-symbolic', 'Bluetooth', 1], ['weather-clear-night-symbolic', 'Night Light', 0], ['notifications-disabled-symbolic', 'Do Not Disturb', 0]].forEach(function (q) { var x = el('span', q[2] ? 'on' : ''); x.appendChild(icon(q[0])); x.appendChild(el('b', '', q[1])); qg.appendChild(x); });
      qs.appendChild(qg);
      [['weather-clear-symbolic', 72], ['audio-volume-high-symbolic', 48]].forEach(function (sl) { var r = el('div', 'fx-th-sl'), f = el('i', ''); f.style.width = sl[1] + '%'; r.appendChild(f); qs.appendChild(r); });
      tb.sc.appendChild(qs);
      var handle = el('i', 'fx-th-handle'); tb.sc.appendChild(handle);
      var tap = el('span', 'ff-ph-tap'); tb.sc.appendChild(tap);
      host.appendChild(st); fitStage(host, st, 744);
      SintyUI.tabletScene(app);
      var tick = function () { clk.textContent = hhmm(new Date()); }; tick(); setInterval(tick, 15000);
      var touch = function (x, y, cls) { tap.style.left = x + 'px'; tap.style.top = y + 'px'; tap.className = 'ff-ph-tap'; void tap.offsetWidth; tap.className = 'ff-ph-tap on' + (cls ? ' ' + cls : ''); };
      fxLoop(10000, function (at) {
        st.classList.remove('home', 'qs');
        at(1500, function () { touch(336, 446, 'up'); });
        at(1750, function () { st.classList.add('home'); });
        at(4300, function () { touch(560, 14, 'down'); });
        at(4550, function () { st.classList.add('qs'); });
        at(6900, function () { touch(336, 300); st.classList.remove('qs'); });
        at(8300, function () { touch(110, 120); st.classList.remove('home'); });
      });
      return { el: st };
    },
    preview: function (host) {
      var st = el('div', 'sui sui-stage fx-cd fx-cd-pv');
      st.style.backgroundImage = 'url(' + fxWall('aurora') + ')';
      var set = el('div', 'fx-pv-set'); set.appendChild(el('b', 'fx-pv-gt', 'Form Factor'));
      var grp = el('div', 'fx-pv-grp'), rows = {};
      [['Tablet', '1180 × 820'], ['Phone', '412 × 915'], ['TV', '1600 × 900']].forEach(function (r) {
        var row = el('div', 'fx-pv-row'), t = el('div', ''); t.appendChild(el('b', '', r[0] + ' Preview')); t.appendChild(el('span', '', 'Open a nested session at ' + r[1])); row.appendChild(t); var b = el('span', 'fx-pv-btn', 'Open'); row.appendChild(b); grp.appendChild(row); rows[r[0]] = b;
      });
      set.appendChild(grp); st.appendChild(set);
      var win = el('div', 'fx-pv-win'), tb = el('div', 'fx-pv-tb'); tb.appendChild(el('b', '', 'Phone Preview')); var cx = el('span', 'fx-pv-x'); cx.appendChild(icon('window-close-symbolic')); tb.appendChild(cx); win.appendChild(tb);
      var body = el('div', 'fx-pv-body'), inner = el('div', 'fx-cd-host'); body.appendChild(inner); win.appendChild(body); st.appendChild(win);
      var cur = fxImg(base + '../cursors/sing-default.png', 'fx-cur fx-pv-cur'); st.appendChild(cur);
      host.appendChild(st); fitStage(host, st, 744);
      SintyUI.phoneScene(inner);
      fxLoop(9000, function (at) {
        st.classList.remove('open'); cur.style.transform = 'translate(560px, 760px)'; rows.Phone.classList.remove('press');
        at(800, function () { var b = rows.Phone; cur.style.transform = 'translate(' + (b.offsetLeft + set.offsetLeft + grp.offsetLeft + 30) + 'px,' + (b.offsetTop + set.offsetTop + grp.offsetTop + 18) + 'px)'; });
        at(1800, function () { rows.Phone.classList.add('press'); });
        at(2050, function () { rows.Phone.classList.remove('press'); st.classList.add('open'); cur.style.transform = 'translate(600px, 880px)'; });
      });
      return { el: st };
    }
  };
  SintyUI.ffCard = function (host, id) { return FX_CARDS[id] ? FX_CARDS[id](host) : null; };
  var ioMk = function (host, wall) {
    var st = el('div', 'sui sui-stage io-st');
    st.style.backgroundImage = 'url(' + fxWall(wall || 'nebula') + ')';
    var A = el('div', 'io-w a'), B = el('div', 'io-w b');
    st.appendChild(A); st.appendChild(B);
    var cur = fxImg(base + '../cursors/sing-default.png', 'fx-cur io-cur'); st.appendChild(cur);
    var chip = el('div', 'io-chip'); st.appendChild(chip);
    host.appendChild(st); fitStage(host, st, 744);
    var o = { st: st, A: A, B: B, chip: chip };
    o.win = function (box, id) { var h = el('div', 'io-h'); box.appendChild(h); if (SintyUI.appWin) SintyUI.appWin(h, id, 0); return h; };
    o.point = function (x, y) { cur.style.transform = 'translate(' + x + 'px,' + y + 'px)'; };
    o.menu = function (x, y, items, hot) {
      var m = el('div', 'io-menu'); m.style.left = x + 'px'; m.style.top = y + 'px';
      var hit = null;
      items.forEach(function (it, i) { var r = el('div', 'io-mi'); r.appendChild(icon(it[0])); r.appendChild(el('span', '', it[1])); m.appendChild(r); if (i === hot) hit = r; });
      st.appendChild(m); m.hit = hit; return m;
    };
    o.fly = function (from, to, ms) {
      chip.style.transition = 'none'; chip.style.transform = 'translate(' + from[0] + 'px,' + from[1] + 'px) scale(0.6)'; chip.style.opacity = '0';
      void chip.offsetWidth;
      chip.style.transition = 'transform ' + (ms || 900) + 'ms cubic-bezier(0.45, 0, 0.2, 1), opacity 0.25s ease';
      chip.style.opacity = '1'; chip.style.transform = 'translate(' + to[0] + 'px,' + to[1] + 'px) scale(1)';
    };
    o.hide = function () { chip.style.transition = 'opacity 0.3s ease'; chip.style.opacity = '0'; };
    o.chip = function (ic, text, app) { chip.textContent = ''; if (app) chip.appendChild(appImg(app)); else if (ic) chip.appendChild(icon(ic)); chip.appendChild(el('span', '', text)); };
    return o;
  };
  var ioRow = function (ic, title, sub) { var r = el('div', 'io-row'); r.appendChild(icon(ic)); var t = el('div', ''); t.appendChild(el('b', '', title)); if (sub) t.appendChild(el('span', '', sub)); r.appendChild(t); return r; };
  var IO_CARDS = {
    tasks: function (host) {
      var o = ioMk(host, 'aurora'); o.win(o.A, 'notes'); o.win(o.B, 'tasks');
      var m = o.menu(300, 170, [['emblem-default-symbolic', 'Add to Tasks'], ['edit-copy-symbolic', 'Copy'], ['accessories-dictionary-symbolic', 'Translate']], 0);
      var land = ioRow('emblem-default-symbolic', 'Book the lighthouse tour', 'Today · from Weekend at Gull Point'); land.classList.add('io-land'); land.style.left = '250px'; land.style.top = '590px'; o.st.appendChild(land);
      o.chip(null, 'Book the lighthouse tour', 'tasks');
      fxLoop(8000, function (at) {
        m.classList.remove('on'); land.classList.remove('on'); o.hide(); o.point(560, 380);
        at(700, function () { o.point(290, 160); });
        at(1500, function () { m.classList.add('on'); });
        at(2100, function () { o.point(330, 186); m.hit.classList.add('hot'); });
        at(2700, function () { m.classList.remove('on'); m.hit.classList.remove('hot'); o.fly([280, 180], [270, 580], 1000); });
        at(3800, function () { o.hide(); land.classList.add('on'); o.point(520, 640); });
      });
    },
    sheet: function (host) {
      var o = ioMk(host, 'waves'); o.win(o.A, 'notes');
      var sh = el('div', 'io-h'); o.B.appendChild(sh); if (SintyUI.office) SintyUI.office(sh, 'spreadsheet');
      var data = [['Trip', 'People', 'Cost'], ['Ferry', '2', '18.00'], ['Lunch', '2', '42.50'], ['Lighthouse', '2', '24.00']];
      var mkT = function (cls) { var t = el('div', cls); data.forEach(function (r, i) { r.forEach(function (c) { t.appendChild(el('span', i === 0 ? 'h' : '', c)); }); }); return t; };
      var nt = mkT('io-tab'); nt.style.left = '250px'; nt.style.top = '200px'; o.st.appendChild(nt);
      var m = o.menu(420, 230, [['edit-copy-symbolic', 'Copy as Spreadsheet Data'], ['x-office-spreadsheet-symbolic', 'Open in Spreadsheet']], 1);
      var land = mkT('io-tab io-cells'); land.style.left = '120px'; land.style.top = '600px'; o.st.appendChild(land);
      o.chip('x-office-spreadsheet-symbolic', 'Trip costs.csv');
      fxLoop(8000, function (at) {
        m.classList.remove('on'); land.classList.remove('on'); o.hide(); o.point(600, 380);
        at(700, function () { o.point(410, 222); });
        at(1500, function () { m.classList.add('on'); });
        at(2100, function () { o.point(470, 282); m.hit.classList.add('hot'); });
        at(2700, function () { m.classList.remove('on'); m.hit.classList.remove('hot'); o.fly([300, 230], [160, 600], 1000); });
        at(3800, function () { o.hide(); land.classList.add('on'); o.point(560, 700); });
      });
    },
    weather: function (host) {
      var o = ioMk(host, 'epic'); o.win(o.A, 'weather'); o.win(o.B, 'calendar');
      var pop = el('div', 'io-pop'); pop.appendChild(el('b', '', 'Lighthouse tour')); pop.appendChild(el('span', 'io-pop-d', 'Saturday, 11:00 to 12:30'));
      var wl = ioRow('weather-few-clouds-symbolic', 'Checking the weather…'), tl = ioRow('find-location-symbolic', 'Checking travel time…');
      pop.appendChild(wl); pop.appendChild(tl); o.st.appendChild(pop);
      o.chip('weather-overcast-symbolic', 'Overcast, 16°');
      fxLoop(8500, function (at) {
        pop.classList.remove('on'); wl.querySelector('b').textContent = 'Checking the weather…'; tl.querySelector('b').textContent = 'Checking travel time…'; o.hide(); o.point(640, 300);
        at(700, function () { o.point(420, 640); });
        at(1400, function () { pop.classList.add('on'); });
        at(2300, function () { o.fly([170, 140], [300, 712], 1000); });
        at(3400, function () { o.hide(); wl.querySelector('b').textContent = 'Overcast, 16°'; });
        at(4200, function () { tl.querySelector('b').textContent = '12 min by car'; });
      });
    },
    livetext: function (host) {
      var o = ioMk(host, 'passage');
      var ph = el('div', 'io-photo'); ph.style.backgroundImage = 'url(' + fxWall('gate') + ')';
      var poster = el('div', 'io-poster'); poster.appendChild(el('small', '', 'Gull Point')); poster.appendChild(el('b', '', 'Harbour Festival')); var dl = el('span', 'io-sel', 'Saturday 21 November, 18:00'); poster.appendChild(dl); poster.appendChild(el('span', '', 'Music on the old pier'));
      ph.appendChild(poster); o.A.appendChild(ph);
      o.win(o.B, 'calendar');
      var m = o.menu(380, 260, [['x-office-calendar-symbolic', 'Create Event'], ['emblem-default-symbolic', 'Add to Tasks'], ['document-edit-symbolic', 'Add to a Note…'], ['edit-copy-symbolic', 'Copy Date']], 0);
      var land = el('div', 'io-ev', 'Harbour Festival · 18:00'); land.style.left = '330px'; land.style.top = '760px'; o.st.appendChild(land);
      o.chip('x-office-calendar-symbolic', 'Harbour Festival');
      fxLoop(8000, function (at) {
        m.classList.remove('on'); land.classList.remove('on'); dl.classList.remove('on'); o.hide(); o.point(620, 380);
        at(600, function () { o.point(250, 236); });
        at(1200, function () { dl.classList.add('on'); o.point(470, 238); });
        at(1900, function () { m.classList.add('on'); });
        at(2500, function () { o.point(450, 290); m.hit.classList.add('hot'); });
        at(3100, function () { m.classList.remove('on'); m.hit.classList.remove('hot'); o.fly([300, 230], [330, 752], 1000); });
        at(4200, function () { o.hide(); land.classList.add('on'); o.point(600, 820); });
      });
    },
    voice: function (host) {
      var o = ioMk(host, 'topology'); o.win(o.A, 'voice'); o.win(o.B, 'notes');
      var m = o.menu(380, 150, [['document-edit-symbolic', 'Send to Notes…'], ['singularity-share-symbolic', 'Share'], ['edit-delete-symbolic', 'Delete']], 0);
      var land = el('div', 'io-aud'); land.appendChild(icon('media-playback-start-symbolic')); var wv = el('i', 'io-wave'); for (var k = 0; k < 26; k++) { var b = el('i'); b.style.height = (6 + Math.round(Math.abs(Math.sin(k * 1.7)) * 22)) + 'px'; wv.appendChild(b); } land.appendChild(wv); land.appendChild(el('span', '', '0:42'));
      land.style.left = '330px'; land.style.top = '640px'; o.st.appendChild(land);
      o.chip('audio-input-microphone-symbolic', 'Harbour interview · 0:42');
      fxLoop(8000, function (at) {
        m.classList.remove('on'); land.classList.remove('on'); o.hide(); o.point(620, 380);
        at(700, function () { o.point(370, 140); });
        at(1500, function () { m.classList.add('on'); });
        at(2100, function () { o.point(420, 176); m.hit.classList.add('hot'); });
        at(2700, function () { m.classList.remove('on'); m.hit.classList.remove('hot'); o.fly([300, 160], [330, 640], 1000); });
        at(3800, function () { o.hide(); land.classList.add('on'); o.point(600, 720); });
      });
    },
    contacts: function (host) {
      var o = ioMk(host, 'void'); o.win(o.A, 'contacts'); o.win(o.B, 'messages');
      var pan = el('div', 'io-pop io-mail'); pan.appendChild(el('b', '', 'Recent Mail'));
      pan.appendChild(ioRow('lt-inbox-symbolic', 'Ferry times for Saturday', 'Luca Ferri · Yesterday'));
      pan.appendChild(ioRow('lt-inbox-symbolic', 'Photos from the pier', 'Luca Ferri · Monday'));
      var msg = el('span', 'io-pill', 'Message'); pan.appendChild(msg); o.st.appendChild(pan);
      var comp = el('div', 'io-comp'); var ct = el('span', '', ''); comp.appendChild(ct); comp.appendChild(icon('mail-send-symbolic')); o.st.appendChild(comp);
      o.chip(null, 'Luca Ferri', 'contacts');
      var typer = 0;
      fxLoop(8500, function (at) {
        clearInterval(typer); pan.classList.remove('on'); comp.classList.remove('on'); msg.classList.remove('hot'); ct.textContent = ''; o.hide(); o.point(640, 420);
        at(600, function () { pan.classList.add('on'); });
        at(1600, function () { o.point(470, 344); });
        at(2300, function () { msg.classList.add('hot'); });
        at(2600, function () { msg.classList.remove('hot'); o.fly([420, 330], [300, 800], 1000); });
        at(3700, function () { o.hide(); comp.classList.add('on'); var t = 'See you at the pier at 9:40!', k = 0; typer = setInterval(function () { ct.textContent = t.slice(0, ++k); if (k >= t.length) clearInterval(typer); }, 55); });
      });
    }
  };
  SintyUI.ioCard = function (host, id) { return IO_CARDS[id] ? IO_CARDS[id](host) : null; };
  SintyUI.leafsScene = function (host) {
    var w = el('div', 'sui-win sui-app term lf-win');
    var P = function (u) { return '<span class="g">tester</span>@<span class="b">USH</span>:~$ ' + u; };
    var head = function (id) { return '<span class="b"><b>ush</b></span>  <span class="d">session ' + id + '</span>\n<span class="d">---------------------------------------------</span>\n  Use <b>pkg install &lt;name&gt;</b> to install software.\n  Use <b>pkg help</b> for the list of pkg commands.\n'; };
    var mk = function (cls, html) { var p = el('div', 'lf-leaf ' + cls), pre = el('pre'); pre.innerHTML = html; p.appendChild(pre); w.appendChild(p); return pre; };
    mk('l', head('a5c4ab499f32c45d') + '\n' + P('ls Documents') + "\n'Budget 2026.csv'   Northwind.sqlite\n Contracts         'Order Fulfilment.drawio'\n Invoices          'Q3 Report.docx'\n Maxwell.tex       'Roadmap 2027.pptx'\n" + P('<i class="cur"></i>'));
    mk('rt', head('b900e8372084df27') + P('rg --files Documents | head -4') + '\nDocuments/Order Fulfilment.drawio\nDocuments/Maxwell.tex\nDocuments/Northwind.sqlite\nDocuments/Budget 2026.csv\n' + P('<i class="cur"></i>'));
    var cnt = mk('rb', '');
    var rb = cnt.parentNode, play = el('span', 'lf-play'); play.appendChild(icon('media-playback-start-symbolic')); rb.appendChild(play);
    var sync = function () { w.dataset.suiTheme = appThemeOf(); };
    sync(); document.addEventListener('rc-theme', sync);
    var n = 172, tick = 0;
    var draw = function (cursor) { var s = ''; for (var i = Math.max(1, n - (cursor ? 18 : 19)); i <= n; i++) s += i + '\n'; cnt.innerHTML = s + (cursor ? '<i class="cur"></i>' : ''); };
    draw(false);
    var api = stage(host, w, { app: true, fit: false });
    var st = api.el; st.style.position = 'absolute'; st.style.left = st.style.top = '0'; st.style.transformOrigin = '0 0';
    var fit = function () { zfit(st, host.clientWidth / 1298); };
    if (window.ResizeObserver) new ResizeObserver(fit).observe(host); FITS.push(fit); fit();
    api.state = function (s) {
      clearInterval(tick);
      rb.classList.toggle('paused', s === 'paused');
      if (s === 'paused') { draw(true); return; }
      draw(false);
      tick = setInterval(function () { n++; draw(false); }, 180);
    };
    api.stop = function () { clearInterval(tick); };
    return api;
  };
  var LF_BANNER = function (id) { return '<a>ush</a>  <i>session ' + id + '</i>\n<i>----------------------------</i>\n  Use <b>pkg install &lt;name&gt;</b> to install software.\n  Use <b>pkg help</b> for the list of pkg commands.\n\n'; };
  var LF_SCHEMES = [
    ['Auto (Accent Color)', null], ['One Dark', ['#282c34', '#abb2bf', '#98c379', '#61afef', '#e06c75', '#e5c07b']], ['Dracula', ['#282a36', '#f8f8f2', '#50fa7b', '#bd93f9', '#ff79c6', '#f1fa8c']], ['Nord', ['#2e3440', '#d8dee9', '#a3be8c', '#88c0d0', '#bf616a', '#ebcb8b']],
    ['Solarized Dark', ['#002b36', '#93a1a1', '#859900', '#268bd2', '#dc322f', '#b58900']], ['Solarized Light', ['#fdf6e3', '#586e75', '#859900', '#268bd2', '#dc322f', '#b58900']], ['Monokai Pro', ['#2d2a2e', '#fcfcfa', '#a9dc76', '#78dce8', '#ff6188', '#ffd866']], ['Gruvbox Dark', ['#282828', '#ebdbb2', '#b8bb26', '#83a598', '#fb4934', '#fabd2f']],
  ];
  var lfTools = function (names) { var t = el('div', 'lfc-tools'), parts = {}; names.forEach(function (n) { var b = el('span', 'lfc-tool'); b.appendChild(icon(n + '-symbolic')); t.appendChild(b); parts[n] = b; }); return { el: t, parts: parts }; };
  var lfDesk = function (host, layers, script, extra) {
    var api = SintyUI.desk(host, Object.assign({ gutter: 0, bar: false, width: 440, height: 550, rest: 2200, cursor: true, layers: layers, script: script }, extra || {}));
    var b0 = function () { var L = api.leaf && api.leaf('a'); if (!L) return; var o = L.querySelector('.sui-leaf-o'), b = el('div', 'sui-leaf-b'); b.innerHTML = layers[0].banner; o.insertBefore(b, o.firstChild); };
    b0(); var rz = api.reset; api.reset = function () { rz(); b0(); };
    return api;
  };
  var lfWin = function (o) { return Object.assign({ win: true, name: 'leafs', cls: 'term', body: 'leafs', banner: LF_BANNER(o.session || 'd620b9631ffe35f9'), left: 16, top: 18, width: 408, height: 516 }, o); };
  SintyUI.lfCard = function (host, id) {
    var api, tools, T = ['list-drag-handle', 'view-dual', 'list-add', 'network-server', 'lf-bloom', 'media-playback-pause', 'open-menu', 'window-close'];
    var addTools = function (a) { tools = lfTools(T); a.win = a.desk.querySelector('.sui-win.term'); a.win.appendChild(tools.el); Object.keys(tools.parts).forEach(function (k) { a.parts['tool:' + k] = { hit: tools.parts[k] }; }); };
    if (id === 'lf-colors') {
      api = lfDesk(host, [lfWin({})], [
        { at: 400, fn: function (a) { a.type('a', 'ls -F', ["<a>Contracts/</a>  <a>Invoices/</a>  Maxwell.tex", "'Budget 2026.csv'  <g>build.sh*</g>"]); } },
        { at: 1500, point: 'sch:2' }, { at: 1900, press: 'sch:2' }, { at: 1950, fn: function (a) { a.scheme(2); } },
        { at: 3200, point: 'sch:3' }, { at: 3600, press: 'sch:3' }, { at: 3650, fn: function (a) { a.scheme(3); } },
        { at: 4900, point: 'sch:5' }, { at: 5300, press: 'sch:5' }, { at: 5350, fn: function (a) { a.scheme(5); } },
        { at: 6600, point: 'sch:0' }, { at: 7000, press: 'sch:0' }, { at: 7050, fn: function (a) { a.scheme(0); } },
        { at: 8600, fn: function () {} },
      ]);
      var p = el('div', 'sui-panel lfc-set'), head = el('div', 'sui-head'); head.appendChild(icon('go-previous-symbolic')); head.appendChild(el('h4', '', 'Leafs')); p.appendChild(head);
      var wl = el('div', 'lfc-app'); wl.appendChild(img('../appicons/leafs.svg')); var wt = el('div'); wt.appendChild(el('b', '', 'A minimal multi-pane terminal')); wt.appendChild(el('small', '', 'singularity-leafs')); wl.appendChild(wt); p.appendChild(wl);
      var g = el('div', 'sui-group'); var gh = el('div', 'sui-ghead'); gh.appendChild(el('strong', '', 'App Settings')); g.appendChild(gh);
      [['Font Size', '11'], ['Scrollback Lines', '10000']].forEach(function (r) { var rw = el('div', 'sui-row'); var tx = el('div', 'sui-rtext'); tx.appendChild(el('b', '', r[0])); rw.appendChild(tx); var sp = el('span', 'lfc-spin'); sp.appendChild(el('span', '', r[1])); sp.appendChild(icon('list-remove-symbolic')); sp.appendChild(icon('list-add-symbolic')); rw.appendChild(sp); g.appendChild(rw); });
      var sh = el('div', 'sui-ghead'); sh.appendChild(el('strong', '', 'Color Scheme')); g.appendChild(sh);
      var grid = el('div', 'lfc-grid'), sw = [];
      LF_SCHEMES.slice(0, 6).forEach(function (s, i) {
        var c = el('div', 'lfc-sw' + (i === 0 ? ' on' : '')), pv = el('div', 'lfc-pv');
        if (s[1]) { pv.style.background = s[1][0]; pv.style.setProperty('--a', s[1][4]); pv.style.setProperty('--b', s[1][5]); pv.style.setProperty('--c', s[1][3]); pv.style.setProperty('--d', s[1][2]); }
        for (var k = 0; k < 3; k++) { var ln = el('i'); ln.appendChild(el('u')); ln.appendChild(el('u')); ln.appendChild(el('u')); pv.appendChild(ln); }
        c.appendChild(pv); c.appendChild(el('span', '', s[0])); grid.appendChild(c); sw.push(c); api.parts['sch:' + i] = { hit: pv };
      });
      g.appendChild(grid); p.appendChild(g); api.desk.appendChild(p);
      var win = api.desk.querySelector('.sui-win.term');
      api.scheme = function (i) {
        sw.forEach(function (c, j) { c.classList.toggle('on', j === i); });
        var s = LF_SCHEMES[i][1];
        ['--t-bg', '--t-fg', '--t-green', '--t-blue'].forEach(function (v, k) { if (s) win.style.setProperty(v, s[k]); else win.style.removeProperty(v); });
      };
      var r0 = api.reset; api.reset = function () { r0(); api.scheme(0); };
      return api;
    }
    if (id === 'lf-leaves') {
      api = lfDesk(host, [lfWin({ session: '8f0e2a91c47b3d55' })], [
        { at: 500, fn: function (a) { a.type('a', 'rg --files Documents | head -4', ['Documents/Order Fulfilment.drawio', 'Documents/Maxwell.tex', 'Documents/Northwind.sqlite', 'Documents/Budget 2026.csv']); } },
        { at: 3300, fn: function (a) { a.keys(true); } }, { at: 3900, fn: function (a) { a.keys(false); a.split('a', 'b', 'h'); } },
        { at: 4900, fn: function (a) { a.type('b', 'ls -la Documents', ['total 108', 'drwxr-xr-x  1 tester  3452 Nov 13 .', '-rw-r--r--  1 tester   323 Nov 13 Budget 2026.csv', 'drwxr-xr-x  2 tester  3452 Nov 13 Contracts', '-rw-r--r--  1 tester 12288 Nov 13 Northwind.sqlite']); } },
        { at: 8000, fn: function (a) { a.keys(true, 'Ctrl+Shift+O'); } }, { at: 8600, fn: function (a) { a.keys(false); a.split('b', 'c', 'v'); } },
        { at: 9600, fn: function (a) { a.type('c', 'uname -sr', ['Linux 7.2.11']); } },
        { at: 11600, fn: function () {} },
      ]);
      var kc = el('div', 'lfc-keys'); api.desk.appendChild(kc);
      api.keys = function (on, label) { kc.textContent = ''; (label || 'Ctrl+Shift+E').split('+').forEach(function (k) { kc.appendChild(el('kbd', '', k)); }); kc.classList.toggle('on', !!on); };
      return api;
    }
    if (id === 'lf-pause') {
      var n = 0, tk = 0, line = null, outp = null;
      api = lfDesk(host, [lfWin({ session: '2b7d90e1a6c4f318' })], [
        { at: 400, fn: function (a) { a.type('a', 'seq 9999 | while read n; do echo $n; sleep 0.25; done', []); } },
        { at: 5000, fn: function (a) { a.count(true); } },
        { at: 6400, point: 'tool:media-playback-pause' }, { at: 6900, press: 'tool:media-playback-pause' }, { at: 6950, fn: function (a) { a.count(false); a.paused(true); } },
        { at: 8600, point: 'play' }, { at: 9600, press: 'play' }, { at: 9650, fn: function (a) { a.paused(false); a.count(true); } },
        { at: 12000, fn: function (a) { a.count(false); } },
      ]);
      addTools(api);
      var leaf = function () { return api.leaf('a'); };
      var play = el('span', 'lf-play'); play.appendChild(icon('media-playback-start-symbolic'));
      api.parts.play = { hit: play };
      api.count = function (on) {
        clearInterval(tk); if (!on) return;
        var P = leaf().querySelector('.sui-leaf-o'), cu = api.pane('a').cur; if (cu && cu.className === 'sui-leaf-t' && !cu.textContent && cu.parentNode !== P) cu.parentNode.remove();
        tk = setInterval(function () { n++; var d = el('div', '', String(n)); P.appendChild(d); while (P.children.length > 30) P.removeChild(P.firstChild); }, 250);
      };
      api.paused = function (on) { var L = leaf(); if (!play.parentNode) L.appendChild(play); L.classList.toggle('lfc-paused', !!on); tools.parts['media-playback-pause'].classList.toggle('on', !!on); };
      var r1 = api.reset; api.reset = function () { clearInterval(tk); n = 0; r1(); };
      return api;
    }
    if (id === 'lf-bloom') {
      api = lfDesk(host, [lfWin({ session: '5c1e7f20b98a4d63' })], [
        { at: 400, fn: function (a) { a.type('a', 'rg --files Documents | head -5', ['Documents/Order Fulfilment.drawio', 'Documents/Maxwell.tex', 'Documents/Northwind.sqlite', 'Documents/Budget 2026.csv', 'Documents/Q3 Report.docx']); } },
        { at: 3000, point: 'tool:lf-bloom' }, { at: 3400, press: 'tool:lf-bloom' }, { at: 3450, fn: function (a) { a.menu(true); } },
        { at: 4500, point: 'bl:1' }, { at: 4900, press: 'bl:1' }, { at: 4950, fn: function (a) { a.menu(false); a.bloom(true); } },
        { at: 6200, fn: function (a) { a.btype('df -h /var', ['Filesystem  Size  Used Avail Use%', 'overlay      64G  3.1G   61G   5%']); } },
        { at: 9200, point: 'bl:x' }, { at: 9600, press: 'bl:x' }, { at: 9650, fn: function (a) { a.bloom(false); } },
        { at: 11000, fn: function () {} },
      ]);
      addTools(api);
      var menu = el('div', 'lfc-pop lfc-bmenu'); menu.appendChild(el('b', '', 'Blooms'));
      ['Memory', 'Disk space', 'Network'].forEach(function (t, i) { var r = el('div', 'lfc-pr'); r.appendChild(icon('lf-bloom-symbolic')); r.appendChild(el('span', '', t)); menu.appendChild(r); api.parts['bl:' + i] = { hit: r }; });
      var bl = el('div', 'sui-win term lfc-bloom'), bh = el('div', 'lfc-bh'); bh.appendChild(el('b', '', 'Disk space')); var bx = el('span', 'lfc-bx'); bx.appendChild(icon('window-close-symbolic')); bh.appendChild(bx); bl.appendChild(bh);
      var bo = el('div', 'sui-leaf-o'); bl.appendChild(bo); api.parts['bl:x'] = { hit: bx };
      api.win.appendChild(menu); api.win.appendChild(bl);
      var sync = function () { bl.dataset.suiTheme = appThemeOf(); }; sync(); document.addEventListener('rc-theme', sync);
      api.menu = function (on) { menu.classList.toggle('open', !!on); };
      api.bloom = function (on) { bl.classList.toggle('open', !!on); if (on) bo.innerHTML = '<g>tester</g>@<a>USH</a>:~$ <span class="sui-leaf-t"></span>'; };
      api.btype = function (cmd, out) { var t = bo.querySelector('.sui-leaf-t'), k = 0; (function step() { t.textContent = cmd.slice(0, ++k); if (k < cmd.length) setTimeout(step, 70); else setTimeout(function () { t.className = ''; out.forEach(function (l) { bo.appendChild(el('div', '', l)); }); var d = el('div'); d.innerHTML = '<g>tester</g>@<a>USH</a>:~$ <span class="sui-leaf-t"></span>'; bo.appendChild(d); }, 250); })(); };
      var r2 = api.reset; api.reset = function () { r2(); api.menu(false); api.bloom(false); };
      return api;
    }
    if (id === 'lf-ssh') {
      api = lfDesk(host, [lfWin({ session: '03af713654026a72' })], [
        { at: 400, fn: function (a) { a.type('a', 'ls Documents', ["'Budget 2026.csv'   Northwind.sqlite", ' Contracts  \'Q3 Report.docx\'']); } },
        { at: 2400, point: 'tool:network-server' }, { at: 2800, press: 'tool:network-server' }, { at: 2850, fn: function (a) { a.menu(true); } },
        { at: 4000, point: 'ssh:1' }, { at: 4500, press: 'ssh:1' }, { at: 4550, fn: function (a) { a.menu(false); a.split('a', 'b', 'h'); a.ssh('b'); } },
        { at: 11500, fn: function () {} },
      ]);
      addTools(api);
      var sm = el('div', 'lfc-pop lfc-ssh'), shh = el('div', 'lfc-ph'); shh.appendChild(el('b', '', 'SSH Sessions')); shh.appendChild(icon('list-add-symbolic')); sm.appendChild(shh);
      [['Build server', 'luca@build.northwind.example:22'], ['Web staging', 'deploy@staging.northwind.example:2222'], ['Home NAS', 'luca@192.168.1.20:22']].forEach(function (s, i) { var r = el('div', 'lfc-pr'); r.appendChild(icon('network-server-symbolic')); var tx = el('div', ''); tx.appendChild(el('span', '', s[0])); tx.appendChild(el('small', '', s[1])); r.appendChild(tx); r.appendChild(icon('edit-symbolic')); r.appendChild(icon('user-trash-symbolic')); sm.appendChild(r); api.parts['ssh:' + i] = { hit: r }; });
      api.win.appendChild(sm);
      api.menu = function (on) { sm.classList.toggle('open', !!on); };
      api.ssh = function (pid) { setTimeout(function () { api.type(pid, 'ssh -p 2222 deploy@staging.northwind.example', ['Welcome to staging (Debian 13)', 'Last login: Fri Nov 13 18:42 from 10.0.4.7'], 40); }, 700); setTimeout(function () { api.pane(pid).path = '~'; var c = api.leaf(pid).querySelector('.sui-leaf-o'); c.lastChild.innerHTML = '<g>deploy</g>@<a>staging</a>:~$ <span class="sui-leaf-t"></span>'; api.pane(pid).cur = c.lastChild.querySelector('.sui-leaf-t'); }, 4300); };
      var r3 = api.reset; api.reset = function () { r3(); api.menu(false); };
      return api;
    }
    if (id === 'lf-tabs') {
      api = lfDesk(host, [lfWin({ session: '1c785e5502250f8' })], [
        { at: 400, fn: function (a) { a.type('a', 'ls Documents', ["'Budget 2026.csv'   Invoices   Northwind.sqlite", " Contracts   'Q3 Report.docx'"]); } },
        { at: 2300, fn: function (a) { a.keys(true); } }, { at: 2700, fn: function (a) { a.newTab(); } }, { at: 3300, fn: function (a) { a.keys(false); } },
        { at: 3700, fn: function (a) { a.type('a', 'cd Projects; ls', ['README.md  atlas  harbour-site  northwind  orbit  website']); setTimeout(function () { a.pane('a').path = '~/Projects'; }, 1300); } },
        { at: 6300, fn: function (a) { a.keys(true); } }, { at: 6700, fn: function (a) { a.newTab(); } }, { at: 7300, fn: function (a) { a.keys(false); } },
        { at: 7700, fn: function (a) { a.type('a', 'uname -sr', ['Linux 7.2.11']); } },
        { at: 9600, point: 'tab:0' }, { at: 10000, press: 'tab:0' }, { at: 10050, fn: function (a) { a.show(0); } },
        { at: 11300, point: 'tab:1' }, { at: 11700, press: 'tab:1' }, { at: 11750, fn: function (a) { a.show(1); } },
        { at: 13600, fn: function () {} },
      ]);
      addTools(api);
      var tw = api.desk.querySelector('.sui-win.term'), bar = el('div', 'lfc-tabs'), kc = el('div', 'lfc-keys'), tabs = [], cur = 0;
      ['Ctrl', 'Shift', 'T'].forEach(function (k) { kc.appendChild(el('kbd', '', k)); });
      tw.classList.add('lfc-tabbed'); tw.appendChild(bar); tw.appendChild(kc);
      var pill = function (i) { var t = el('span', 'lfc-tab'); t.appendChild(el('span', '', 'Terminal')); t.appendChild(icon('window-close-symbolic')); bar.appendChild(t); api.parts['tab:' + i] = { hit: t }; t.offsetWidth; t.classList.add('in'); return t; };
      var mark = function () { tabs.forEach(function (t, i) { t.pill.classList.toggle('on', i === cur); }); };
      var park = function () { var P = api.pane('a'); tabs[cur].out = P.out; tabs[cur].cur = P.cur; tabs[cur].path = P.path; P.out.remove(); };
      var mount = function (i) { var P = api.pane('a'), t = tabs[i]; api.leaf('a').appendChild(t.out); P.out = t.out; P.cur = t.cur; P.path = t.path; cur = i; mark(); };
      var boot = function () { bar.textContent = ''; tabs = [{ pill: pill(0) }]; cur = 0; mark(); };
      api.keys = function (on) { kc.classList.toggle('on', !!on); };
      api.newTab = function () {
        park();
        var out = el('div', 'sui-leaf-o'), b = el('div', 'sui-leaf-b'), line = el('div'), c = el('span', 'sui-leaf-t');
        b.innerHTML = LF_BANNER(['8d41f0c27a9b35e6', '4f2a96d0e17c8b53'][tabs.length - 1] || '0c4b8e2f9a1d7356');
        line.innerHTML = '<g>tester</g>@<a>USH</a>:~$ '; line.appendChild(c); out.appendChild(b); out.appendChild(line);
        tabs.push({ pill: pill(tabs.length), out: out, cur: c, path: '~' });
        mount(tabs.length - 1);
      };
      api.show = function (i) { if (i === cur) return; park(); mount(i); };
      boot();
      var r5 = api.reset; api.reset = function () { r5(); api.keys(false); boot(); };
      return api;
    }
    if (id === 'lf-host') {
      api = lfDesk(host, [lfWin({ session: '5e1d0b7a93c2f640' })], [
        { at: 1600, fn: function (a) { a.say('yes', null); } },
        { at: 3200, fn: function (a) { a.say('uname -sr', ['Linux 7.2.11']); } },
        { at: 5600, fn: function (a) { a.say('ls /', ['<a>bin</a>  <i>boot</i>  <a>dev</a>  <a>etc</a>  <a>home</a>  <a>lib</a>  <a>lib64</a>  <a>media</a>  <a>opt</a>  <a>proc</a>  <a>root</a>  <a>run</a>  <a>sbin</a>  <a>sys</a>  <a>usr</a>  <a>var</a>']); } },
        { at: 9800, fn: function () {} },
      ]);
      addTools(api);
      var hw = api.desk.querySelector('.sui-win.term'), hc = null;
      hw.classList.add('lfc-host');
      var warn = function () {
        var o = api.leaf('a').querySelector('.sui-leaf-o');
        o.innerHTML = '<b class="lfc-hh">HOST SHELL</b>\nThis shell runs directly on Sinty OS, outside the ush sandbox that normally protects your system and your files. Anything you run here can read, change or delete whatever your account can reach.\n\nYour home and personal folders cannot be deleted from here, and a program that deletes many files is paused until you allow it.\n\nType <b>"yes"</b> to continue, or <b>"yes, always"</b> to continue and never ask again. Anything else closes this terminal.\n\n';
        var l = el('div'); l.innerHTML = '&gt; '; hc = el('span', 'sui-leaf-t'); l.appendChild(hc); o.appendChild(l);
      };
      api.say = function (text, outLines) {
        var o = api.leaf('a').querySelector('.sui-leaf-o'), c = hc, n = 0;
        (function next() {
          c.textContent = text.slice(0, n);
          if (n++ < text.length) { setTimeout(next, 75); return; }
          setTimeout(function () {
            c.className = ''; if (outLines === null) o.appendChild(el('div', '', ''));
            (outLines || []).forEach(function (t) { var d = el('div'); d.innerHTML = t; o.appendChild(d); });
            var l = el('div'); l.innerHTML = '<b class="lfc-hp">host</b> ~ $ '; hc = el('span', 'sui-leaf-t'); l.appendChild(hc); o.appendChild(l);
          }, 300);
        })();
      };
      warn();
      var r6 = api.reset; api.reset = function () { r6(); warn(); };
      return api;
    }
    if (id === 'lf-resume') {
      api = lfDesk(host, [lfWin({ session: 'df09bd09c3cf024e' })], [
        { at: 300, fn: function (a) { a.split('a', 'b', 'h'); } },
        { at: 1200, fn: function (a) { a.type('b', 'cd Documents/Invoices && ls', ['2026-09.pdf  2026-10.pdf  2026-11.pdf']); a.pane('b').path = '~/Documents/Invoices'; } },
        { at: 4200, point: 'quit' }, { at: 4700, press: 'quit' }, { at: 4750, fn: function (a) { a.quit(true); } },
        { at: 6200, point: 'dock' }, { at: 6700, press: 'dock' }, { at: 6750, fn: function (a) { a.quit(false); } },
        { at: 9600, fn: function () {} },
      ], { dock: ['files', 'leafs', 'calendar', 'edit'] });
      var w2 = api.desk.querySelector('.sui-win.term'), ql = el('span', 'lfc-quit'); ql.appendChild(icon('window-close-symbolic')); w2.appendChild(ql); api.parts.quit = { hit: ql };
      var dk = api.desk.querySelector('.sui-dock img:nth-child(2)'); if (dk) api.parts.dock = { hit: dk };
      api.quit = function (on) { w2.classList.toggle('lfc-gone', !!on); };
      var r4 = api.reset; api.reset = function () { r4(); api.quit(false); };
      return api;
    }
  };
  var refrId = 0;
  var refrMap = function (w, h, edge, r) {
    var c = document.createElement('canvas'); c.width = w; c.height = h;
    var g = c.getContext('2d'), im = g.createImageData(w, h), d = im.data, hx = w / 2 - r, hy = h / 2 - r;
    for (var y = 0; y < h; y++) for (var x = 0; x < w; x++) {
      var cx = x + 0.5 - w / 2, cy = y + 0.5 - h / 2, qx = Math.abs(cx) - hx, qy = Math.abs(cy) - hy, dist, nx = 0, ny = 0;
      if (qx > 0 && qy > 0) { var q = Math.hypot(qx, qy) || 1; dist = r - q; nx = Math.sign(cx) * qx / q; ny = Math.sign(cy) * qy / q; }
      else if (qx > qy) { dist = r - qx; nx = Math.sign(cx); } else { dist = r - qy; ny = Math.sign(cy); }
      var k = dist < edge ? Math.pow(1 - Math.max(dist, 0) / edge, 2) : 0;
      var o = (y * w + x) * 4; d[o] = 128 - nx * k * 127; d[o + 1] = 128 - ny * k * 127; d[o + 2] = 128; d[o + 3] = 255;
    }
    g.putImageData(im, 0, 0); return c.toDataURL();
  };
  var LIQ_SEL = '.sui-win, .sui-panel, .sui-pop, .sui-dock, .sui-float, .sui-bub';
  var liqSvg = null, liqMaps = {}, liqN = 0, liqT = 0;
  var liqFilter = function (w, h, r) {
    var key = w + 'x' + h + 'r' + r;
    if (liqMaps[key]) return liqMaps[key];
    var ns = 'http://www.w3.org/2000/svg';
    var mk = function (tg, a) { var e = document.createElementNS(ns, tg); Object.keys(a).forEach(function (k) { e.setAttribute(k, a[k]); }); return e; };
    if (!liqSvg) { liqSvg = mk('svg', { width: 0, height: 0, 'aria-hidden': 'true' }); liqSvg.style.position = 'absolute'; liqSvg.style.pointerEvents = 'none'; document.body.appendChild(liqSvg); }
    var id = 'sui-liq-' + (++liqN), q = 1, edge = Math.max(6, Math.min(42, Math.min(w, h) * 0.32));
    var f = mk('filter', { id: id, x: 0, y: 0, width: w, height: h, filterUnits: 'userSpaceOnUse', primitiveUnits: 'userSpaceOnUse', 'color-interpolation-filters': 'sRGB' });
    f.appendChild(mk('feImage', { href: refrMap(Math.max(2, Math.round(w / q)), Math.max(2, Math.round(h / q)), edge / q, Math.min(r, Math.min(w, h) / 2) / q), x: 0, y: 0, width: w, height: h, preserveAspectRatio: 'none', result: 'm' }));
    f.appendChild(mk('feDisplacementMap', { in: 'SourceGraphic', in2: 'm', scale: Math.round(Math.min(90, edge * 2.2)), xChannelSelector: 'R', yChannelSelector: 'G', result: 'd' }));
    f.appendChild(mk('feColorMatrix', { in: 'd', type: 'saturate', values: '1.7' }));
    liqSvg.appendChild(f);
    return (liqMaps[key] = id);
  };
  var liqScan = function () {
    var on = document.documentElement.dataset.mat === 'liquid';
    [].forEach.call(document.querySelectorAll(on ? LIQ_SEL : '.sui-liq'), function (n) {
      if (n.closest('.lb-desk')) return;
      if (!on) { n.classList.remove('sui-liq'); n.style.backdropFilter = n.style.webkitBackdropFilter = ''; n._liq = null; return; }
      var w = n.offsetWidth, h = n.offsetHeight;
      if (w < 16 || h < 16) return;
      var r = Math.round(parseFloat(getComputedStyle(n).borderTopLeftRadius) || 0), key = w + 'x' + h + 'r' + r;
      if (n._liq === key) return;
      n._liq = key; n.classList.add('sui-liq');
      var plain = 'blur(' + (h < 80 ? 1.5 : 2.5) + 'px) saturate(1.8)';
      n.style.webkitBackdropFilter = plain;
      n.style.backdropFilter = 'url(#' + liqFilter(w, h, r) + ') ' + plain;
    });
    clearTimeout(liqT); if (on) liqT = setTimeout(liqScan, 1600);
  };
  document.addEventListener('rc-mat', function () { setTimeout(liqScan, 30); });
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', function () { setTimeout(liqScan, 300); }); else setTimeout(liqScan, 300);
  SintyUI.liquid = liqScan;
  var refraction = function (node, w, h, radius) {
    var id = 'sui-refr-' + (++refrId), ns = 'http://www.w3.org/2000/svg';
    var mk = function (t, a) { var e = document.createElementNS(ns, t); Object.keys(a).forEach(function (k) { e.setAttribute(k, a[k]); }); return e; };
    var svg = mk('svg', { width: 0, height: 0 }); svg.style.position = 'absolute';
    var f = mk('filter', { id: id, x: 0, y: 0, width: w, height: h, filterUnits: 'userSpaceOnUse', 'color-interpolation-filters': 'sRGB' });
    var fi = mk('feImage', { x: 0, y: 0, preserveAspectRatio: 'none', result: 'm' }); f.appendChild(fi);
    var dm = mk('feDisplacementMap', { in: 'SourceGraphic', in2: 'm', scale: 0, xChannelSelector: 'R', yChannelSelector: 'G' });
    f.appendChild(dm); svg.appendChild(f); node.appendChild(svg);
    var k = 0, s0 = 0;
    var api = { id: id, scale: function (s) { s0 = s; dm.setAttribute('scale', (s * (k || 1)).toFixed(1)); }, fit: function (nk) {
      nk = Math.round(nk * 100) / 100; if (nk === k || !(nk > 0)) return; k = nk;
      var W = Math.max(2, Math.round(w * k)), H = Math.max(2, Math.round(h * k));
      [f, fi].forEach(function (e) { e.setAttribute('width', W); e.setAttribute('height', H); });
      fi.setAttribute('href', refrMap(W, H, 44 * k, radius * k)); api.scale(s0);
    } };
    api.fit(1);
    return api;
  };
  var labFiles = function () {
    var w = el('div', 'sui-win sui-app hl-win lb-files lb-mat');
    var side = el('div', 'hl-side lb-side');
    [['document-open-recent', 'Recent'], ['user-home', 'Home', 1], ['folder-documents', 'Documents'], ['folder-download', 'Downloads'], ['folder-pictures', 'Pictures'], ['folder-music', 'Music'], ['folder-videos', 'Videos'], ['user-trash', 'Trash'], ['network-workgroup', 'Network'], ['folder', 'Linux files']].forEach(function (r) { var d = el('div', 'hl-srow' + (r[2] ? ' sel' : '')); d.appendChild(icon(r[0] + '-symbolic')); d.appendChild(el('span', '', r[1])); side.appendChild(d); });
    side.appendChild(el('div', 'lb-dev', 'DEVICES'));
    var dk = el('div', 'hl-srow'); dk.appendChild(icon('drive-harddisk-symbolic')); dk.appendChild(el('span', '', 'Disks')); side.appendChild(dk);
    w.appendChild(side);
    var grid = el('div', 'lb-grid');
    [['user-desktop', 'Desktop'], ['folder-documents', 'Documents'], ['folder-download', 'Downloads'], ['folder-music', 'Music'], ['folder-templates', 'Templates'], ['folder-videos', 'Videos']].forEach(function (f) { var c = el('div', 'lb-item'); c.appendChild(img('c-' + f[0] + '.svg')); c.appendChild(el('span', '', f[1])); grid.appendChild(c); });
    w.appendChild(grid);
    var bb = el('div', 'wr-bubs hl-bubs lb-bubs'); bb.appendChild(bub('sidebar-show'));
    var cr = el('span', 'sui-bub hl-crumb'); cr.appendChild(icon('go-home-symbolic')); cr.appendChild(el('span', '', 'Tester')); bb.appendChild(cr);
    ['system-search', 'view-grid', 'list-drag-handle', 'window-close'].forEach(function (n) { bb.appendChild(bub(n)); });
    w.appendChild(bb);
    return w;
  };
  var labPanel = function () {
    var p = el('div', 'sui-panel lb-set lb-mat'), head = el('div', 'sui-head'); head.appendChild(icon('go-previous-symbolic')); head.appendChild(el('h4', '', 'Colors and Effects')); p.appendChild(head);
    var body = el('div', 'lb-body'); p.appendChild(body);
    var grp = function (title) { var g = el('div', 'sui-group'), gh = el('div', 'sui-ghead'); gh.appendChild(el('strong', '', title)); g.appendChild(gh); body.appendChild(g); return g; };
    var row = function (g, t, s, tail) { var r = el('div', 'sui-row'), tx = el('div', 'sui-rtext'); tx.appendChild(el('b', '', t)); if (s) tx.appendChild(el('small', '', s)); r.appendChild(tx); if (tail) r.appendChild(tail); g.appendChild(r); return r; };
    var dd = function (v) { var x = el('span', 'sui-val'); x.appendChild(document.createTextNode(v)); x.appendChild(icon('go-down-symbolic')); return x; };
    var g0 = grp('Appearance'); row(g0, 'Adaptive', 'Dark at night, your chosen theme by day', el('span', 'sui-switch'));
    var gc = grp('Colors'), dots = el('div', 'lb-dots');
    ['#3584e4', '#2190a4', '#3a944a', '#c88800', '#ed5b00', '#e62d42', '#d56199', '#9141ac', '#6f8396'].forEach(function (c, i) { var d = el('i', i === 0 ? 'on' : ''); d.style.background = c; dots.appendChild(d); });
    var ar = row(gc, 'Accent Color', ''); ar.appendChild(dots); ar.classList.add('lb-acc');
    row(gc, 'Custom Accent Color', 'Pick a precise color', icon('go-down-symbolic'));
    var gt = grp('Transparency and Blur'), modeVal = dd('Normal');
    row(gt, 'Background Effect', '', modeVal);
    var sliders = {};
    var sl = function (key, t, s, v) {
      var tr = el('span', 'lb-track'), fill = el('i'), knob = el('b'), num = el('em', '', String(v)), wrap = el('span', 'lb-sl');
      tr.appendChild(fill); tr.appendChild(knob); wrap.appendChild(tr); wrap.appendChild(num);
      var r = row(gt, t, s, wrap); r.classList.add('lb-srow');
      sliders[key] = { row: r, track: tr, knob: knob, v: v, set: function (x) { var q = Math.max(0, Math.min(100, x)); sliders[key].v = q; fill.style.width = q + '%'; knob.style.left = q + '%'; num.textContent = Math.round(q); } };
      sliders[key].set(v);
    };
    sl('trans', 'Window Transparency', 'Wallpaper visible through app windows', 44);
    sl('blur', 'Blur Strength', '', 58);
    sl('menu', 'Menu and Card Transparency', 'Wallpaper visible through menus, notifications and dialogs', 12);
    sl('tint', 'Tint', '', 8);
    sl('vib', 'Vibrancy', 'Saturation of the backdrop', 50);
    sl('refr', 'Refraction', 'Backdrop bending at the edges', 50);
    sl('edge', 'Edge Light', 'Highlight on the edges', 50);
    var ga = grp('App Themes'); row(ga, 'Sinty Theme', 'Visual style for Sinty apps', dd('Default')); row(ga, 'Theme Fine Tuning', 'Advanced GTK and Qt theme overrides', icon('go-down-symbolic'));
    return { el: p, modeVal: modeVal, sliders: sliders, hide: [g0, gc] };
  };
  var qsPanel = function () {
    var p = el('div', 'sui sui-panel qs'), head = el('div', 'qs-head');
    ['camera-photo', 'document-edit', 'emblem-system', 'system-shutdown'].forEach(function (n, i) { var b = el('span', 'qs-hb' + (i === 3 ? ' pw' : '')); b.appendChild(icon(n + '-symbolic')); head.appendChild(b); });
    p.appendChild(head);
    var grid = el('div', 'qs-grid'), tiles = {};
    [['theme', 'weather-few-clouds', 'Theme', 'Dual', 'tint'], ['night', 'weather-clear', 'Night Light', 'Off'], ['air', 'airplane-mode', 'Airplane Mode', 'Off'], ['audio', 'audio-card', 'Audio', 'Dummy Output', 'on'], ['power', 'power-profile-balanced', 'Power Profile', 'Balanced', 'tint'], ['dnd', 'notifications-disabled', 'Do Not Disturb', 'Off'], ['vpn', 'network-vpn', 'VPN', 'Off'], ['win', 'view-dual', 'Window Snap', 'Off'], ['near', 'phone', 'Nearby', 'Visible', 'on'], ['qr', 'view-grid', 'Share Wi-Fi', 'As a QR code'], ['pick', 'color-select', 'Pick a Color', ''], ['timer', 'alarm', 'Timer', '5 minutes'], ['backup', 'document-open-recent', 'Backups', 'Not Set Up']].forEach(function (t, i) {
      var c = el('div', 'qs-tile' + (t[4] ? ' ' + t[4] : '')), ic = el('span', 'qs-ic'), tx = el('span', 'qs-tx'), sub = el('small', '', t[3]), ar = el('span', 'qs-ar');
      c.style.setProperty('--k', i);
      ic.appendChild(icon(t[1] + '-symbolic')); tx.appendChild(el('b', '', t[2])); if (t[3]) tx.appendChild(sub); ar.appendChild(icon('go-next-symbolic'));
      c.appendChild(ic); c.appendChild(tx); c.appendChild(ar); grid.appendChild(c);
      tiles[t[0]] = { el: c, ic: ic, sub: sub };
      c.addEventListener('click', function () { if (t[0] === 'theme') return; var on = !c.classList.contains('on') && !c.classList.contains('tint'); c.classList.remove('tint'); c.classList.toggle('on', on); if (t[3] === 'Off' || t[3] === 'On') sub.textContent = on ? 'On' : 'Off'; c.classList.remove('pop'); void c.offsetWidth; c.classList.add('pop'); });
    });
    p.appendChild(grid);
    var vg = el('div', 'qs-vol'), vr = el('div', 'qs-vrow'), tr = el('span', 'qs-track'), fill = el('i'), knob = el('b');
    vr.appendChild(icon('audio-volume-high-symbolic')); tr.appendChild(fill); tr.appendChild(knob); vr.appendChild(tr); vg.appendChild(vr);
    var od = el('div', 'qs-out'); od.appendChild(icon('audio-card-symbolic')); od.appendChild(el('span', '', 'Output Device')); od.appendChild(icon('go-down-symbolic')); vg.appendChild(od);
    p.appendChild(vg);
    var vol = function (v) { fill.style.width = v + '%'; knob.style.left = v + '%'; };
    vol(100);
    tr.addEventListener('pointerdown', function (e) { var r = tr.getBoundingClientRect(); vol(Math.max(0, Math.min(100, (e.clientX - r.left) / r.width * 100))); });
    var themeTile = function () {
      var s = document.documentElement.dataset.shots || 'dual', T = tiles.theme;
      T.sub.textContent = s === 'light' ? 'Light' : s === 'dark' ? 'Dark' : 'Dual';
      T.el.classList.toggle('tint', s !== 'light');
      T.ic.firstChild.style.setProperty('--i', 'url("' + base + (s === 'light' ? 'weather-clear' : s === 'dark' ? 'weather-clear-night' : 'weather-few-clouds') + '-symbolic.svg")');
    };
    themeTile(); document.addEventListener('rc-theme', themeTile);
    return { el: p, tiles: tiles, pulse: function () { p.querySelectorAll('.qs-tile.on, .qs-tile.tint').forEach(function (c) { c.classList.remove('pop'); void c.offsetWidth; c.classList.add('pop'); }); p.classList.remove('vpop'); void p.offsetWidth; p.classList.add('vpop'); } };
  };
  var qsScene = function (host, files) {
    var api = SintyUI.labScene(host), desk = api.desk, q = qsPanel();
    desk.classList.add('qs-desk');
    api.panel.remove(); desk.appendChild(q.el);
    var sync = function () { q.el.dataset.suiTheme = themeOf(); };
    sync(); document.addEventListener('rc-theme', sync);
    if (!files) {
      api.files.remove();
      api.setMenu(['Sinty OS Event Horizon 26 (Build 26A146)']);
      desk.querySelectorAll('.sui-dock img.run').forEach(function (im) { im.classList.remove('run'); });
      desk.classList.add('qs-bare');
    }
    api.qs = q;
    var plt = 0;
    api.pulse = function () { q.pulse(); clearTimeout(plt); SintyUI.liftNode(desk, [].slice.call(q.el.querySelectorAll('.qs-tile.on')).concat(q.el.querySelector('.qs-vol')), 250); plt = setTimeout(function () { SintyUI.liftNode(desk, null); }, 2400); };
    desk.classList.add('qs-wait');
    if (window.IntersectionObserver) new IntersectionObserver(function (es, ob) { if (!es[0].isIntersecting) return; ob.disconnect(); requestAnimationFrame(function () { desk.classList.remove('qs-wait'); }); }, { threshold: 0.3 }).observe(host);
    else desk.classList.remove('qs-wait');
    return api;
  };
  var FV_HOME = [['user-desktop', 'Desktop', '3 items', 'Today'], ['folder-documents', 'Documents', '7 items', 'Today'], ['folder-download', 'Downloads', '48 items', 'Yesterday'], ['folder-music', 'Music', '214 items', 'Nov 9'], ['folder-pictures', 'Pictures', '1,203 items', 'Nov 12'], ['folder-publicshare', 'Public', 'Empty', 'Oct 2'], ['folder-templates', 'Templates', '2 items', 'Sep 28'], ['folder-videos', 'Videos', '18 items', 'Nov 3']];
  var FV_COLS = [
    [['Desktop', 1], ['Documents', 1], ['Downloads', 1], ['Music', 1], ['Pictures', 1], ['Public', 1], ['Templates', 1], ['Videos', 1]],
    [['Invoices', 1], ['Projects', 1], ['Recipes', 1], ['Taxes 2026', 1], ['budget-2027.ods', 'x-office-spreadsheet'], ['letter-to-landlord.odt', 'x-office-document'], ['notes.md', 'text-x-generic']],
    [['Garden', 1], ['Sinty Launch', 1], ['Workshop Lisbon', 1], ['roadmap.odp', 'x-office-presentation']],
    [['assets', 1], ['announcement.odt', 'x-office-document'], ['launch-plan.pdf', 'x-office-document'], ['press-kit.zip', 'package-x-generic'], ['timeline.ods', 'x-office-spreadsheet']]
  ];
  var FV_PATH = ['Tester', 'Documents', 'Projects', 'Sinty Launch'];
  SintyUI.filesViews = function (host, onMode) {
    var api = SintyUI.desk(host, { width: 1280, height: 800, fit: false, cursor: true, threshold: 0, menu: ['Files', 'File', 'Edit', 'View', 'Go', 'Help', 'Window'], dock: ['notes', 'files', 'store', 'calendar', 'edit', 'leafs', 'calculator'] });
    var desk = api.desk; desk.classList.add('lb-desk', 'fv-desk');
    desk.querySelectorAll('.sui-dock img').forEach(function (im) { if (/\/files\.svg$/.test(im.src)) im.classList.add('run'); });
    var w = el('div', 'sui-win sui-app hl-win lb-files fv-win');
    var side = el('div', 'hl-side lb-side');
    [['document-open-recent', 'Recent'], ['user-home', 'Home', 1], ['folder-documents', 'Documents'], ['folder-download', 'Downloads'], ['folder-pictures', 'Pictures'], ['folder-music', 'Music'], ['folder-videos', 'Videos'], ['user-trash', 'Trash'], ['network-workgroup', 'Network'], ['folder', 'Linux files']].forEach(function (r) { var d = el('div', 'hl-srow' + (r[2] ? ' sel' : '')); d.appendChild(icon(r[0] + '-symbolic')); d.appendChild(el('span', '', r[1])); side.appendChild(d); });
    side.appendChild(el('div', 'lb-dev', 'DEVICES'));
    var dk = el('div', 'hl-srow'); dk.appendChild(icon('drive-harddisk-symbolic')); dk.appendChild(el('span', '', 'Disks')); side.appendChild(dk);
    w.appendChild(side);
    var body = el('div', 'fv-body'); w.appendChild(body);
    var grid = el('div', 'fv-view fv-grid'), gItems = [];
    FV_HOME.forEach(function (f, i) { var c = el('div', 'lb-item'); c.style.setProperty('--k', i); c.appendChild(img('c-' + f[0] + '.svg')); c.appendChild(el('span', '', f[1])); grid.appendChild(c); gItems.push(c); });
    var list = el('div', 'fv-view fv-list'), lh = el('div', 'fv-lh');
    lh.appendChild(el('span', '', 'Name')); lh.appendChild(el('span', '', 'Size')); lh.appendChild(el('span', '', 'Modified')); list.appendChild(lh);
    FV_HOME.forEach(function (f, i) { var r = el('div', 'fv-lr'); r.style.setProperty('--k', i); var n = el('span', 'n'); n.appendChild(img('c-' + f[0] + '.svg')); n.appendChild(el('b', '', f[1])); r.appendChild(n); r.appendChild(el('span', '', f[2])); r.appendChild(el('span', '', f[3])); list.appendChild(r); });
    var cols = el('div', 'fv-view fv-cols'), track = el('div', 'fv-track'); cols.appendChild(track);
    var panes = FV_COLS.map(function (rows, pi) {
      var p = el('div', 'fv-pane'), rs = [];
      rows.forEach(function (r) { var d = el('div', 'fv-cr'); d.appendChild(icon((r[1] === 1 ? 'folder' : r[1]) + '-symbolic')); d.appendChild(el('span', '', r[0])); if (r[1] === 1) { var ch = icon('go-next-symbolic'); ch.classList.add('ch'); d.appendChild(ch); } p.appendChild(d); rs.push(d); });
      p.rows = rs; track.appendChild(p); return p;
    });
    body.appendChild(grid); body.appendChild(list); body.appendChild(cols);
    var qp = el('div', 'fv-qp'), qh = el('div', 'fv-qh'); qh.appendChild(icon('x-office-document-symbolic')); qh.appendChild(el('b', '', 'launch-plan.pdf')); qh.appendChild(el('span', 'fv-qo', 'Open with Write')); qp.appendChild(qh);
    var page = el('div', 'fv-page'); page.appendChild(el('h5', '', 'Sinty Launch Plan')); page.appendChild(el('p', 'd', 'Northwind Studio, November 2026'));
    [92, 86, 95, 60, 0, 88, 93, 78, 0, 90, 84, 70].forEach(function (v) { var l = el('i', v ? '' : 'gap'); l.style.width = v + '%'; page.appendChild(l); });
    qp.appendChild(page); w.appendChild(qp);
    var key = el('div', 'fv-key', 'Space'); w.appendChild(key);
    var bb = el('div', 'wr-bubs hl-bubs lb-bubs fv-bubs'); bb.appendChild(bub('sidebar-show'));
    var cr = el('span', 'sui-bub hl-crumb'); cr.appendChild(icon('go-home-symbolic')); var crT = el('span', '', 'Tester'); cr.appendChild(crT); bb.appendChild(cr);
    bb.appendChild(bub('system-search'));
    var vb = bub('view-grid'); vb.classList.add('fv-vb'); bb.appendChild(vb);
    ['list-drag-handle', 'window-close'].forEach(function (n) { bb.appendChild(bub(n)); });
    w.appendChild(bb);
    desk.insertBefore(w, desk.querySelector('.sui-dock'));
    var sync = function () { w.dataset.suiTheme = appThemeOf(); }; sync(); document.addEventListener('rc-theme', sync);
    var st = api.el; st.style.position = 'absolute'; st.style.left = st.style.top = '0'; st.style.transformOrigin = '0 0';
    var fit = function () { zfit(st, host.clientWidth / 1280); };
    if (window.ResizeObserver) new ResizeObserver(fit).observe(host); FITS.push(fit); fit();
    var ICONS = { grid: 'view-grid', list: 'view-list', column: 'view-paged' };
    var mode = null, tm = [], seen = false;
    var at = function (t, f) { tm.push(setTimeout(f, t)); };
    var clear = function () { tm.forEach(clearTimeout); tm = []; SintyUI.liftNode(desk, null); };
    var setIcon = function (m) { var ic = vb.querySelector('.sui-ic'); if (ic) ic.style.setProperty('--i', 'url("' + base + ICONS[m] + '-symbolic.svg")'); };
    var depth = function (n) {
      panes.forEach(function (p, i) { p.classList.toggle('on', i <= n); p.rows.forEach(function (r) { r.classList.remove('sel'); }); });
      for (var i = 0; i < n; i++) { var pick = { 0: 1, 1: 1, 2: 1 }[i]; panes[i].rows[pick].classList.add('sel'); }
      track.style.transform = 'translateX(' + (-Math.max(0, n + 1 - 3) * 250) + 'px)';
      crT.textContent = FV_PATH[n];
    };
    var setMode = function (m) {
      mode = m; w.dataset.fv = m; setIcon(m);
      qp.classList.remove('on'); key.classList.remove('on');
      if (m === 'column') depth(0); else crT.textContent = 'Tester';
      [grid, list, cols].forEach(function (v) { v.classList.remove('in'); });
      var v = m === 'grid' ? grid : m === 'list' ? list : cols; void v.offsetWidth; v.classList.add('in');
      if (onMode) onMode(m);
    };
    var NEXT = { list: 'grid', grid: 'column', column: 'list' };
    var flip = function (t) {
      at(t, function () { api.point(vb); });
      at(t + 650, function () { api.press(vb); setMode(NEXT[mode]); SintyUI.liftNode(desk, vb, 0); });
      at(t + 2000, function () { SintyUI.liftNode(desk, null); });
    };
    var hide = function () { var c = api.cursor(); if (c) c.style.opacity = 0; };
    var seq = {
      grid: function () { flip(2600); at(3400, function () { seq.column(); }); },
      column: function () {
        var go = function (t, pi, ri, n) { at(t, function () { api.point(panes[pi].rows[ri]); }); at(t + 600, function () { api.press(panes[pi].rows[ri]); depth(n); }); };
        go(700, 0, 1, 1); go(2000, 1, 1, 2); go(3300, 2, 1, 3);
        at(4700, function () { api.point(panes[3].rows[2]); });
        at(5300, function () { api.press(panes[3].rows[2]); panes[3].rows[2].classList.add('sel'); });
        at(6000, function () { key.classList.add('on'); });
        at(6300, function () { hide(); qp.classList.add('on'); SintyUI.liftNode(desk, qp, 300); });
        at(9200, function () { SintyUI.liftNode(desk, null); qp.classList.remove('on'); key.classList.remove('on'); });
        flip(9900); at(10700, function () { seq.list(); });
      },
      list: function () { flip(2800); at(3600, function () { seq.grid(); }); }
    };
    api.show = function (m) { clear(); hide(); setMode(m); if (seen) seq[m](); };
    setMode('grid');
    new IntersectionObserver(function (es) { var was = seen; seen = es[0].isIntersecting; if (seen && !was) { clear(); seq[mode](); } if (!seen) clear(); }, { threshold: 0.35 }).observe(host);
    return api;
  };
  var RS_WINS = [['notes', 'Notes', 70, 96, 720, 712.5], ['calendar', 'Calendar', 676, 132, 700, 787], ['music', 'Music', 318, 452, 600, 712.5]];
  SintyUI.resumeScene = function (host, onStep) {
    var api = SintyUI.desk(host, { width: 1440, height: 900, fit: false, cursor: true, threshold: 0, menu: ['Notes', 'File', 'Edit', 'View', 'Insert', 'Help', 'Window'], dock: ['notes', 'files', 'store', 'calendar', 'music', 'leafs', 'calculator'] });
    var desk = api.desk; desk.classList.add('rs-desk');
    var dock = desk.querySelector('.sui-dock');
    var wins = RS_WINS.map(function (d, i) {
      var h = Math.round(d[4] * d[5] / 1160);
      var b = el('div', 'rs-w'); b.style.left = d[2] + 'px'; b.style.top = d[3] + 'px'; b.style.width = d[4] + 'px'; b.style.height = h + 'px'; b.style.zIndex = 2 + i;
      var g = el('div', 'rs-ghost'); g.style.left = d[2] + 'px'; g.style.top = d[3] + 'px'; g.style.width = d[4] + 'px'; g.style.height = h + 'px';
      var inner = el('div', 'rs-wi'); b.appendChild(inner);
      desk.insertBefore(g, dock); desk.insertBefore(b, dock);
      SintyUI.appWin(inner, d[0], 0);
      return { el: b, ghost: g, id: d[0], name: d[1], size: d[4] + 'x' + h };
    });
    var q = qsPanel(); q.el.classList.add('rs-qs'); desk.appendChild(q.el);
    var qsync = function () { q.el.dataset.suiTheme = themeOf(); }; qsync(); document.addEventListener('rc-theme', qsync);
    var pw = q.el.querySelector('.qs-hb.pw');
    var menu = el('div', 'io-menu rs-menu'), restartItem = null;
    [['system-lock-screen', 'Lock'], ['weather-clear-night', 'Suspend'], null, ['system-log-out', 'Log Out'], ['system-reboot', 'Restart'], ['system-shutdown', 'Power Off']].forEach(function (it) {
      if (!it) { menu.appendChild(el('i', 'rs-sep')); return; }
      var r = el('div', 'io-mi'); r.appendChild(icon(it[0] + '-symbolic')); r.appendChild(el('span', '', it[1])); menu.appendChild(r);
      if (it[1] === 'Restart') restartItem = r;
    });
    desk.appendChild(menu);
    var dim = el('div', 'rs-dim'); desk.appendChild(dim);
    var conf = el('div', 'sui-dialog rs-card rs-conf');
    conf.appendChild(icon('system-reboot-symbolic')); conf.appendChild(el('h4', '', 'Restart')); conf.appendChild(el('p', '', 'Your device will restart.'));
    var cb = el('div', 'rs-btns'), cancel = el('span', 'sui-pill', 'Cancel'), doRestart = el('span', 'sui-pill destructive', 'Restart');
    cb.appendChild(cancel); cb.appendChild(doRestart); conf.appendChild(cb); desk.appendChild(conf);
    var rest = el('div', 'sui-dialog rs-card rs-rest');
    rest.appendChild(icon('view-restore-symbolic')); rest.appendChild(el('h4', '', 'Reopen your windows?')); rest.appendChild(el('p', '', 'Pick which windows from your last session to restore.'));
    var list = el('div', 'rs-list');
    wins.forEach(function (w) {
      var r = el('div', 'rs-row'); r.appendChild(appImg(w.id));
      var col = el('div', 'rs-col'); col.appendChild(el('b', '', w.name)); col.appendChild(el('span', '', 'eDP-1 (' + w.size + ')')); r.appendChild(col);
      var ck = el('span', 'rs-check on'); ck.appendChild(icon('object-select-symbolic')); r.appendChild(ck);
      list.appendChild(r);
    });
    rest.appendChild(list);
    var rb = el('div', 'rs-btns'), notNow = el('span', 'sui-pill', 'Not now'), reopen = el('span', 'sui-pill suggested', 'Reopen');
    rb.appendChild(notNow); rb.appendChild(reopen); rest.appendChild(rb); desk.appendChild(rest);
    var boot = el('div', 'rs-boot'), logo = el('img', 'rs-logo'); logo.alt = ''; logo.src = base + 'splash-logo.webp'; boot.appendChild(logo);
    var bar = el('div', 'rs-bar'); bar.appendChild(el('i')); boot.appendChild(bar); desk.appendChild(boot);
    var st = api.el; st.style.position = 'absolute'; st.style.left = st.style.top = '0'; st.style.transformOrigin = '0 0';
    var fit = function () { zfit(st, host.clientWidth / 1440); };
    if (window.ResizeObserver) new ResizeObserver(fit).observe(host); FITS.push(fit); fit();
    var tm = [], seen = false;
    var at = function (t, f) { tm.push(setTimeout(f, t)); };
    var step = function (n) { if (onStep) onStep(n); };
    var hide = function () { var c = api.cursor(); if (c) c.style.opacity = 0; };
    var reset = function () {
      tm.forEach(clearTimeout); tm = []; hide();
      [q.el, menu, conf, rest, dim, boot].forEach(function (n) { n.classList.remove('on'); });
      desk.classList.remove('rs-off', 'rs-back');
      wins.forEach(function (w) { w.el.classList.remove('gone', 'back'); w.ghost.classList.remove('on'); });
      api.setMenu(['Notes', 'File', 'Edit', 'View', 'Insert', 'Help', 'Window']);
    };
    var play = function () {
      reset(); step(0);
      at(700, function () { api.point(api.parts.status.hit); });
      at(1300, function () { api.press(api.parts.status.hit); q.el.classList.add('on'); });
      at(2000, function () { api.point(pw); });
      at(2600, function () { api.press(pw); menu.classList.add('on'); });
      at(3200, function () { api.point(restartItem); restartItem.classList.add('hot'); });
      at(3800, function () { restartItem.classList.remove('hot'); menu.classList.remove('on'); q.el.classList.remove('on'); dim.classList.add('on'); conf.classList.add('on'); });
      at(4500, function () { api.point(doRestart); });
      at(5100, function () { api.press(doRestart); });
      at(5300, function () { conf.classList.remove('on'); dim.classList.remove('on'); hide(); step(1); wins.slice().reverse().forEach(function (w, i) { at(i * 180, function () { w.el.classList.add('gone'); }); }); });
      at(6100, function () { desk.classList.add('rs-off'); boot.classList.add('on'); });
      at(8600, function () { boot.classList.remove('on'); desk.classList.remove('rs-off'); desk.classList.add('rs-back'); api.setMenu([]); step(2); });
      at(9500, function () { dim.classList.add('on'); rest.classList.add('on'); });
      at(10600, function () { api.point(reopen); });
      at(11200, function () { api.press(reopen); });
      at(11400, function () { rest.classList.remove('on'); dim.classList.remove('on'); hide(); step(3); wins.forEach(function (w, i) { at(i * 260, function () { w.ghost.classList.add('on'); }); at(i * 260 + 380, function () { w.ghost.classList.remove('on'); w.el.classList.remove('gone'); w.el.classList.add('back'); }); }); });
      at(13000, function () { api.setMenu(['Notes', 'File', 'Edit', 'View', 'Insert', 'Help', 'Window']); });
      at(17000, function () { if (seen) play(); });
    };
    reset();
    var check = function () { var r = host.getBoundingClientRect(), vh = window.innerHeight || 1, on = r.height > 0 && r.top < vh * 0.65 && r.bottom > vh * 0.35; if (on && !seen) { seen = true; play(); } else if (!on && seen) { seen = false; reset(); } };
    window.addEventListener('scroll', check, { passive: true }); window.addEventListener('resize', check); check();
    return api;
  };
  SintyUI.accentScene = function (host) { return qsScene(host, true); };
  SintyUI.wallScene = function (host) { return qsScene(host, false); };
  SintyUI.labScene = function (host, o) {
    o = o || {};
    var api = SintyUI.desk(host, { width: 1280, height: 800, fit: false, cursor: !!o.live, threshold: 0, menu: ['Files', 'File', 'Edit', 'View', 'Go', 'Help', 'Window'], clock: ['Fri, Nov 13', '06:09'], dock: ['notes', 'files', 'store', 'calendar', 'edit', 'leafs', 'calculator'] });
    var desk = api.desk; desk.classList.add('lb-desk');
    var fw = labFiles(), pn = labPanel();
    desk.appendChild(fw); desk.appendChild(pn.el);
    var sync = function () { fw.dataset.suiTheme = appThemeOf(); };
    sync(); document.addEventListener('rc-theme', sync);
    desk.querySelectorAll('.sui-dock img').forEach(function (im) { if (/\/files\.svg$/.test(im.src)) im.classList.add('run'); });
    var rf = refraction(desk, 949, 649, 16), rp = refraction(desk, 415, 635, 34), rd = refraction(desk, 474, 76, 18);
    var dock = desk.querySelector('.sui-dock'), bar = desk.querySelector('.sui-topbar');
    api.files = fw; api.panel = pn.el;
    var st = api.el; st.style.position = 'absolute'; st.style.left = st.style.top = '0'; st.style.transformOrigin = '0 0';
    var zoom = o.zoom || 1, ox = o.x || 0, oy = o.y || 0;
    var fit = function () { var k = host.clientWidth / 1280 * zoom; zfit(st, k, -(ox / 100) * (1280 * k - host.clientWidth), -(oy / 100) * (800 * k - host.clientHeight)); };
    if (window.ResizeObserver) new ResizeObserver(fit).observe(host); FITS.push(fit); fit();
    var NAMES = { solid: 'Normal', glass: 'Glass', liquid: 'Reflected Glass', blur: 'Blur' };
    var bd = function (n, plain, url) { n.style.backdropFilter = n.style.webkitBackdropFilter = plain; if (url) n.style.backdropFilter = url; };
    var S = pn.sliders, mode = null, xo = {};
    var DEF = { trans: 44, blur: 58, menu: 12, tint: 8, vib: 50, refr: 50, edge: 50 };
    var lim = function (q) { return Math.max(0.04, Math.min(1, q)); };
    var paint = function () {
      var on = mode !== 'solid';
      desk.dataset.mode = mode;
      desk.style.setProperty('--lb-edge', xo.edge == null ? S.edge.v / 100 : xo.edge);
      pn.modeVal.firstChild.textContent = NAMES[mode];
      pn.hide.forEach(function (g) { g.style.display = on ? 'none' : ''; });
      Object.keys(S).forEach(function (k) { S[k].row.style.display = on && (mode === 'liquid' || (k !== 'refr' && k !== 'edge')) ? '' : 'none'; });
      var trans = S.trans.v, blur = S.blur.v, refr = S.refr.v, vib = xo.vib == null ? S.vib.v / 100 : xo.vib, vk = 0.2 + vib * 1.6;
      var dm = (44 - trans) / 100 * 0.6, mm = (12 - S.menu.v) / 100 * 0.7, tp = on ? Math.max(0, S.tint.v - 8) * 0.65 : 0;
      var mkf = function (b, s) { return 'blur(' + b.toFixed(1) + 'px) saturate(' + (s * vk).toFixed(2) + ')'; };
      var a = 1, ap = 1, plain = 'none', sc = 0;
      if (mode === 'glass') { a = 1 - trans / 100 * 0.92; ap = a + 0.1; plain = mkf(0.5 + blur / 100 * 1.5, 1.5); }
      if (mode === 'liquid') { a = 0.42 + dm; ap = 0.5 + dm; sc = 10 + refr * 1.1; plain = mkf(blur / 29, 1.5); }
      if (mode === 'blur') { a = 0.52 + dm; ap = 0.6 + dm; plain = mkf(2 + blur * 0.4, 1.3); }
      if (on) { a = lim(a); ap = lim(ap + mm); }
      rf.scale(sc); rp.scale(sc);
      desk.style.setProperty('--lb-tint', tp.toFixed(1) + '%');
      fw.style.setProperty('--lb-a', (a * 100).toFixed(1) + '%'); pn.el.style.setProperty('--lb-a', (ap * 100).toFixed(1) + '%');
      bd(fw, plain, mode === 'liquid' ? 'url(#' + rf.id + ') ' + plain : null);
      bd(pn.el, plain, mode === 'liquid' ? 'url(#' + rp.id + ') ' + plain : null);
      rd.scale(sc * 0.6);
      var dplain = on ? 'blur(' + (mode === 'blur' ? 18 : 3) + 'px) saturate(' + (1.5 * vk).toFixed(2) + ')' : '';
      var dbg = 'rgba(20, 22, 26, ' + (mode === 'blur' ? 0.4 : 0.22) + ')';
      dock.style.background = on ? (xo.tint ? 'color-mix(in srgb, ' + xo.tint + ' 40%, ' + dbg + ')' : tp ? 'color-mix(in srgb, var(--acc, #3584e4) ' + tp.toFixed(1) + '%, ' + dbg + ')' : dbg) : '';
      bd(dock, dplain, mode === 'liquid' ? 'url(#' + rd.id + ') ' + dplain : null);
    };
    api.set = function (m, v, x) {
      if (m !== mode) Object.keys(DEF).forEach(function (k) { S[k].set(DEF[k]); });
      mode = m; xo = x || {};
      if (m === 'glass') S.trans.set(5 + v * 90);
      if (m === 'liquid') S.refr.set(v * 100);
      if (m === 'blur') S.blur.set(v * 100);
      paint();
    };
    api.setKey = function (k, q) { S[k].set(q); paint(); };
    api.value = function (k) { return S[k].v; };
    if (o.live) {
      Object.keys(S).forEach(function (k) {
        var tr = S[k].track, wrap = tr.parentNode;
        wrap.classList.add('lb-live');
        var drag = function (e) { var r = tr.getBoundingClientRect(); o.live(k, Math.max(0, Math.min(100, (e.clientX - r.left) / r.width * 100)), true); };
        wrap.addEventListener('pointerdown', function (e) { e.preventDefault(); api.ghostStop(); try { wrap.setPointerCapture(e.pointerId); } catch (er) {} wrap.classList.add('drag'); drag(e); wrap.onpointermove = drag; });
        var up = function () { wrap.onpointermove = null; wrap.classList.remove('drag'); };
        wrap.addEventListener('pointerup', up); wrap.addEventListener('pointercancel', up);
      });
    }
    var gt = [], graf = 0, gk = null;
    api.ghostStop = function () {
      gt.forEach(clearTimeout); gt = []; cancelAnimationFrame(graf);
      var cur = api.cursor(); if (cur) { cur.style.transition = ''; cur.style.opacity = 0; }
      if (gk) { S[gk].track.parentNode.classList.remove('drag'); gk = null; }
    };
    api.ghost = function (k, to, step, done) {
      var cur = api.cursor(); if (!cur || S[k].row.style.display === 'none') return;
      api.ghostStop();
      api.point(S[k].knob);
      gt.push(setTimeout(function () {
        gk = k; S[k].track.parentNode.classList.add('drag');
        cur.style.transition = 'opacity 0.3s ease';
        var from = S[k].v, t0 = performance.now(), D = 1600;
        var f = function (t) {
          var p = Math.min(1, (t - t0) / D), e = p < 0.5 ? 2 * p * p : 1 - Math.pow(-2 * p + 2, 2) / 2;
          step(from + (to - from) * e); api.point(S[k].knob);
          if (p < 1) { graf = requestAnimationFrame(f); return; }
          S[k].track.parentNode.classList.remove('drag'); gk = null;
          gt.push(setTimeout(function () { cur.style.transition = ''; cur.style.opacity = 0; if (done) gt.push(setTimeout(done, 400)); }, 600));
        };
        graf = requestAnimationFrame(f);
      }, 900));
    };
    api.set('solid', 0.5);
    return api;
  };
  var zoomDesk = function (host, api, W, H, o) {
    var st = api.el; st.style.position = 'absolute'; st.style.left = st.style.top = '0'; st.style.transformOrigin = '0 0';
    var fit = function () { var k = host.clientWidth / W * o.zoom; zfit(st, k, -(o.x / 100) * (W * k - host.clientWidth), -(o.y / 100) * (H * k - host.clientHeight)); };
    if (window.ResizeObserver) new ResizeObserver(fit).observe(host); FITS.push(fit); fit();
  };
  var appMat = function (desk, node, prop, dark, light, glass, pct) {
    var paint = function () {
      var base = appThemeOf() === 'dark' ? dark : light;
      node.style.setProperty(prop, glass ? 'color-mix(in srgb, ' + base + ' ' + (pct || 52) + '%, transparent)' : base);
      node.style.backdropFilter = node.style.webkitBackdropFilter = glass ? 'blur(2px) saturate(1.6)' : 'none';
      node.style.boxShadow = glass ? 'inset 0 0 0 1px rgba(255, 255, 255, 0.16), 0 18px 46px rgba(0, 0, 0, 0.35)' : '';
    };
    paint(); document.addEventListener('rc-theme', paint);
  };
  var CMP = {
    corners: function (L, b) { var sc = SintyUI.labScene(L, { zoom: 2.4, x: 0, y: 100 }); sc.set(b ? 'liquid' : 'solid', 0.7); },
    edge: function (L, b) { var sc = SintyUI.labScene(L, { zoom: 2.7, x: 76, y: 100 }); sc.files.style.display = sc.panel.style.display = 'none'; sc.set('liquid', 0.6, { edge: b ? 1 : 0 }); },
    vib: function (L, b) { var sc = SintyUI.labScene(L, { zoom: 2.9, x: 42, y: 100 }); sc.files.style.display = sc.panel.style.display = 'none'; sc.set('glass', 0.5, { vib: b ? 1 : 0 }); },
    tint: function (L, b) { var sc = SintyUI.labScene(L, { zoom: 3.2, x: 50, y: 100 }); sc.files.style.display = sc.panel.style.display = 'none'; sc.set('glass', 0.5, { tint: b ? '#d56199' : '#ed5b00' }); },
    bar: function (L, b) { var sc = SintyUI.labScene(L, { zoom: 3.2, x: 100, y: 0 }); sc.files.style.display = sc.panel.style.display = 'none'; var bar = L.querySelector('.sui-topbar'); if (b) SintyUI.clearBar(bar); },
    join: function (L, b) {
      var ed = editWin(), api = SintyUI.desk(L, { width: 1440, height: 900, fit: false, menu: ['Edit', 'File', 'Edit', 'View', 'Go', 'Help', 'Window'], clock: ['Fri, Nov 13', '09:03'], dock: ['notes', 'files', 'store', 'calendar', 'edit', 'leafs', 'calculator'] });
      api.desk.appendChild(ed.el); ed.el.style.opacity = 1; ed.el.style.transform = 'none';
      var sync = function () { ed.el.dataset.suiTheme = appThemeOf(); }; sync(); document.addEventListener('rc-theme', sync);
      ed.open(true);
      SintyUI.liftNode(api.desk, ed.el.querySelector('.ed-pal'), 1200);
      appMat(api.desk, ed.el, '--h-bg', '#1f252c', '#c5c9ce', b);
      appMat(api.desk, ed.el, '--w-bg', '#242a30', '#f6f5f4', b);
      appMat(api.desk, ed.el.querySelector('.ed-pal'), 'background', '#2b333a', '#e3e8ee', b, 82);
      ed.el.querySelector('.ed-side').style.background = b ? 'transparent' : '';
      zoomDesk(L, api, 1440, 900, { zoom: 2.2, x: 82, y: 22 });
    },
    read: function (L, b) {
      var wr = writeWin(), api = SintyUI.desk(L, { width: 1440, height: 900, fit: false, menu: ['Write', 'File', 'Edit', 'View', 'Insert', 'Format', 'Help', 'Window'], clock: ['Fri, Nov 13', '09:03'], dock: ['notes', 'files', 'store', 'calendar', 'edit', 'leafs', 'calculator'] });
      api.desk.appendChild(wr.el);
      var sync = function () { wr.el.dataset.suiTheme = appThemeOf(); }; sync(); document.addEventListener('rc-theme', sync);
      appMat(api.desk, wr.el, '--h-bg', '#1f252c', '#c5c9ce', b);
      appMat(api.desk, wr.el, '--w-bg', '#242a30', '#f6f5f4', b);
      requestAnimationFrame(function () { wr.tab(0); });
      zoomDesk(L, api, 1440, 900, { zoom: 2.3, x: 30, y: 12 });
    }
  };
  var barLum = {};
  var barFg = function (url, done) {
    if (barLum[url] != null) return done(barLum[url]);
    var im = new Image(); im.crossOrigin = 'anonymous';
    im.onload = function () { var c = document.createElement('canvas'); c.width = 64; c.height = 40; var x = c.getContext('2d', { willReadFrequently: true }); x.drawImage(im, 0, 0, 64, 40); var d = x.getImageData(0, 0, 64, 3).data, t = 0; for (var i = 0; i < d.length; i += 4) t += (0.2126 * d[i] + 0.7152 * d[i + 1] + 0.0722 * d[i + 2]) / 255; barLum[url] = t / (d.length / 4); done(barLum[url]); };
    im.onerror = function () { done(0); }; im.src = url;
  };
  SintyUI.clearBar = function (bar) {
    if (!bar) return; bar.classList.add('clear');
    var desk = bar.closest('.sui-desk') || bar.parentNode;
    var sync = function () { var m = /url\(["']?([^"')]+)["']?\)/.exec(getComputedStyle(desk).backgroundImage); if (!m) return; barFg(m[1], function (l) { bar.classList.toggle('on-light', l > 0.58); }); };
    sync(); document.addEventListener('rc-wall', function () { setTimeout(sync, 50); });
  };
  SintyUI.matCmp = function (host, id) {
    [0, 1].forEach(function (i) { var L = el('div', 'sui-cmpl' + (i ? ' sui-cmpb' : '')); host.appendChild(L); CMP[id](L, i); });
  };
  var NOTES = [['Launch plan', '10/06/26', 'Goals Ship the beta before October 15', 'Work › Projects', 1], ['Trip to Lisbon', '10/05/26', 'Things to see Alfama Belem Sintra', 'Personal › Travel', 1], ['Weekly sync', '10/05/26', 'Attendees: Anna, Luca, Sara', 'Work'], ['Retrospective', '10/05/26', 'What went well Fast reviews', 'Work › Projects'], ['Reading list', '10/05/26', 'The Design of Everyday Things', 'Personal'], ['Groceries', '10/04/26', 'Bread Coffee Apples Olive oil', 'Personal']];
  var notesWin = function () {
    var w = el('div', 'sui-win sui-app ai-win ai-notes');
    var side = el('div', 'ai-nside');
    side.appendChild(bub('sidebar-show', 'ai-sbtn'));
    side.appendChild(el('h3', '', 'All Pages')); side.appendChild(el('small', 'ai-ncount', '6 pages'));
    NOTES.forEach(function (n, i) {
      var r = el('div', 'ai-nrow' + (i === 0 ? ' sel' : '')), t = el('b', '', n[0]);
      if (n[4]) { var s = icon('starred-symbolic'); s.classList.add('star'); r.appendChild(s); }
      r.appendChild(t); var m = el('span', ''); m.appendChild(el('em', '', n[1])); m.appendChild(document.createTextNode(' ' + n[2])); r.appendChild(m); r.appendChild(el('small', '', n[3]));
      side.appendChild(r);
    });
    var add = el('div', 'ai-nadd'); add.appendChild(icon('list-add-symbolic')); add.appendChild(el('span', '', 'Add Page')); side.appendChild(add);
    w.appendChild(side);
    var bb = el('div', 'wr-bubs ai-bubs');
    var seg = el('span', 'sui-bub sui-sseg ai-seg'); var ind = el('i', 'sui-sseg-ind'); seg.appendChild(ind);
    ['Home', 'Insert', 'Draw', 'View'].forEach(function (t, i) { seg.appendChild(el('span', i === 0 ? 'on' : '', t)); }); bb.appendChild(seg);
    var sr = el('span', 'sui-bub sui-ssearch ai-search'); sr.appendChild(icon('system-search-symbolic')); sr.appendChild(el('span', 'ph', 'Search Notes')); bb.appendChild(sr);
    ['list-add', 'starred', 'view-more', 'user-trash', 'list-drag-handle', 'window-close'].forEach(function (n) { bb.appendChild(bub(n)); });
    w.appendChild(bb);
    var tb = el('div', 'ai-ntools');
    [['Body', 1], ['Font', 1], ['11', 1]].forEach(function (d) { var x = el('span', 'ai-dd', d[0]); x.appendChild(icon('pan-down-symbolic')); tb.appendChild(x); });
    ['format-text-bold', 'format-text-italic', 'format-text-underline', 'format-text-strikethrough', 'code', 'format-text-color', 'singularity-markup-highlighter', 'wr-wrap'].forEach(function (n) { tb.appendChild(icon(n + '-symbolic')); });
    var mr = icon('view-more-symbolic'); mr.classList.add('end'); tb.appendChild(mr);
    w.appendChild(tb);
    var ed = el('div', 'ai-ned');
    ed.innerHTML = '<h1>Launch plan</h1><p class="d">Tuesday,  6 October 2026   05:00</p><h2>Goals</h2><ul><li>Ship the beta before <b>October 15</b> with two pilot customers</li><li>Decide the pricing for the yearly plan</li></ul><h2>Checklist</h2><div class="ck"><i></i><span>Draft the announcement</span></div><div class="ck"><i></i><span>Security review</span></div><div class="ck"><i></i><span>Book the launch call</span></div><h2>Steps</h2><ol><li>Freeze the features</li><li>Run the pilots</li><li>Collect feedback</li></ol>';
    w.appendChild(ed);
    requestAnimationFrame(function () { var t = seg.querySelector('span'); ind.style.left = t.offsetLeft + 'px'; ind.style.width = t.offsetWidth + 'px'; });
    var blocks = [].slice.call(ed.children), first = ed.querySelector('.ck');
    return { el: w, lift: first, liftAt: blocks.length * 90 + 900, reset: function () { blocks.forEach(function (b) { b.classList.add('ai-pre'); b.style.transitionDelay = ''; }); first.classList.remove('on'); }, play: function () { blocks.forEach(function (b, i) { b.style.transitionDelay = (i * 0.09).toFixed(2) + 's'; b.classList.remove('ai-pre'); }); timersAi.push(setTimeout(function () { first.classList.add('on'); }, blocks.length * 90 + 500)); }, done: function () { blocks.forEach(function (b) { b.style.transitionDelay = '0s'; b.classList.remove('ai-pre'); }); first.classList.add('on'); } };
  };
  var timersAi = [];
  var DOCS = [['c-folder', 'Contracts', 'f'], ['c-folder', 'Invoices', 'f'], ['x-office-spreadsheet', 'Budget 2026.csv'], ['text-plain', 'Maxwell.tex'], ['application-vnd.sqlite3', 'Northwind.sqlite'], ['x-office-drawing', 'Order Fulfilment.drawio'], ['x-office-document', 'Q3 Report.docx'], ['x-office-presentation', 'Roadmap 2027.pptx'], ['application-pdf', 'Invoice 2026-07.pdf', 1], ['application-pdf', 'Invoice 2026-08.pdf', 1], ['application-pdf', 'Invoice 2026-09.pdf', 1], ['application-pdf', 'Invoice 2026-10.pdf', 1], ['application-pdf', 'Contract Acme.pdf', 0], ['application-pdf', 'Contract Rosa.pdf', 0]];
  var aiFilesWin = function () {
    var w = el('div', 'sui-win sui-app hl-win ai-win ai-files');
    var side = el('div', 'hl-side lb-side');
    [['document-open-recent', 'Recent'], ['user-home', 'Home'], ['folder-documents', 'Documents', 1], ['folder-download', 'Downloads'], ['folder-pictures', 'Pictures'], ['folder-music', 'Music'], ['folder-videos', 'Videos'], ['user-trash', 'Trash'], ['network-workgroup', 'Network'], ['folder', 'Linux files']].forEach(function (r) { var d = el('div', 'hl-srow' + (r[2] ? ' sel' : '')); d.appendChild(icon(r[0] + '-symbolic')); d.appendChild(el('span', '', r[1])); side.appendChild(d); });
    side.appendChild(el('div', 'lb-dev', 'DEVICES'));
    var dk = el('div', 'hl-srow'); dk.appendChild(icon('drive-harddisk-symbolic')); dk.appendChild(el('span', '', 'Disks')); side.appendChild(dk);
    side.appendChild(el('div', 'lb-dev', 'ONLINE ACCOUNTS'));
    var cl = el('div', 'hl-srow'); cl.appendChild(icon('folder-cloud-symbolic')); cl.appendChild(el('span', '', 'Sinty Cloud')); var ej = icon('media-eject-symbolic'); ej.classList.add('ej'); cl.appendChild(ej); side.appendChild(cl);
    w.appendChild(side);
    var grid = el('div', 'ai-fgrid'), items = [], folders = {};
    DOCS.forEach(function (f) {
      var c = el('div', 'ai-fitem'), im = el('img'); im.alt = ''; im.src = f[2] === 'f' ? base + f[0] + '.svg' : base + '../formats/' + f[0] + '.svg';
      c.appendChild(im); c.appendChild(el('span', '', f[1])); grid.appendChild(c);
      if (f[2] === 'f') folders[f[1]] = c;
      items.push({ el: c, to: f[2] === 1 ? 'Invoices' : f[2] === 0 ? 'Contracts' : null });
    });
    w.appendChild(grid);
    var cnt = el('span', 'hl-count', '14 items'); w.appendChild(cnt);
    var bb = el('div', 'wr-bubs hl-bubs lb-bubs'); bb.appendChild(bub('sidebar-show'));
    var cr = el('span', 'sui-bub hl-crumb'); cr.appendChild(icon('go-home-symbolic')); cr.appendChild(el('span', 'ai-slash', '/')); cr.appendChild(el('span', '', 'Documents')); bb.appendChild(cr);
    ['system-search', 'view-grid', 'zoom-out', 'zoom-in', 'list-drag-handle', 'window-close'].forEach(function (n) { bb.appendChild(bub(n)); });
    w.appendChild(bb);
    var movers = items.filter(function (i) { return i.to; }), stay = items.filter(function (i) { return !i.to; });
    var reset = function () { items.forEach(function (i) { i.el.style.display = ''; i.el.style.transition = 'none'; i.el.style.transform = ''; i.el.style.opacity = ''; i.el.classList.remove('hit'); }); cnt.textContent = '14 items'; };
    var done = function () { movers.forEach(function (i) { i.el.style.display = 'none'; }); stay.forEach(function (i) { i.el.style.transition = 'none'; i.el.style.transform = ''; }); cnt.textContent = '8 items'; };
    var play = function () {
      reset();
      movers.forEach(function (m, k) {
        timersAi.push(setTimeout(function () {
          var a = m.el.getBoundingClientRect(), b = folders[m.to].getBoundingClientRect(), s = a.width ? m.el.offsetWidth / a.width : 1;
          m.el.style.transition = 'transform 0.6s cubic-bezier(0.5, 0, 0.3, 1), opacity 0.6s ease';
          m.el.style.transform = 'translate(' + ((b.left - a.left) * s).toFixed(1) + 'px, ' + ((b.top - a.top) * s).toFixed(1) + 'px) scale(0.3)';
          m.el.style.opacity = '0';
          timersAi.push(setTimeout(function () { var f = folders[m.to]; f.classList.remove('hit'); void f.offsetWidth; f.classList.add('hit'); }, 520));
        }, k * 260));
      });
      timersAi.push(setTimeout(function () {
        var before = stay.map(function (i) { return i.el.getBoundingClientRect(); });
        movers.forEach(function (i) { i.el.style.display = 'none'; });
        stay.forEach(function (i, k) {
          var a = i.el.getBoundingClientRect(), s = a.width ? i.el.offsetWidth / a.width : 1;
          i.el.style.transition = 'none';
          i.el.style.transform = 'translate(' + ((before[k].left - a.left) * s).toFixed(1) + 'px, ' + ((before[k].top - a.top) * s).toFixed(1) + 'px)';
          void i.el.offsetWidth;
          i.el.style.transition = 'transform 0.7s cubic-bezier(0.3, 1.25, 0.45, 1)';
          i.el.style.transform = '';
        });
        cnt.textContent = '8 items';
      }, movers.length * 260 + 750));
    };
    return { el: w, lift: function () { return Object.keys(folders).map(function (k) { return folders[k]; }); }, liftAt: 3600, reset: reset, play: play, done: done };
  };
  var aiWriteWin = function () {
    var wr = writeWin(), pg = wr.el.querySelector('.wr-page'), blocks = [].slice.call(pg.children);
    wr.el.classList.add('ai-win');
    requestAnimationFrame(function () { wr.tab(0); });
    return { el: wr.el, reset: function () { blocks.forEach(function (b) { b.classList.add('ai-pre'); b.style.transitionDelay = ''; }); }, play: function () { blocks.forEach(function (b, i) { b.style.transitionDelay = (i * 0.12).toFixed(2) + 's'; b.classList.remove('ai-pre'); }); }, done: function () { blocks.forEach(function (b) { b.style.transitionDelay = '0s'; b.classList.remove('ai-pre'); }); } };
  };
  var aiCalWin = function () {
    var w = heroCal(); w.classList.add('ai-win');
    var cell = w.querySelectorAll('.hl-cell')[21], ch = el('span', 'hl-ev o ai-new'); ch.appendChild(el('em', '', '15:00')); ch.appendChild(document.createTextNode('Dentist'));
    cell.querySelectorAll('.hl-ev').forEach(function (e) { if (/Dentist/.test(e.textContent)) e.remove(); });
    cell.appendChild(ch);
    return { el: w, lift: ch, liftAt: 1150, reset: function () { ch.classList.remove('on'); cell.classList.remove('ai-hot'); }, play: function () { timersAi.push(setTimeout(function () { ch.classList.add('on'); cell.classList.add('ai-hot'); }, 700)); }, done: function () { ch.classList.add('on'); cell.classList.add('ai-hot'); } };
  };
  SintyUI.aiWin = function (host, id) {
    var b = { write: aiWriteWin, notes: notesWin, calendar: aiCalWin, files: aiFilesWin }[id]();
    b.el.classList.add('ai-full');
    var api = stage(host, b.el, { fit: false, app: true });
    var st = api.el; st.style.position = 'absolute'; st.style.left = st.style.top = '0'; st.style.transformOrigin = '0 0';
    var fit = function () { zfit(st, host.clientWidth / 1260); };
    if (window.ResizeObserver) new ResizeObserver(fit).observe(host); FITS.push(fit); fit();
    var sync = function () { b.el.dataset.suiTheme = appThemeOf(); }; sync(); document.addEventListener('rc-theme', sync);
    b.reset();
    var lt = [], unlift = function () { lt.forEach(clearTimeout); lt = []; SintyUI.liftNode(host, null); };
    var lift = function (ms) { if (!b.lift) return; lt.push(setTimeout(function () { SintyUI.liftNode(host, typeof b.lift === 'function' ? b.lift() : b.lift, 0); }, ms)); lt.push(setTimeout(function () { SintyUI.liftNode(host, null); }, ms + 2600)); };
    return { reset: function () { timersAi.forEach(clearTimeout); timersAi = []; unlift(); b.reset(); }, play: function () { unlift(); b.play(); lift(b.liftAt || 1000); }, done: function () { timersAi.forEach(clearTimeout); timersAi = []; unlift(); b.done(); lift(200); } };
  };
  var bwHead = function (sketchBtn) {
    var h = el('div', 'bw-head'), bb = el('div', 'wr-bubs bw-bubs');
    bb.appendChild(bub('go-previous')); var fw = bub('go-next'); fw.classList.add('dim'); bb.appendChild(fw); bb.appendChild(bub('view-refresh'));
    var url = el('span', 'sui-bub bw-url'); url.appendChild(icon('computer-symbolic')); url.appendChild(el('span', 'u', '127.0.0.1'));
    var sk = icon('document-edit-symbolic'); sk.classList.add('sk'); url.appendChild(sk); url.appendChild(icon('starred-symbolic'));
    bb.appendChild(url); bb.appendChild(bub('list-drag-handle')); bb.appendChild(bub('window-close'));
    h.appendChild(bb);
    return { el: h, sk: sk };
  };
  var bwTabs = function (title, tiles) {
    var t = el('div', 'bw-tabs');
    if (tiles) t.appendChild(icon('sk-tiles-symbolic'));
    var tab = el('span', 'bw-tab'); tab.appendChild(icon('network-workgroup-symbolic')); tab.appendChild(el('span', '', title)); tab.appendChild(icon('window-close-symbolic'));
    t.appendChild(tab); t.appendChild(icon('list-add-symbolic'));
    return t;
  };
  var journal = function (narrow) {
    var p = el('div', 'bw-page bw-journal' + (narrow ? ' narrow' : ''));
    p.innerHTML = '<header><b>NORTHWIND <span>JOURNAL</span></b><nav><span>Harbour</span><span>Weather</span><span>Boats</span><span>Events</span></nav></header><article><p class="k">HARBOUR NOTES</p><h1>The night the lighthouse came back on</h1><p class="lede">After eleven dark winters, the old arch on Gull Point is lit again, and the fishing fleet is already planning its routes around it.</p><p class="by">By Ada Lindqvist, 12 November 2026, 6 min read</p><div class="hero"><i></i></div></article>';
    return p;
  };
  var findRect = function (root, text, base) {
    var w = document.createTreeWalker(root, NodeFilter.SHOW_TEXT), n;
    while ((n = w.nextNode())) {
      var i = n.data.indexOf(text);
      if (i < 0) continue;
      var r = document.createRange(); r.setStart(n, i); r.setEnd(n, i + text.length);
      var a = r.getBoundingClientRect(), b = base.getBoundingClientRect(), k = base.offsetWidth ? b.width / base.offsetWidth : 1;
      return { x: (a.left - b.left) / k, y: (a.top - b.top) / k, w: a.width / k, h: a.height / k };
    }
    return null;
  };
  var SK_TOOLS = ['sk-pen', 'singularity-markup-highlighter', 'sk-line', 'sk-arrow', 'sk-rect', 'sk-ellipse', 'insert-text', 'sk-eraser'];
  var SK_STATE = [null, [0, '#e01b24', 'Medium'], [1, '#f6d32d', 'Heavy'], [1, '#f6d32d', 'Heavy'], [5, '#e01b24', 'Bold'], [5, '#e01b24', 'Bold'], [3, '#e01b24', 'Bold'], [3, '#e01b24', 'Bold'], [0, '#e01b24', 'Bold'], [0, '#e01b24', 'Bold']];
  SintyUI.browserSketch = function (host) {
    var w = el('div', 'sui-win sui-app bw-win'), hd = bwHead(true);
    w.appendChild(hd.el); w.appendChild(bwTabs('Northwind Journal: Notes fr...'));
    var bar = el('div', 'bw-sk'), tools = SK_TOOLS.map(function (n) { var t = el('span', 'bw-tool'); t.appendChild(icon(n + '-symbolic')); bar.appendChild(t); return t; });
    var sw = el('i', 'bw-sw'); bar.appendChild(sw);
    var wd = el('span', 'bw-wd'); var wb = el('b', '', 'B'); var wt = el('span', '', 'Medium'); wd.appendChild(wb); wd.appendChild(wt); wd.appendChild(icon('pan-down-symbolic')); bar.appendChild(wd);
    ['edit-undo', 'edit-redo', 'gap', 'edit-copy', 'wr-download', 'sk-note', 'sk-check'].forEach(function (n) { if (n === 'gap') { bar.appendChild(el('span', 'gap')); return; } var t = el('span', 'bw-tool'); t.appendChild(icon(n + '-symbolic')); bar.appendChild(t); });
    w.appendChild(bar);
    var view = el('div', 'bw-view'), pg = journal(); view.appendChild(pg); w.appendChild(view);
    var ns = 'http://www.w3.org/2000/svg', svg = document.createElementNS(ns, 'svg'); svg.setAttribute('class', 'bw-ink'); pg.appendChild(svg);
    var api = stage(host, w, { fit: false, app: true });
    var st = api.el; st.style.position = 'absolute'; st.style.left = st.style.top = '0'; st.style.transformOrigin = '0 0';
    var fit = function () { zfit(st, host.clientWidth / 1200); };
    if (window.ResizeObserver) new ResizeObserver(fit).observe(host); FITS.push(fit); fit();
    var sync = function () { w.dataset.suiTheme = appThemeOf(); }; sync(); document.addEventListener('rc-theme', sync);
    var marks = null, cur = -1;
    var mk = function (d, cls) { var p = document.createElementNS(ns, 'path'); p.setAttribute('d', d); p.setAttribute('class', cls); svg.appendChild(p); return p; };
    var build = function () {
      if (marks) return marks;
      svg.setAttribute('width', pg.offsetWidth); svg.setAttribute('height', pg.offsetHeight);
      var a = findRect(pg, 'lighthouse came', pg), g = findRect(pg, 'Gull Point', pg), b = findRect(pg, 'back on', pg);
      if (!a || !g || !b) return null;
      var y = a.y + a.h * 0.62, x0 = a.x - 2, x1 = a.x + a.w + 6;
      var hl = mk('M' + x0 + ' ' + (y + 2) + ' C ' + (x0 + (x1 - x0) * 0.3) + ' ' + (y - 2) + ', ' + (x0 + (x1 - x0) * 0.7) + ' ' + (y + 3) + ', ' + x1 + ' ' + (y - 1), 'hl');
      var cx = g.x + g.w / 2, cy = g.y + g.h / 2 + 1, rx = g.w / 2 + 12, ry = g.h / 2 + 6, el1 = 'M' + (cx - rx * 0.2) + ' ' + (cy - ry);
      for (var t = 1; t <= 40; t++) { var an = -Math.PI / 2 - 0.2 - t / 40 * Math.PI * 2.08; el1 += ' L' + (cx + Math.cos(an) * rx * (1 + t * 0.002)).toFixed(1) + ' ' + (cy + Math.sin(an) * ry).toFixed(1); }
      var ell = mk(el1, 'ln');
      var ax = g.x + g.w + 6, ay = g.y + g.h + 8, bx = ax + 190, by = ay + 62;
      var arr = mk('M' + bx + ' ' + by + ' L' + ax + ' ' + ay, 'ln'), tip = mk('M' + (ax + 14) + ' ' + (ay - 2) + ' L' + ax + ' ' + ay + ' L' + (ax + 9) + ' ' + (ay + 11), 'ln');
      var uy = b.y + b.h + 2, ul = 'M' + b.x + ' ' + uy;
      for (var q = 1; q <= 14; q++) ul += ' Q ' + (b.x + (q - 0.5) * b.w / 14).toFixed(1) + ' ' + (uy + (q % 2 ? 4 : -4)) + ', ' + (b.x + q * b.w / 14).toFixed(1) + ' ' + uy;
      var und = mk(ul, 'ln thin');
      marks = [[3, hl, 0.8, 0], [5, ell, 0.9, 0], [7, arr, 0.6, 0], [7, tip, 0.25, 0.6], [9, und, 0.9, 0]];
      marks.forEach(function (m) { var L = m[1].getTotalLength(); m[1].style.strokeDasharray = L; m[1].style.strokeDashoffset = L; m[1].dataset.len = L; });
      return marks;
    };
    api.frame = function (k) {
      var s = SK_STATE[k];
      w.classList.toggle('sk-open', !!s); hd.sk.classList.toggle('on', !!s);
      if (s) { tools.forEach(function (t, i) { t.classList.toggle('on', i === s[0]); }); sw.style.background = s[1]; wt.textContent = s[2]; }
      var M = build();
      if (M) M.forEach(function (m) {
        var p = m[1], show = k >= m[0], anim = show && k === m[0] && cur === k - 1;
        p.style.transition = 'none';
        if (!show) { p.style.strokeDashoffset = p.dataset.len; return; }
        if (anim) { p.style.strokeDashoffset = p.dataset.len; void p.getBoundingClientRect(); p.style.transition = 'stroke-dashoffset ' + m[2] + 's cubic-bezier(0.5, 0, 0.4, 1) ' + m[3] + 's'; }
        p.style.strokeDashoffset = 0;
      });
      cur = k;
    };
    return api;
  };
  SintyUI.browserTiles = function (host) {
    var w = el('div', 'sui-win sui-app bw-win bw-tl'), hd = bwHead(false);
    w.appendChild(hd.el);
    var row = el('div', 'bw-row'), L = el('div', 'bw-tile'), R = el('div', 'bw-tile r');
    L.appendChild(bwTabs('Northwind Journal: Notes fr...', true)); var lv = el('div', 'bw-view'); lv.appendChild(journal(true)); L.appendChild(lv);
    R.appendChild(bwTabs('Gull Point Tides and Weather', true));
    var rv = el('div', 'bw-view'), tp = el('div', 'bw-page bw-tides');
    tp.innerHTML = '<header>GULL POINT TIDES</header><h2>Tonight at the point</h2><p class="sub">Friday 13 November, lamp lit at 17:42</p><div class="cards"><div><b>2.4 m</b><span>high water 19:58</span></div><div><b>14 kn</b><span>wind, north west</span></div><div><b>9 °C</b><span>clear, 22 km visibility</span></div></div><svg viewBox="0 0 526 120" class="tide"><path class="fill" d="M0 75 C 70 75, 90 0, 132 0 S 200 85, 263 85 S 350 0, 394 0 S 470 75, 526 75 V 120 H 0 Z"/><path class="line" d="M0 75 C 70 75, 90 0, 132 0 S 200 85, 263 85 S 350 0, 394 0 S 470 75, 526 75"/></svg><table><tr><th>TIME</th><th>TIDE</th><th>HEIGHT</th></tr><tr><td>01:47</td><td>Low</td><td>0.6 m</td></tr><tr><td>07:52</td><td>High</td><td>2.2 m</td></tr></table>';
    rv.appendChild(tp); R.appendChild(rv);
    row.appendChild(L); row.appendChild(R); w.appendChild(row);
    var api = stage(host, w, { fit: false, app: true });
    var st = api.el; st.style.position = 'absolute'; st.style.left = st.style.top = '0'; st.style.transformOrigin = '0 0';
    var fit = function () { zfit(st, host.clientWidth / 1200); };
    if (window.ResizeObserver) new ResizeObserver(fit).observe(host); FITS.push(fit); fit();
    var sync = function () { w.dataset.suiTheme = appThemeOf(); }; sync(); document.addEventListener('rc-theme', sync);
    var line = tp.querySelector('.line'), len = 0, tm = [];
    var play = function () {
      tm.forEach(clearTimeout); tm = [];
      w.classList.remove('split'); w.classList.add('still'); void w.offsetWidth; w.classList.remove('still');
      if (!len) len = line.getTotalLength();
      line.style.transition = 'none'; line.style.strokeDasharray = len; line.style.strokeDashoffset = len;
      tm.push(setTimeout(function () { w.classList.add('split'); }, 500));
      tm.push(setTimeout(function () { line.style.transition = 'stroke-dashoffset 1.6s cubic-bezier(0.45, 0, 0.3, 1)'; line.style.strokeDashoffset = 0; }, 1200));
    };
    if (window.IntersectionObserver) new IntersectionObserver(function (es) { if (es[0].isIntersecting) play(); }, { threshold: 0.5 }).observe(host);
    else w.classList.add('split');
    return api;
  };
  var zoomStage = function (host, node, W, o) {
    var api = stage(host, node, { fit: false, app: o && o.app });
    var st = api.el; st.style.position = 'absolute'; st.style.left = st.style.top = '0'; st.style.transformOrigin = '0 0';
    var fit = function () { zfit(st, host.clientWidth / W); };
    if (window.ResizeObserver) new ResizeObserver(fit).observe(host); FITS.push(fit); fit();
    return api;
  };
  var onSeen = function (host, fn, th) {
    if (!window.IntersectionObserver) { fn(); return; }
    var was = false;
    new IntersectionObserver(function (es) { var v = es[0].isIntersecting; if (v && !was) fn(); was = v; }, { threshold: th || 0.5 }).observe(host);
  };
  var themed = function (n) { var s = function () { n.dataset.suiTheme = appThemeOf(); }; s(); document.addEventListener('rc-theme', s); };
  var accPanel = function () {
    var p = el('div', 'sui-panel ac-set'), head = el('div', 'sui-head'); head.appendChild(icon('go-previous-symbolic')); head.appendChild(el('h4', '', 'Sinty Cloud')); p.appendChild(head);
    var id = el('div', 'ac-id'); id.appendChild(img('acc-owncloud.svg')); var t = el('div', ''); t.appendChild(el('b', '', 'Sinty Cloud')); t.appendChild(el('small', '', 'ownCloud, tester')); id.appendChild(t); p.appendChild(id);
    var g = el('div', 'sui-group'), gh = el('div', 'sui-ghead'); gh.appendChild(el('strong', '', 'Use This Account For')); gh.appendChild(el('span', '', 'Switched off items disappear from the apps; their offline copies stay until the account is removed.')); g.appendChild(gh);
    var sws = [['x-office-calendar', 'Calendar', 'In Calendar and the panel'], ['x-office-address-book', 'Contacts', 'In Contacts'], ['object-select', 'Tasks', 'In Tasks'], ['network-workgroup', 'Files', 'In Files and the office apps']].map(function (r) {
      var row = el('div', 'sui-row'); row.appendChild(icon(r[0] + '-symbolic')); var tx = el('div', 'sui-rtext'); tx.appendChild(el('b', '', r[1])); tx.appendChild(el('small', '', r[2])); row.appendChild(tx); var sw = el('span', 'sui-switch'); row.appendChild(sw); g.appendChild(row); return sw;
    });
    p.appendChild(g);
    var g2 = el('div', 'sui-group'), gh2 = el('div', 'sui-ghead'); gh2.appendChild(el('strong', '', 'Connection')); g2.appendChild(gh2);
    [['Name', 'Sinty Cloud'], ['Signed In As', 'tester']].forEach(function (r) { var row = el('div', 'sui-row'), tx = el('div', 'sui-rtext'); tx.appendChild(el('b', '', r[0])); tx.appendChild(el('small', '', r[1])); row.appendChild(tx); g2.appendChild(row); });
    p.appendChild(g2);
    return { el: p, sws: sws };
  };
  SintyUI.accHero = function (host) {
    var api = SintyUI.desk(host, { width: 1440, height: 705, fit: false, menu: ['Calendar', 'File', 'Edit', 'View', 'Go', 'Help', 'Window'], clock: ['Fri, Nov 13', '10:06'] });
    var desk = api.desk; desk.classList.add('ac-desk');
    var cal = heroCal(); cal.classList.add('ac-cal'); desk.appendChild(cal); themed(cal);
    var pn = accPanel(); desk.appendChild(pn.el);
    zoomDesk(host, api, 1440, 705, { zoom: 1, x: 0, y: 0 });
    var cloud = cal.querySelectorAll('.hl-cgrp')[1], evs = [].slice.call(cal.querySelectorAll('.hl-ev')), tm = [];
    var reset = function () { tm.forEach(clearTimeout); tm = []; SintyUI.liftNode(desk, null); pn.sws.forEach(function (s) { s.classList.remove('on'); }); cloud.classList.add('ac-off'); evs.forEach(function (e, i) { e.classList.toggle('ac-off', i % 3 !== 0); e.style.transitionDelay = (i % 7 * 0.03).toFixed(2) + 's'; }); pn.el.classList.add('ac-in'); };
    var play = function () {
      reset(); void pn.el.offsetWidth; pn.el.classList.remove('ac-in');
      pn.sws.forEach(function (s, i) { tm.push(setTimeout(function () { s.classList.add('on'); if (i === 0) { cloud.classList.remove('ac-off'); evs.forEach(function (e) { e.classList.remove('ac-off'); }); } }, 900 + i * 380)); });
      var end = 900 + pn.sws.length * 380;
      tm.push(setTimeout(function () { SintyUI.liftNode(desk, cloud, 0); }, end + 300));
      tm.push(setTimeout(function () { SintyUI.liftNode(desk, null); }, end + 2900));
    };
    onSeen(host, play, 0.4);
    return api;
  };
  var CONTACTS = [['B', 'Marco Bianchi', 'Northwind Studio', '#a0522d'], ['C', 'Giulia Conti', 'Lumen Design', '#9141ac'], ['E', 'Chiara Esposito', 'Seaside Clinic', '#e01b24'], ['F', 'Luca Ferrari', 'Ferrari Legal', '#2190a4'], ['G', 'Paolo Gallo', 'Gallo Bikes', '#e62d42'], ['', 'Davide Greco', 'Northwind Studio', '#3584e4'], ['L', 'Marta Lombardi', 'City Library', '#ed5b00'], ['M', 'Sofia Moretti', 'Atelier Moretti', '#c88800']];
  var sideRow = function (ic, t, n, sel) { var r = el('div', 'ac-srow' + (sel ? ' sel' : '')); r.appendChild(icon(ic + '-symbolic')); r.appendChild(el('span', '', t)); if (n != null) r.appendChild(el('em', '', String(n))); return r; };
  var ACC_CARDS = {
    cal: function () {
      var w = heroCal(); w.classList.add('ac-cardwin', 'ac-calc');
      var cloud = w.querySelectorAll('.hl-cgrp')[1], sws = [].slice.call(cloud.querySelectorAll('.sui-switch'));
      return { el: w, W: 290, lift: cloud, liftAt: 500 + sws.length * 320 + 300, reset: function () { sws.forEach(function (s) { s.classList.remove('on'); }); }, play: function (tm) { sws.forEach(function (s, i) { tm.push(setTimeout(function () { s.classList.add('on'); }, 500 + i * 320)); }); } };
    },
    contacts: function () {
      var w = el('div', 'sui-win sui-app ac-cardwin ac-app'), side = el('div', 'ac-side');
      side.appendChild(sideRow('system-users', 'All Contacts', 22)); side.appendChild(sideRow('starred', 'Favorites', 0));
      side.appendChild(el('div', 'ac-sh', 'ADDRESS BOOKS')); side.appendChild(sideRow('computer', 'On This Computer', 12));
      side.appendChild(el('div', 'ac-sh', 'SINTY CLOUD')); side.appendChild(sideRow('folder-cloud', 'Contacts', 10, 1)); side.appendChild(sideRow('list-add', 'Add Online Account'));
      w.appendChild(side);
      var list = el('div', 'ac-list'), rows = [];
      CONTACTS.forEach(function (c, i) {
        if (c[0]) list.appendChild(el('div', 'ac-letter', c[0]));
        var r = el('div', 'ac-person' + (i === 0 ? ' sel' : '')), av = el('i', '', c[1].split(' ').map(function (x) { return x[0]; }).join('')); av.style.background = c[3]; r.appendChild(av);
        var t = el('div', ''); t.appendChild(el('b', '', c[1])); t.appendChild(el('small', '', c[2])); r.appendChild(t); list.appendChild(r); rows.push(r);
      });
      w.appendChild(list);
      return { el: w, reset: function () { rows.forEach(function (r) { r.classList.add('ac-pre'); }); }, play: function (tm) { rows.forEach(function (r, i) { tm.push(setTimeout(function () { r.classList.remove('ac-pre'); }, 300 + i * 90)); }); } };
    },
    tasks: function () {
      var w = el('div', 'sui-win sui-app ac-cardwin ac-app'), side = el('div', 'ac-side');
      side.appendChild(sideRow('x-office-calendar', 'Today', 5)); side.appendChild(sideRow('alarm', 'Upcoming', 10));
      side.appendChild(el('div', 'ac-sh', 'LISTS')); side.appendChild(sideRow('view-list', 'Inbox', 2)); side.appendChild(sideRow('view-list', 'Work', 4)); side.appendChild(sideRow('view-list', 'Home', 3)); side.appendChild(sideRow('list-add', 'New List'));
      side.appendChild(el('div', 'ac-sh', 'SINTY CLOUD')); side.appendChild(sideRow('folder-cloud', 'Family', 1)); side.appendChild(sideRow('folder-cloud', 'Personal', 2)); side.appendChild(sideRow('folder-cloud', 'Work', 4, 1));
      var tr = sideRow('user-trash', 'Trash'); tr.classList.add('end'); side.appendChild(tr);
      w.appendChild(side);
      var main = el('div', 'ac-tmain'); main.appendChild(el('h3', '', 'Work')); main.appendChild(el('small', 'ac-tsub', '4 to do'));
      var sy = el('div', 'ac-sync'); sy.appendChild(el('span', '', 'Synced with Sinty Cloud')); var sb = el('b', '', 'Sync Now'); sy.appendChild(sb); main.appendChild(sy);
      var add = el('div', 'ac-add'); add.appendChild(icon('list-add-symbolic')); add.appendChild(el('span', '', 'Add a task, like: Call Anna tomorrow')); main.appendChild(add);
      var rows = [['Plan the Lisbon offsite', 'Thursday'], ['Review the launch keynote', 'Today', 1], ['Send the Q4 budget to Anna', 'Sunday'], ['Update the release notes', 'Tomorrow']].map(function (t) { var r = el('div', 'ac-task'); r.appendChild(el('i')); var d = el('div', ''); d.appendChild(el('b', '', t[0])); d.appendChild(el('small', t[2] ? 'today' : '', t[1])); r.appendChild(d); main.appendChild(r); return r; });
      w.appendChild(main);
      return { el: w, lift: sb, liftAt: 150, reset: function () { sb.classList.remove('press'); rows.forEach(function (r) { r.classList.add('ac-pre'); }); }, play: function (tm) { tm.push(setTimeout(function () { sb.classList.add('press'); }, 400)); tm.push(setTimeout(function () { sb.classList.remove('press'); }, 600)); rows.forEach(function (r, i) { tm.push(setTimeout(function () { r.classList.remove('ac-pre'); }, 750 + i * 140)); }); } };
    },
    files: function () {
      var w = el('div', 'sui-win sui-app hl-win ac-cardwin ac-filesc'), side = el('div', 'hl-side lb-side');
      [['document-open-recent', 'Recent'], ['user-home', 'Home'], ['folder-documents', 'Documents'], ['folder-download', 'Downloads'], ['folder-pictures', 'Pictures'], ['folder-music', 'Music'], ['folder-videos', 'Videos'], ['user-trash', 'Trash'], ['network-workgroup', 'Network'], ['folder', 'Linux files']].forEach(function (r) { var d = el('div', 'hl-srow'); d.appendChild(icon(r[0] + '-symbolic')); d.appendChild(el('span', '', r[1])); side.appendChild(d); });
      side.appendChild(el('div', 'lb-dev', 'DEVICES')); var dk = el('div', 'hl-srow'); dk.appendChild(icon('drive-harddisk-symbolic')); dk.appendChild(el('span', '', 'Disks')); side.appendChild(dk);
      side.appendChild(el('div', 'lb-dev', 'ONLINE ACCOUNTS')); var cl = el('div', 'hl-srow ac-cl'); cl.appendChild(icon('folder-cloud-symbolic')); cl.appendChild(el('span', '', 'Sinty Cloud')); var ej = icon('media-eject-symbolic'); ej.classList.add('ej'); cl.appendChild(ej); side.appendChild(cl);
      w.appendChild(side);
      var grid = el('div', 'ac-fgrid'), its = [['c-folder-pictures', 'Photos'], ['c-folder', 'Projects'], ['c-folder-documents', 'Shared']].map(function (f) { var c = el('div', 'ai-fitem'); c.appendChild(img(f[0] + '.svg')); c.appendChild(el('span', '', f[1])); grid.appendChild(c); return c; });
      w.appendChild(grid);
      return { el: w, lift: cl, liftAt: 250, reset: function () { cl.classList.remove('sel'); its.forEach(function (c) { c.classList.add('ac-pre'); }); }, play: function (tm) { tm.push(setTimeout(function () { cl.classList.add('sel'); }, 500)); its.forEach(function (c, i) { tm.push(setTimeout(function () { c.classList.remove('ac-pre'); }, 850 + i * 140)); }); } };
    },
    music: function () {
      var w = el('div', 'sui-win sui-app ac-cardwin ac-music');
      var art = el('div', 'ac-art'); art.appendChild(el('i', 'a')); art.appendChild(el('i', 'b')); art.appendChild(el('i', 'c'));
      var lab = el('div', 'ac-artl'); lab.appendChild(el('small', '', 'LUNA VALE')); lab.appendChild(el('b', '', 'Glass Horizons')); art.appendChild(lab); w.appendChild(art);
      w.appendChild(el('h3', '', 'Slow Satellites')); w.appendChild(el('p', 'ac-by', 'Luna Vale')); w.appendChild(el('p', 'ac-alb', 'Glass Horizons'));
      var pr = el('div', 'ac-prog'), t0 = el('span', '', '2:21'), tr = el('span', 'ac-tr'), fill = el('i'), knob = el('b'); tr.appendChild(fill); tr.appendChild(knob); pr.appendChild(t0); pr.appendChild(tr); pr.appendChild(el('span', '', '7:11')); w.appendChild(pr);
      var ct = el('div', 'ac-ctl'); ['media-playlist-shuffle', 'media-skip-backward', 'media-playback-pause', 'media-skip-forward', 'media-playlist-repeat', 'view-list'].forEach(function (n, i) { var b = el('span', i === 2 ? 'play' : ''); b.appendChild(icon(n + '-symbolic')); ct.appendChild(b); }); w.appendChild(ct);
      var vo = el('div', 'ac-vol'); vo.appendChild(icon('audio-volume-low-symbolic')); var vt = el('span', 'ac-tr'); vt.appendChild(el('i')); vt.appendChild(el('b')); vo.appendChild(vt); vo.appendChild(icon('audio-volume-high-symbolic')); w.appendChild(vo);
      var sec = 141, iv = 0;
      var draw = function () { var p = sec / 431 * 100; fill.style.width = p + '%'; knob.style.left = p + '%'; t0.textContent = Math.floor(sec / 60) + ':' + ('0' + sec % 60).slice(-2); };
      draw();
      return { el: w, reset: function () { clearInterval(iv); sec = 141; draw(); }, play: function () { clearInterval(iv); iv = setInterval(function () { sec = sec < 431 ? sec + 1 : 0; draw(); }, 1000); } };
    }
  };
  SintyUI.accCard = function (host, id) {
    var b = ACC_CARDS[id](), tm = [];
    zoomStage(host, b.el, b.W || 420, { app: true }); themed(b.el);
    b.reset();
    onSeen(host, function () {
      tm.forEach(clearTimeout); tm = []; SintyUI.liftNode(host, null); b.reset(); void b.el.offsetWidth; b.play(tm);
      if (b.lift) { tm.push(setTimeout(function () { SintyUI.liftNode(host, b.lift, 0); }, b.liftAt)); tm.push(setTimeout(function () { SintyUI.liftNode(host, null); }, b.liftAt + 2600)); }
    }, 0.4);
  };
  var offDesk = function (host, menu, app, win) {
    var api = SintyUI.desk(host, { width: 1440, height: 900, fit: false, threshold: 0, menu: menu, clock: ['Fri, Nov 13', '15:09'], dock: ['notes', 'files', 'store', 'calendar', 'edit', 'leafs', 'calculator', app] });
    var desk = api.desk; desk.classList.add('of-desk');
    win.classList.add('of-win'); desk.insertBefore(win, desk.querySelector('.sui-dock')); themed(win);
    desk.classList.add('of-solo');
    var cs = getComputedStyle(win), g = [parseFloat(cs.left), parseFloat(cs.top), parseFloat(cs.width), parseFloat(cs.height)];
    if (g.some(isNaN) || !g[2] || !g[3]) g = [0, 34, 1440, 762];
    host.dataset.solo = g.join(',');
    win.style.left = win.style.top = '0'; win.style.width = '1440px'; win.style.height = '900px'; win.style.borderRadius = '0';
    desk.querySelectorAll('.sui-dock img').forEach(function (im) { if (im.src.indexOf('/' + app + '.svg') > 0) im.classList.add('run'); });
    zoomDesk(host, api, 1440, 900, { zoom: 1, x: 0, y: 0 });
    return api;
  };
  var segInd = function (seg, i) {
    var ss = seg.querySelectorAll('span'), t = ss[i], ind = seg.querySelector('.sui-sseg-ind');
    ss.forEach(function (s, j) { s.classList.toggle('on', j === i); });
    if (t && ind) { if (ind.style.left && ind.style.left !== t.offsetLeft + 'px') { ind.classList.remove('mv'); void ind.offsetWidth; ind.classList.add('mv'); } ind.style.left = t.offsetLeft + 'px'; ind.style.width = t.offsetWidth + 'px'; }
  };
  var mkSeg = function (cls, items, on) { var seg = el('span', 'sui-bub sui-sseg ' + cls); seg.appendChild(el('i', 'sui-sseg-ind')); items.forEach(function (t, i) { seg.appendChild(el('span', i === on ? 'on' : '', t)); }); return seg; };
  var typeInto = function (node, text, ms, tm) { node.textContent = ''; for (var i = 1; i <= text.length; i++) (function (k) { tm.push(setTimeout(function () { node.textContent = text.slice(0, k); }, k * ms)); })(i); };
  var REVIEW = [['tool', 'wr-spell', 'Spelling'], ['tool', 'accessories-dictionary'], ['tool', 'document-properties'], ['tool', 'wr-flag'], ['tool', 'preferences-desktop-locale'], '|', ['tool', 'view-continuous'], ['tool', 'audio-input-microphone'], ['tool', 'wr-sigma'], '|', ['tool', 'wr-comment', 'Comment'], ['tool', 'go-up'], ['tool', 'go-down'], ['tool', 'edit-undo', '', 1], '|', ['tool', 'wr-break', 'Track Changes', 0, 'tc'], ['dd', 'All Markup', 120], ['tool', 'object-select', 'Accept', 1], ['tool', 'window-close', 'Reject', 1]];
  var OFFICE = {};
  OFFICE.write = function (host) {
    var wr = writeWin(), w = wr.el, tm = [];
    w.classList.add('of-wr');
    var ribs = w.querySelector('.wr-ribs'), rv = buildRibbon(REVIEW); rv.classList.add('wr-review'); ribs.insertBefore(rv, ribs.querySelector('.wr-more'));
    var allR = [].slice.call(ribs.querySelectorAll('.wr-rib')), tabMap = [0, 1, 2, -1, 3];
    var seg = w.querySelector('.wr-seg');
    var tab = function (i) { segInd(seg, i); allR.forEach(function (r, j) { r.classList.toggle('on', j === tabMap[i]); }); };
    var pg = w.querySelector('.wr-page'), sp = pg.querySelectorAll('p')[1];
    sp.innerHTML = sp.innerHTML.replace('steady', '<span class="of-ins">strong</span><span class="of-del">steady</span>').replace('18%', '<span class="of-cm">18%</span>');
    var bar = el('i', 'of-cbar'); sp.appendChild(bar);
    var note = el('div', 'of-note'); note.appendChild(el('b', '', 'Tester')); var nt = el('span', '', ''); note.appendChild(nt); w.appendChild(note);
    var line = el('i', 'of-nline'); w.appendChild(line);
    var stx = w.querySelector('.wr-status'), tcs = el('span', 'of-tcs', 'Track Changes: On'); stx.insertBefore(tcs, stx.querySelector('b'));
    var side = el('div', 'of-side'), sseg = mkSeg('of-sseg', ['Outline', 'Pages', 'Comments', 'Changes'], 2); side.appendChild(sseg);
    var pc = el('div', 'of-pane of-pc'), card = el('div', 'of-ccard'), ch = el('div', 'of-chead'); ch.appendChild(el('b', '', 'Tester')); ch.appendChild(el('small', '', '2026-11-13')); card.appendChild(ch);
    var ctext = el('p', '', 'Empty comment'); card.appendChild(ctext); var cb = el('div', 'of-cbtn'); cb.appendChild(el('span', '', 'Reply')); cb.appendChild(el('span', '', 'Resolve')); cb.appendChild(icon('user-trash-symbolic')); card.appendChild(cb); pc.appendChild(card);
    var pf = el('div', 'of-pfoot'); pf.appendChild(el('span', '', 'New Comment')); pf.appendChild(icon('go-up-symbolic')); pf.appendChild(icon('go-down-symbolic')); pc.appendChild(pf); side.appendChild(pc);
    var pv = el('div', 'of-pane of-pv'); pv.appendChild(el('p', 'of-sum', '1 insertions, 1 deletions, 0 formatting changes'));
    [['Inserted: strong'], ['Deleted: steady']].forEach(function (r) { var e = el('div', 'of-chg'), h = el('div', 'of-chead'); h.appendChild(el('b', '', 'Tester')); h.appendChild(el('small', '', '2026-11-13 20:09')); h.appendChild(icon('object-select-symbolic')); h.appendChild(icon('edit-undo-symbolic')); e.appendChild(h); e.appendChild(el('p', '', r[0])); pv.appendChild(e); });
    var pf2 = el('div', 'of-pfoot'); pf2.appendChild(el('span', '', 'Accept All')); pf2.appendChild(el('span', '', 'Reject All')); pf2.appendChild(icon('go-up-symbolic')); pf2.appendChild(icon('go-down-symbolic')); pv.appendChild(pf2); side.appendChild(pv);
    var pe = el('div', 'of-pane of-pe'); pe.appendChild(img('../formats/x-office-document.svg')); pe.appendChild(el('h3', '', 'Changes')); pe.appendChild(el('p', '', 'Track Changes is on. Your edits will be listed here.'));
    var tcc = el('div', 'of-tcc'); tcc.appendChild(img('../formats/x-office-document.svg')); var tt = el('div', ''); tt.appendChild(el('b', '', 'Track Changes')); tt.appendChild(el('small', '', 'Turn off recording of edits (Ctrl+Shift+E)')); tcc.appendChild(tt); tcc.appendChild(icon('go-next-symbolic')); pe.appendChild(tcc); side.appendChild(pe);
    w.appendChild(side);
    var dlg = el('div', 'of-dlg'); dlg.appendChild(el('h4', '', 'Edit Comment')); var ta = el('div', 'of-ta'); var tat = el('span', ''); ta.appendChild(tat); ta.appendChild(el('i', 'of-car')); dlg.appendChild(ta);
    var db = el('div', 'of-dbtn'); db.appendChild(el('span', '', 'Cancel')); db.appendChild(el('span', 'ok', 'Save')); dlg.appendChild(db); w.appendChild(dlg);
    var toast = el('div', 'of-toast'); toast.appendChild(el('span', '', '2 changes resolved')); toast.appendChild(icon('window-close-symbolic')); w.appendChild(toast);
    var api = offDesk(host, ['Write', 'File', 'Edit', 'View', 'Insert', 'Format', 'Table', 'References', 'Review', 'Mailings', 'Tools', 'Help', 'Window'], 'write', w);
    var Q = 'Can we add the Q2 figure for comparison?';
    api.frame = function (f) {
      tm.forEach(clearTimeout); tm = [];
      tab(f === 0 ? 0 : 4);
      w.classList.toggle('tc', f >= 1 && f < 5); w.classList.toggle('done', f >= 5);
      w.classList.toggle('side', f >= 2); w.classList.toggle('cm', f >= 2);
      rv.querySelector('.tc').classList.toggle('on', f >= 1);
      segInd(sseg, f >= 4 ? 3 : 2);
      pc.classList.toggle('on', f === 2 || f === 3); pv.classList.toggle('on', f === 4); pe.classList.toggle('on', f >= 5);
      ctext.textContent = f === 2 ? 'Empty comment' : Q;
      card.classList.toggle('edit', f === 2);
      nt.textContent = f >= 3 ? 'Can we add' : '';
      dlg.classList.toggle('on', f === 2);
      if (f === 2) typeInto(tat, Q, 38, tm); else tat.textContent = Q;
      toast.classList.toggle('on', f >= 5);
      requestAnimationFrame(function () { segInd(sseg, f >= 4 ? 3 : 2); });
    };
    api.frame(0);
    return api;
  };
  var SS_ROWS = [['Month', 'Revenue', 'Costs', 'Profit', 'Customers'], ['January', 100367, 56547, 43820, 3911], ['February', 104254, 58560, 45694, 3140], ['March', 107808, 72159, 35649, 3220], ['April', 110321, 68373, 41948, 3666], ['May', 116585, 76653, 39932, 3636], ['June', 119250, 79965, 39285, 3633], ['July', 126169, 72565, 53604, 3734], ['August', 129623, 85907, 43716, 3862], ['September', 131593, 82740, 48853, 3894]];
  var SS_COLORS = ['#3584e4', '#f66151', '#26a269', '#f5a00f', '#e66db1', '#1f8a1f', '#5a3fc0', '#e01b24', '#2a7ae2'];
  var SS_TYPES = ['Column', 'Stacked Column', '100% Stacked Column', 'Bar', 'Stacked Bar', '100% Stacked Bar', 'Line with Markers', 'Line', 'Stacked Line', 'Area', 'Stacked Area', '100% Stacked Area', 'Pie', 'Doughnut', 'Scatter', 'Scatter with Lines', 'Bubble', 'Radar', 'Filled Radar', 'Stock', 'Combo', 'Histogram', 'Pareto', 'Box and Whisker', 'Waterfall', 'Funnel'];
  var SS_INSERT = [['tool', 'ss-pivot', 'PivotTable', 1], ['tool', 'wr-table', 'Table'], '|', ['tool', 'ss-pic', 'Picture'], ['tool', 'wr-shape', 'Shapes', 1], ['tool', 'ss-wordart'], ['tool', 'ss-org'], '|', ['tool', 'ss-bars', 'Chart'], ['tool', 'ss-spark', '', 1], '|', ['tool', 'insert-link'], ['tool', 'wr-comment'], ['tool', 'ss-note'], '|', ['tool', 'ss-fx'], ['tool', 'x-office-calendar', '', 1], ['tool', 'list-add']];
  var ssChart = function (type, W, H, mini) {
    var ns = 'http://www.w3.org/2000/svg', svg = document.createElementNS(ns, 'svg');
    svg.setAttribute('viewBox', '0 0 ' + W + ' ' + H); svg.setAttribute('class', 'ss-chart ss-' + type);
    var mk = function (t, a, txt) { var e = document.createElementNS(ns, t); Object.keys(a).forEach(function (k) { e.setAttribute(k, a[k]); }); if (txt != null) e.textContent = txt; svg.appendChild(e); return e; };
    var vals = SS_ROWS.slice(1).map(function (r) { return r[1]; }), names = SS_ROWS.slice(1).map(function (r) { return r[0]; });
    var fs = mini ? 7 : 10;
    if (type === 'doughnut') {
      var cx = W * 0.42, cy = H / 2, R = H * 0.44, r = R * 0.52, tot = vals.reduce(function (a, b) { return a + b; }, 0), a0 = -Math.PI / 2;
      vals.forEach(function (v, i) {
        var a1 = a0 + v / tot * Math.PI * 2, p = function (a, rr) { return (cx + Math.cos(a) * rr).toFixed(1) + ' ' + (cy + Math.sin(a) * rr).toFixed(1); };
        var s = mk('path', { d: 'M' + p(a0, R) + ' A' + R + ' ' + R + ' 0 0 1 ' + p(a1, R) + ' L' + p(a1, r) + ' A' + r + ' ' + r + ' 0 0 0 ' + p(a0, r) + 'Z', fill: SS_COLORS[i], class: 'seg' });
        s.style.setProperty('--k', i); a0 = a1;
        var ly = H / 2 - 50 + i * 12.5; mk('rect', { x: W * 0.83, y: ly - 4, width: 6, height: 6, fill: SS_COLORS[i] }); mk('text', { x: W * 0.83 + 10, y: ly + 2, 'font-size': 8.5, class: 'lg' }, names[i]);
      });
      return svg;
    }
    if (type === 'radar') {
      var rx = W / 2, ry = H / 2 + (mini ? 2 : 6), RR = H * (mini ? 0.36 : 0.38), max = 150000, ang = function (i) { return -Math.PI / 2 + i / 9 * Math.PI * 2; };
      [1, 2 / 3, 1 / 3].forEach(function (k) { var d = ''; for (var i = 0; i < 9; i++) d += (i ? 'L' : 'M') + (rx + Math.cos(ang(i)) * RR * k).toFixed(1) + ' ' + (ry + Math.sin(ang(i)) * RR * k).toFixed(1); mk('path', { d: d + 'Z', class: 'grid' }); });
      for (var i = 0; i < 9; i++) { mk('line', { x1: rx, y1: ry, x2: (rx + Math.cos(ang(i)) * RR).toFixed(1), y2: (ry + Math.sin(ang(i)) * RR).toFixed(1), class: 'grid' }); var lx = rx + Math.cos(ang(i)) * (RR + (mini ? 16 : 26)), lyy = ry + Math.sin(ang(i)) * (RR + (mini ? 12 : 22)); mk('text', { x: lx.toFixed(1), y: (lyy + 3).toFixed(1), 'font-size': fs, 'text-anchor': 'middle', class: 'lb' }, names[i]); }
      ['0', '50K', '100K', '150K'].forEach(function (t, k) { mk('text', { x: rx + 3, y: ry - RR * k / 3 + 3, 'font-size': fs * 0.8, class: 'lb' }, t); });
      var d2 = ''; vals.forEach(function (v, i) { d2 += (i ? 'L' : 'M') + (rx + Math.cos(ang(i)) * RR * v / max).toFixed(1) + ' ' + (ry + Math.sin(ang(i)) * RR * v / max).toFixed(1); });
      var poly = mk('path', { d: d2 + 'Z', class: 'ln' }); poly.style.transformOrigin = rx + 'px ' + ry + 'px';
      return svg;
    }
    var x0 = 50, x1 = W - 14, y0 = 20, y1 = H - 38, lo = type === 'line' ? 100000 : 0, hi = type === 'line' ? 140000 : 150000, step = type === 'line' ? 10000 : 50000;
    var Y = function (v) { return y1 - (v - lo) / (hi - lo) * (y1 - y0); }, sw = (x1 - x0) / 9, X = function (i) { return x0 + sw * (i + 0.5); };
    for (var g = lo; g <= hi; g += step) { mk('line', { x1: x0, x2: x1, y1: Y(g), y2: Y(g), class: 'grid' }); mk('text', { x: x0 - 8, y: Y(g) + 3, 'font-size': fs * 0.85, 'text-anchor': 'end', class: 'lb' }, g ? (g / 1000) + 'K' : '0'); }
    names.forEach(function (n, i) { mk('text', { x: X(i), y: y1 + 16, 'font-size': fs * 0.85, 'text-anchor': 'middle', class: 'lb' }, n.length > 8 ? n.slice(0, 6) + '...' : n); });
    if (type === 'column') vals.forEach(function (v, i) { var b = mk('rect', { x: X(i) - 12.5, y: Y(v), width: 25, height: y1 - Y(v), rx: 1.5, class: 'bar' }); b.style.setProperty('--k', i); b.style.transformOrigin = '0 ' + y1 + 'px'; });
    else {
      var d = vals.map(function (v, i) { return (i ? 'L' : 'M') + X(i).toFixed(1) + ' ' + Y(v).toFixed(1); }).join(' ');
      if (type === 'area') { var ar = mk('path', { d: d + ' L' + X(8).toFixed(1) + ' ' + y1 + ' L' + X(0).toFixed(1) + ' ' + y1 + 'Z', class: 'area' }); ar.style.transformOrigin = '0 ' + y1 + 'px'; mk('path', { d: d, class: 'ln edge' }); }
      else { mk('path', { d: d, class: 'ln' }); vals.forEach(function (v, i) { var c = mk('circle', { cx: X(i), cy: Y(v), r: 2.6, class: 'dot' }); c.style.setProperty('--k', i); }); }
    }
    return svg;
  };
  OFFICE.spreadsheet = function (host) {
    var w = el('div', 'sui-win sui-app wr-win ss-win of-float'), tm = [];
    var head = el('div', 'wr-head'); w.appendChild(head);
    var bubs = el('div', 'wr-bubs'); bubs.appendChild(bub('go-previous'));
    var seg = mkSeg('wr-seg', ['Home', 'Insert', 'Page Layout', 'Formulas', 'Data', 'Review', 'View'], 1); bubs.appendChild(seg);
    ['folder-open', 'wr-download', 'singularity-share', 'edit-undo', 'edit-redo', 'system-search', 'list-drag-handle', 'window-close'].forEach(function (n, i) { var b = bub(n); if (i >= 2 && i <= 4) b.classList.add('dim'); bubs.appendChild(b); });
    w.appendChild(bubs);
    var ribs = el('div', 'wr-ribs'), rb = buildRibbon(SS_INSERT); rb.classList.add('on', 'ss-rib'); ribs.appendChild(rb); w.appendChild(ribs);
    var fb = el('div', 'ss-fbar'), nb = el('span', 'ss-name'), nbt = el('span', '', 'B11'); nb.appendChild(nbt); nb.appendChild(icon('pan-down-symbolic')); fb.appendChild(nb);
    fb.appendChild(icon('window-close-symbolic')); fb.appendChild(icon('object-select-symbolic')); fb.appendChild(icon('ss-fx-symbolic'));
    var fin = el('span', 'ss-fin'); fb.appendChild(fin); w.appendChild(fb);
    var grid = el('div', 'ss-grid'), cells = {}, rowH = [], colH = [];
    var corner = el('i', 'ss-corner'); grid.appendChild(corner);
    var CX = function (c) { return 54 + c * 101; }, RY = function (r) { return 28 + (r - 1) * 27; };
    for (var c = 0; c < 12; c++) { var h = el('span', 'ss-ch', 'ABCDEFGHIJKL'[c]); h.style.left = CX(c) + 'px'; grid.appendChild(h); colH.push(h); }
    for (var r = 1; r <= 20; r++) {
      var rh = el('span', 'ss-rh', String(r)); rh.style.top = RY(r) + 'px'; grid.appendChild(rh); rowH.push(rh);
      var line = el('i', 'ss-hl'); line.style.top = (RY(r) + 27) + 'px'; grid.appendChild(line);
    }
    for (var c2 = 0; c2 <= 12; c2++) { var vl = el('i', 'ss-vl'); vl.style.left = CX(c2) + 'px'; grid.appendChild(vl); }
    var cell = function (cc, rr, v) { var d = el('span', 'ss-c' + (typeof v === 'number' ? ' n' : ''), String(v)); d.style.left = CX(cc) + 'px'; d.style.top = RY(rr) + 'px'; grid.appendChild(d); cells[cc + ':' + rr] = d; return d; };
    SS_ROWS.forEach(function (row, i) { row.forEach(function (v, j) { cell(j, i + 1, v); }); });
    var tot = cell(1, 11, ''); tot.classList.add('n', 'ss-tot');
    var box = function (cls, c0, r0, c1, r1) { var b = el('i', cls); b.style.left = CX(c0) + 'px'; b.style.top = RY(r0) + 'px'; b.style.width = (CX(c1 + 1) - CX(c0)) + 'px'; b.style.height = (RY(r1 + 1) - RY(r0)) + 'px'; grid.appendChild(b); return b; };
    var rng = box('ss-rng', 1, 2, 1, 10), sel = box('ss-sel', 0, 1, 1, 10), cur = box('ss-cur', 1, 12, 1, 12);
    var ed = el('span', 'ss-ed'), edt = el('span', ''); ed.appendChild(edt); ed.appendChild(el('i', 'ss-car')); ed.style.left = (CX(1) - 1) + 'px'; ed.style.top = (RY(11) - 1) + 'px'; grid.appendChild(ed);
    var ac = el('div', 'ss-ac');
    [['SUBSTITUTE', 'Replaces text by content'], ['SUBTOTAL', 'A subtotal that ignores other subtotals'], ['SUM', 'Adds all the numbers'], ['SUMIF', 'Adds the cells that meet a condition'], ['SUMIFS', 'Adds the cells that meet several conditions'], ['SUMPRODUCT', 'Sum of the products of matching items'], ['SUMSQ', 'Sum of the squares of the numbers']].forEach(function (f, i) { var it = el('div', 'ss-aci' + (i === 0 ? ' on' : '')); it.appendChild(el('b', '', f[0])); it.appendChild(el('span', '', f[1])); it.style.setProperty('--k', i); ac.appendChild(it); });
    grid.appendChild(ac);
    var tip = el('div', 'ss-tip'); tip.innerHTML = '<b>SUM</b>(number1, [number2], ...)'; grid.appendChild(tip);
    var onSheet = el('div', 'ss-onchart'); onSheet.appendChild(ssChart('radar', 541, 334, true)); grid.appendChild(onSheet);
    w.appendChild(grid);
    var foot = el('div', 'ss-foot'); foot.appendChild(icon('list-add-symbolic')); foot.appendChild(el('span', 'ss-tab', 'Budget 2026'));
    var stat = el('span', 'ss-stat', 'Sum: 1045970   Average: 116218.8889   Min: 100367   Max: 131593   Count: 20'); foot.appendChild(stat); foot.appendChild(el('span', 'ss-zoom', '100%')); w.appendChild(foot);
    var dlg = el('div', 'ss-dlg'); dlg.appendChild(el('h4', '', 'Insert Chart'));
    var dx = el('span', 'sui-bub ic ss-dx'); dx.appendChild(icon('window-close-symbolic')); w.appendChild(dx);
    var tp = el('div', 'ss-types'); tp.appendChild(el('b', '', 'Chart Type'));
    var pills = el('div', 'ss-pills'), pmap = {};
    SS_TYPES.forEach(function (t) { var p = el('span', '', t); pills.appendChild(p); pmap[t] = p; }); tp.appendChild(pills); dlg.appendChild(tp);
    var pv = el('div', 'ss-prev'), charts = {};
    [['Column', 'column'], ['Line with Markers', 'line'], ['Doughnut', 'doughnut'], ['Area', 'area'], ['Radar', 'radar']].forEach(function (k) { var s = ssChart(k[1], 658, 590); charts[k[0]] = s; pv.appendChild(s); });
    dlg.appendChild(pv);
    var db = el('div', 'ss-dbtn'); db.appendChild(el('span', '', 'Cancel')); db.appendChild(el('span', 'ok', 'Insert')); dlg.appendChild(db);
    w.appendChild(dlg);
    var api = offDesk(host, ['Spreadsheet', 'File', 'Edit', 'View', 'Page Layout', 'Formulas', 'Macros', 'Insert', 'Format', 'Data', 'Sheet', 'Review', 'Help', 'Window'], 'spreadsheet', w);
    var hdOn = function (cs, rs) { colH.forEach(function (h, i) { h.classList.toggle('on', cs.indexOf(i) >= 0); }); rowH.forEach(function (h, i) { h.classList.toggle('on', rs.indexOf(i + 1) >= 0); }); };
    var showType = function (t, anim) {
      Object.keys(pmap).forEach(function (k) { pmap[k].classList.toggle('on', k === t); });
      Object.keys(charts).forEach(function (k) { var s = charts[k]; s.classList.remove('on', 'go'); if (k === t) { s.classList.add('on'); if (anim) { void s.getBoundingClientRect(); tm.push(setTimeout(function () { s.classList.add('go'); }, 60)); } else s.classList.add('go'); } });
    };
    var TYPES = [null, null, null, 'Column', 'Line with Markers', 'Doughnut', 'Area', 'Radar', null];
    api.frame = function (f) {
      tm.forEach(clearTimeout); tm = [];
      ed.classList.toggle('on', f <= 1); ed.classList.toggle('lt', f === 0); ac.classList.toggle('on', f === 0); tip.classList.toggle('on', f === 1); rng.classList.toggle('on', f === 1);
      tot.textContent = f >= 2 ? '1045970' : ''; tot.classList.toggle('pop', f === 2);
      cur.classList.toggle('on', f === 2); sel.classList.toggle('on', f >= 3);
      dlg.classList.toggle('on', f >= 3 && f <= 7); dx.classList.toggle('on', f >= 3 && f <= 7);
      onSheet.classList.toggle('on', f === 8); stat.classList.toggle('on', f >= 3);
      nbt.textContent = f <= 1 ? 'B11' : f === 2 ? 'B12' : 'A1:B10';
      hdOn(f <= 1 ? [1] : f === 2 ? [1] : [0, 1], f <= 1 ? [11] : f === 2 ? [12] : [1, 2, 3, 4, 5, 6, 7, 8, 9, 10]);
      if (f === 0) { typeInto(edt, '=SU', 160, tm); fin.textContent = ''; tm.push(setTimeout(function () { fin.textContent = '=SU'; }, 480)); }
      else if (f === 1) {
        var Fs = '=SUM(B2:B10', paint = function (k) { var s = Fs.slice(0, k), a = s.slice(0, 5), b = s.slice(5); edt.innerHTML = a + (b ? '<em>' + b + '</em>' : ''); fin.innerHTML = a + (b ? '<em>' + b + '</em>' : ''); };
        for (var k = 3; k <= Fs.length; k++) (function (q) { tm.push(setTimeout(function () { paint(q); }, (q - 3) * 90)); })(k);
        paint(3); rng.classList.remove('grow'); void rng.offsetWidth; tm.push(setTimeout(function () { rng.classList.add('grow'); }, 450));
      } else { edt.textContent = ''; fin.textContent = f === 8 ? '131593' : ''; }
      if (TYPES[f]) showType(TYPES[f], true);
    };
    api.frame(0);
    return api;
  };
  var SL_DECK = [
    { t: 'Northwind Studio', s: 'Product roadmap 2027', title: 1 },
    { t: 'Where we are', b: ['12,000 active customers in 14 countries', 'Net promoter score of 61', 'Three releases shipped this year'] },
    { t: 'What comes next', b: ['Offline mode for every app', 'Shared workspaces for teams', 'A new mobile companion'] },
    { t: 'Timeline', tl: [['Q1', 'Offline mode'], ['Q2', 'Shared workspaces'], ['Q3', 'Mobile beta'], ['Q4', 'Mobile 1.0']] },
    { t: 'Thank you', p: 'Questions and ideas are welcome.' }
  ];
  var slSlide = function (d, k) {
    var s = el('div', 'sl-slide' + (d.title ? ' ttl' : '')); s.style.setProperty('--k', k);
    s.appendChild(el('i', 'sl-bgm'));
    ['cl', 'mn'].forEach(function (th) {
      var L = el('div', 'sl-l ' + th); L.appendChild(el('h3', '', d.t));
      if (d.s) L.appendChild(el('p', 'sub', d.s));
      if (d.p) L.appendChild(el('p', 'par', d.p));
      if (d.b) { var u = el('ul', ''); d.b.forEach(function (x) { u.appendChild(el('li', '', x)); }); L.appendChild(u); }
      if (d.tl) { var t = el('div', 'tl'); d.tl.forEach(function (x) { var c = el('div', ''); c.appendChild(el('b', '', x[0])); c.appendChild(el('span', '', x[1])); t.appendChild(c); }); L.appendChild(t); }
      s.appendChild(L);
    });
    return s;
  };
  var SL_HOME = [['tool', 'edit-undo', '', 0, 'dim'], ['tool', 'edit-redo', '', 0, 'dim'], '|', ['tool', 'edit-paste', '', 1], ['tool', 'edit-cut'], ['tool', 'edit-copy'], ['tool', 'wr-painter'], '|', ['tool', 'sl-new', 'New Slide'], ['tool', 'sl-layout', '', 1], ['tool', 'view-refresh'], ['tool', 'view-list', '', 1], '|', ['dd', 'Font', 150], ['dd', '18', 60]];
  var SL_TRANS = [['tool', 'media-playback-start'], ['tool', 'sl-trans', 'Transition', 1, 'tr'], ['tool', 'sl-gear', '', 1, 'dim'], ['tool', 'alarm', '0.7 s', 1, 'dim'], '|', ['tool', 'edit-copy'], ['tool', 'starred']];
  OFFICE.slides = function (host) {
    var w = el('div', 'sui-win sui-app wr-win sl-win of-float'), tm = [];
    var side = el('div', 'sl-side'), plus = bub('list-add'); plus.classList.add('sl-plus'); side.appendChild(plus);
    var deck = el('div', 'sl-deck'); deck.dataset.th = 'cl';
    var rows = SL_DECK.map(function (d, i) { var r = el('div', 'sl-row'); r.appendChild(el('span', 'num', String(i + 1))); var th = el('div', 'sl-th'); th.appendChild(slSlide(d, i)); r.appendChild(th); deck.appendChild(r); return r; });
    side.appendChild(deck); w.appendChild(side);
    var head = el('div', 'wr-head sl-head'); w.appendChild(head);
    var bubs = el('div', 'wr-bubs'); bubs.appendChild(bub('go-previous')); bubs.appendChild(bub('sidebar-show'));
    var seg = mkSeg('wr-seg', ['Home', 'Insert', 'Design', 'Transitions', 'Animations', 'Slide Show', 'Review', 'View'], 0); bubs.appendChild(seg);
    bubs.appendChild(bub('system-search')); bubs.appendChild(bub('singularity-share'));
    var play = el('span', 'sui-bub sl-play', 'Play'); bubs.appendChild(play);
    bubs.appendChild(bub('list-drag-handle')); bubs.appendChild(bub('window-close')); w.appendChild(bubs);
    var ribs = el('div', 'wr-ribs sl-ribs'), rh = buildRibbon(SL_HOME), rt = buildRibbon(SL_TRANS); rh.classList.add('on', 'ss-rib'); rt.classList.add('ss-rib'); ribs.appendChild(rh); ribs.appendChild(rt);
    var more = el('span', 'wr-more'); more.appendChild(icon('view-more-symbolic')); ribs.appendChild(more); w.appendChild(ribs);
    var stage = el('div', 'sl-stage'), mainBox = el('div', 'sl-main'), mains = SL_DECK.map(function (d, i) { var s = slSlide(d, 0); s.classList.add('m'); mainBox.appendChild(s); return s; });
    stage.appendChild(mainBox); w.appendChild(stage);
    var notes = el('div', 'sl-notes', 'Click to add speaker notes'); w.appendChild(notes);
    var pn = el('div', 'sl-panel'); pn.appendChild(mkSeg('sl-pseg', ['Format', 'Animations', 'Comments', 'Outline'], 0));
    var grp = function (t, s) { var g = el('div', 'sl-grp'), h = el('div', 'sl-gh'); h.appendChild(el('b', '', t)); if (s) h.appendChild(el('small', '', s)); g.appendChild(h); pn.appendChild(g); return g; };
    var row = function (g, t, s, tail) { var r = el('div', 'sl-r'), x = el('div', ''); x.appendChild(el('b', '', t)); if (s) x.appendChild(el('small', '', s)); r.appendChild(x); if (tail) r.appendChild(tail); g.appendChild(r); return r; };
    var val = function (t) { var v = el('span', 'sl-val'); var tx = el('span', '', t); v.appendChild(tx); v.appendChild(icon('go-down-symbolic')); v.tx = tx; return v; };
    var g1 = grp('Layout', 'Placeholders and their positions'), lay = val('Title Slide'); row(g1, 'Slide Layout', '', lay);
    row(g1, 'Hide Slide', 'Skip this slide while presenting', el('span', 'sui-switch')); var sw = el('span', 'sui-switch on'); row(g1, 'Show Theme Decorations', '', sw);
    var g2 = grp('Background'); row(g2, 'Type', '', val('Same as Layout')); row(g2, 'Apply to All Slides', '', icon('edit-copy-symbolic'));
    var g3 = grp('Theme', 'Colors, fonts and backgrounds for the whole presentation'), cards = el('div', 'sl-cards'), tc = {};
    [['cl', 'Clean'], ['mn', 'Midnight']].forEach(function (c) { var k = el('div', 'sl-card ' + c[0]), p = el('div', 'sl-cp'); p.appendChild(el('b', '', c[1])); p.appendChild(el('small', '', 'Aa Bb Cc')); k.appendChild(p); k.appendChild(el('span', '', c[1])); cards.appendChild(k); tc[c[0]] = k; });
    g3.appendChild(cards); w.appendChild(pn);
    var menu = el('div', 'sl-menu');
    ['Subtle', 'Exciting', 'Dynamic Content'].forEach(function (t, i) { var m = el('div', 'sl-mi' + (i === 1 ? ' on' : '')); m.appendChild(el('span', '', t)); m.appendChild(icon('go-next-symbolic')); m.style.setProperty('--k', i); menu.appendChild(m); });
    w.appendChild(menu);
    var api = offDesk(host, ['Slides', 'File', 'Edit', 'View', 'Insert', 'Draw', 'Format', 'Arrange', 'Slide', 'Play', 'Review', 'Help', 'Window'], 'slides', w);
    var show = el('div', 'sl-show'), big = slSlide(SL_DECK[1], 0); big.classList.add('big'); show.appendChild(big); api.desk.appendChild(show);
    var bgDeck = function (th) { deck.dataset.th = th; stage.dataset.th = th; show.dataset.th = th; tc.cl.classList.toggle('on', false); tc.mn.classList.toggle('on', th === 'mn'); };
    api.frame = function (f) {
      tm.forEach(clearTimeout); tm = [];
      var cur = f >= 2 ? 1 : 0;
      segInd(seg, f === 3 ? 3 : 0); rh.classList.toggle('on', f !== 3); rt.classList.toggle('on', f === 3);
      requestAnimationFrame(function () { segInd(seg, f === 3 ? 3 : 0); });
      rows.forEach(function (r, i) { r.classList.toggle('sel', i === cur); });
      mains.forEach(function (m, i) { m.classList.toggle('on', i === cur); });
      lay.tx.textContent = cur ? 'Title and Content' : 'Title Slide';
      if (f === 1) { bgDeck('cl'); void deck.offsetWidth; tm.push(setTimeout(function () { bgDeck('mn'); }, 350)); }
      else bgDeck(f === 0 ? 'cl' : 'mn');
      menu.classList.toggle('on', f === 3);
      show.classList.remove('on', 'go');
      if (f === 4) { show.classList.add('on'); void show.offsetWidth; tm.push(setTimeout(function () { show.classList.add('go'); }, 120)); }
    };
    api.frame(0);
    return api;
  };
  var DR_LIB = [
    'M6 4h48v28H6Z', 'M10 4h40a4 4 0 0 1 4 4v20a4 4 0 0 1-4 4H10a4 4 0 0 1-4-4V8a4 4 0 0 1 4-4Z', 'M30 4c14 0 24 6.3 24 14s-10 14-24 14S6 25.7 6 18 16 4 30 4Z', 'M30 2a16 16 0 1 1 0 32 16 16 0 0 1 0-32Z',
    'M30 3 49 33H11Z', 'M14 3v30h32Z', 'M30 2 50 18 30 34 10 18Z', 'M18 5h36l-12 26H6Z',
    'M17 6h26l9 24H8Z', 'M30 3l16 11.6-6.1 18.9H20.1L14 14.6Z', 'M19 4h22l10 14-10 14H19L9 18Z', 'M23.4 2h13.2l9.4 9.4v13.2L36.6 34H23.4L14 24.6V11.4Z',
    'M30 2l4.7 9.6 10.6 1.5-7.7 7.5 1.8 10.5L30 26.2l-9.4 4.9 1.8-10.5-7.7-7.5 10.6-1.5Z', 'M30 2l3.2 12.8L46 18l-12.8 3.2L30 34l-3.2-12.8L14 18l12.8-3.2Z', 'M25 3h10v10h10v10H35v10H25V23H15V13h10Z', 'M30 32 15 18.5a8 8 0 0 1 15-9 8 8 0 0 1 15 9Z',
    'M17 30a7 7 0 0 1-.6-14A9 9 0 0 1 33 11a7.5 7.5 0 0 1 12.6 5.5A6.8 6.8 0 0 1 44 30Z', 'M19 9l6-6h18v22l-6 6H19ZM19 9h18v22M37 9l6-6', 'M18 7c0-2.8 5.4-5 12-5s12 2.2 12 5v22c0 2.8-5.4 5-12 5s-12-2.2-12-5ZM18 7c0 2.8 5.4 5 12 5s12-2.2 12-5', 'M30 2a16 16 0 1 1 0 32 16 16 0 0 1 0-32Zm0 5a11 11 0 1 0 0 22 11 11 0 0 0 0-22Z',
    'M6 4h48v28H6ZM10 8h40v20H10Z', 'M10 4h32l8 8v20H10Z', 'M8 4h44v20H26l-8 8v-8H8Z', '',
    'M6 18h48', 'M14 4h32l8 8v12l-8 8H14l-8-8V12Z', 'M6 12l8-8h40v28H6Z', 'M10 4h36l8 8v20H6V8a4 4 0 0 1 4-4Z',
    'M12 4h36a6 6 0 0 1 6 6v22H6V10a6 6 0 0 1 6-6Z', 'M6 4h48v28H6Z', 'M14 4h32a8 8 0 0 1 8 8v20H6V12a8 8 0 0 1 8-8Z', 'M6 4h42l6 6v22H6Z',
    'M8 30a22 22 0 0 1 44 0Z', 'M18 32V6a24 24 0 0 1 24 26Z', 'M44 13A14 14 0 1 0 44 27H30V13Z', 'M10 30a20 20 0 0 1 40 0',
    'M10 32V22a20 20 0 0 1 40 0v10Z', 'M8 32a22 22 0 0 1 44 0h-8a14 14 0 0 0-28 0Z', 'M14 34V18a16 16 0 0 1 32 0v16h-8V18a8 8 0 0 0-16 0v16Z', 'M16 34V4h30v8H24v22Z',
    'M16 3v30h28v-8H24V3Z', 'M16 4 44 32M44 4 16 32M14 6l4-4M42 2l4 4M14 30l4 4M42 34l4-4', 'M27 4h6v11h11v6H33v11h-6V21H16v-6h11Z', 'M14 8h32c3.3 0 6 4.5 6 10s-2.7 10-6 10H14c-3.3 0-6-4.5-6-10s2.7-10 6-10Zm32 0c-3.3 0-6 4.5-6 10s2.7 10 6 10',
    'M30 3 49 33H11Z', 'M30 3 49 33H11ZM30 3v30M30 3 22 33', 'M22 4h16l12 28H10ZM22 4l-4 28M38 4l4 28', 'M30 10a8 8 0 1 1 0 16 8 8 0 0 1 0-16ZM30 2v5M30 29v5M14 18h5M41 18h5M18.7 6.7l3.5 3.5M37.8 25.8l3.5 3.5M18.7 29.3l3.5-3.5M37.8 10.2l3.5-3.5'
  ];
  var DR_NODES = [
    { id: 'or', k: 'ell', x: 662, y: 230, w: 100, h: 40, t: 'Order received' },
    { id: 'cs', k: 'rect', x: 663, y: 306, w: 99, h: 42, t: 'Check stock' },
    { id: 'is', k: 'dia', x: 670, y: 383, w: 84, h: 62, t: 'In stock?' },
    { id: 'os', k: 'rect', x: 818, y: 394, w: 99, h: 42, t: 'Order from supplier' },
    { id: 'ps', k: 'rect', x: 663, y: 481, w: 99, h: 42, t: 'Pack and ship' },
    { id: 'wd', k: 'rect', x: 818, y: 481, w: 99, h: 42, t: 'Wait for delivery' },
    { id: 'si', k: 'rect', x: 663, y: 558, w: 99, h: 42, t: 'Send invoice' },
    { id: 'dn', k: 'ell', x: 662, y: 637, w: 100, h: 40, t: 'Done' }
  ];
  var DR_EDGES = ['M712 270V306', 'M712 348V383', 'M754 414H818', 'M712 445V481', 'M867 436V481', 'M818 502H762', 'M712 523V558', 'M712 600V637'];
  var DR_THEMES = [
    null, ['#3a6ea5', '#e8772e', '#3a6ea5', '#e8772e', '#5a9e4b', '#c84c5a', '#9b59b6', '#21a3a3'], ['#1f6e8c', '#e8a10d', '#1f6e8c', '#e8a10d', '#2aa0a8', '#8fa3b8', '#3b9fb5', '#e0663a'], ['#4a9a2e', '#a3c43a', '#4a9a2e', '#a3c43a', '#2f7a2a', '#c4b23a', '#6d9a4a', '#7fb07a'], ['#e5522a', '#f0a01a', '#e5522a', '#f0a01a', '#b8261c', '#8a2e2a', '#f0a01a', '#5a2a50'],
    ['#4a4a4a', '#7a7a7a', '#4a4a4a', '#7a7a7a', '#2f6fb0', '#9a9a9a', '#2a2a2a', '#e0b000'], ['#8e44ad', '#d35f9e', '#8e44ad', '#d35f9e', '#5b3a8a', '#d98cc0', '#b06ab0', '#6a4a8a'], ['#e0b000', '#7ab51d', '#e0b000', '#e88a1a', '#f0a020', '#e8701a', '#4f8a10', '#c8a020'], ['#0f5a8a', '#10243e', '#0f5a8a', '#10243e', '#2a7ab0', '#1f8aa0', '#0aa0b0', '#5ab0e0'], ['#d9822b', '#3b6e64', '#d9822b', '#3b6e64', '#c87a3a', '#8a9a5a', '#3b8a8a', '#b0503a'],
    ['#5b7fb0', '#7cc0d0', '#5b7fb0', '#7cc0d0', '#9ab07a', '#c05a6a', '#b090b0', '#d08a7a'], ['#b52020', '#e8551a', '#b52020', '#e8551a', '#f09a2a', '#8a1a1a', '#c84a2a', '#a03020'], ['#1f4e8c', '#00b0c8', '#1f4e8c', '#00b0c8', '#7ad0d0', '#f08a5a', '#2a8ab0', '#3a6aa0']
  ];
  var DR_QS = ['#8a8f96', '#5b84c4', '#e0905a', '#6fae6a', '#d9707e', '#9a7ad0', '#4fb0a5'];
  var drDiagram = function () {
    var ns = 'http://www.w3.org/2000/svg', svg = document.createElementNS(ns, 'svg');
    svg.setAttribute('viewBox', '600 220 360 470'); svg.setAttribute('class', 'dr-dia');
    var mk = function (p, t, a, txt) { var e = document.createElementNS(ns, t); Object.keys(a).forEach(function (k) { e.setAttribute(k, a[k]); }); if (txt != null) e.textContent = txt; p.appendChild(e); return e; };
    var defs = mk(svg, 'defs', {}), mkr = mk(defs, 'marker', { id: 'dr-ar' + (++refrId), viewBox: '0 0 8 8', refX: 7, refY: 4, markerWidth: 6, markerHeight: 6, orient: 'auto-start-reverse' }); mk(mkr, 'path', { d: 'M0 0 8 4 0 8Z', class: 'ah' });
    DR_EDGES.forEach(function (d) { mk(svg, 'path', { d: d, class: 'edge', 'marker-end': 'url(#' + mkr.id + ')' }); });
    mk(svg, 'text', { x: 784, y: 416, class: 'el' }, 'No'); mk(svg, 'text', { x: 712, y: 466, class: 'el', 'text-anchor': 'middle' }, 'Yes');
    var nodes = {};
    DR_NODES.concat([{ id: 'db', k: 'cyl', x: 840, y: 560, w: 58, h: 68, t: 'Orders DB' }]).forEach(function (n, i) {
      var g = mk(svg, 'g', { class: 'nd ' + n.k + (n.id === 'db' ? ' db' : '') }); g.style.setProperty('--k', i);
      var cx = n.x + n.w / 2, cy = n.y + n.h / 2;
      if (n.k === 'ell') mk(g, 'ellipse', { cx: cx, cy: cy, rx: n.w / 2, ry: n.h / 2, class: 'sh' });
      else if (n.k === 'dia') mk(g, 'path', { d: 'M' + cx + ' ' + n.y + 'L' + (n.x + n.w) + ' ' + cy + 'L' + cx + ' ' + (n.y + n.h) + 'L' + n.x + ' ' + cy + 'Z', class: 'sh' });
      else if (n.k === 'cyl') { var e = 7; mk(g, 'path', { d: 'M' + n.x + ' ' + (n.y + e) + 'a' + n.w / 2 + ' ' + e + ' 0 0 1 ' + n.w + ' 0v' + (n.h - 2 * e) + 'a' + n.w / 2 + ' ' + e + ' 0 0 1 -' + n.w + ' 0Z', class: 'sh' }); mk(g, 'path', { d: 'M' + n.x + ' ' + (n.y + e) + 'a' + n.w / 2 + ' ' + e + ' 0 0 0 ' + n.w + ' 0', class: 'sh2' }); }
      else mk(g, 'rect', { x: n.x, y: n.y, width: n.w, height: n.h, rx: 3, class: 'sh' });
      if (n.id === 'db') { var tx = mk(g, 'text', { x: cx, y: cy + 1, class: 'lbl big', 'text-anchor': 'middle' }); var t1 = mk(tx, 'tspan', { x: cx, dy: 0 }, ''); var t2 = mk(tx, 'tspan', { x: cx, dy: 9 }, ''); nodes.dbT = [t1, t2]; g.style.transformOrigin = cx + 'px ' + cy + 'px'; }
      else mk(g, 'text', { x: cx, y: cy + 2.5, class: 'lbl', 'text-anchor': 'middle' }, n.t);
      nodes[n.id] = g;
    });
    var sg = mk(svg, 'g', { class: 'selg' }); mk(sg, 'line', { x1: 712, y1: 534, x2: 712, y2: 558, class: 'hl' }); mk(sg, 'circle', { cx: 712, cy: 534, r: 4.5, class: 'hd' });
    [[663, 558], [712, 558], [762, 558], [663, 579], [762, 579], [663, 600], [712, 600], [762, 600]].forEach(function (p) { mk(sg, 'rect', { x: p[0] - 4, y: p[1] - 4, width: 8, height: 8, class: 'hb' }); });
    mk(sg, 'rect', { x: 663, y: 558, width: 99, height: 42, class: 'sb' });
    return { el: svg, nodes: nodes };
  };
  var DR_HOME = [['tool', 'edit-undo', '', 0, 'dim'], ['tool', 'edit-redo', '', 0, 'dim'], '|', ['tool', 'edit-paste'], ['tool', 'edit-cut'], ['tool', 'edit-copy'], ['tool', 'wr-painter'], '|', ['tool', 'format-text-bold'], ['tool', 'format-text-italic'], ['tool', 'format-text-underline'], ['tool', 'wr-textsize', '', 1], '|', ['tool', 'format-justify-left'], ['tool', 'format-justify-center'], ['tool', 'format-justify-right'], '|', ['tool', 'preferences-color', '', 1], ['tool', 'dr-conn', '', 1]];
  var DR_DESIGN = [['tool', 'preferences-color', 'Themes', 0, 'th'], '|', ['tool', 'view-paged'], ['tool', 'view-fullscreen'], ['tool', 'dr-frame', '', 1], '|', ['tool', 'ss-org', 'Re-Layout', 1], ['tool', 'dr-conn', '', 1]];
  OFFICE.draw = function (host) {
    var w = el('div', 'sui-win sui-app wr-win sl-win dr-win of-float'), tm = [];
    var side = el('div', 'sl-side dr-side'), sb = bub('system-search'); sb.classList.add('sl-plus'); side.appendChild(sb);
    var ms = el('span', 'sui-bub dr-more', 'More Shapes'); side.appendChild(ms); var pl = bub('list-add'); pl.classList.add('dr-add'); side.appendChild(pl);
    var bh = el('div', 'dr-bh'); bh.appendChild(icon('go-down-symbolic')); bh.appendChild(el('b', '', 'Basic Shapes')); bh.appendChild(icon('window-close-symbolic')); side.appendChild(bh);
    var lib = el('div', 'dr-lib'), cyl = null;
    DR_LIB.forEach(function (d, i) { var c = el('span', ''); if (d) c.innerHTML = '<svg viewBox="0 0 60 36"><path d="' + d + '"/></svg>'; else c.innerHTML = '<b>Aa</b>'; lib.appendChild(c); if (i === 18) cyl = c; });
    side.appendChild(lib); w.appendChild(side);
    var head = el('div', 'wr-head sl-head dr-head'); w.appendChild(head);
    var bubs = el('div', 'wr-bubs'); bubs.appendChild(bub('go-previous')); bubs.appendChild(mkSeg('dr-mode', ['Draw', 'Paint'], 0)); bubs.appendChild(bub('sidebar-show'));
    var seg = mkSeg('wr-seg', ['Home', 'Insert', 'Design', 'Data', 'Process', 'Review', 'View'], 0); bubs.appendChild(seg);
    ['system-search', 'singularity-share', 'list-drag-handle', 'window-close'].forEach(function (n) { bubs.appendChild(bub(n)); }); w.appendChild(bubs);
    var ribs = el('div', 'wr-ribs sl-ribs dr-ribs'), rh = buildRibbon(DR_HOME), rd = buildRibbon(DR_DESIGN); rh.classList.add('on', 'ss-rib'); rd.classList.add('ss-rib'); ribs.appendChild(rh); ribs.appendChild(rd);
    var more = el('span', 'wr-more'); more.appendChild(icon('view-more-symbolic')); ribs.appendChild(more); w.appendChild(ribs);
    var cv = el('div', 'dr-cv'), rt = el('div', 'dr-rt'), rl = el('div', 'dr-rl');
    var rs = ''; for (var i = 0; i < 8; i++) rs += '<span style="left:' + (72 + i * 70) + 'px">' + (i * 100) + '</span>'; rt.innerHTML = rs + '<i class="dr-rhl"></i>'; cv.appendChild(rt); rl.innerHTML = '<i class="dr-rhl"></i>'; cv.appendChild(rl);
    var pg = el('div', 'dr-page'); cv.appendChild(pg); w.appendChild(cv);
    var tools = el('div', 'dr-tools');
    ['dr-pointer', 'dr-hand', 'insert-text', 'dr-conn', 'sl-new', 'sk-ellipse', 'sk-line', 'dr-pen', 'dr-free', 'sk-eraser'].forEach(function (n, i) { var t = el('span', i === 0 ? 'on' : ''); t.appendChild(icon(n + '-symbolic')); tools.appendChild(t); });
    w.appendChild(tools);
    var dia = drDiagram(); w.appendChild(dia.el);
    var pn = el('div', 'sl-panel dr-panel');
    var pane = function (title) { var p = el('div', 'dr-pane'); p.appendChild(el('h4', '', title)); pn.appendChild(p); return p; };
    var grp = function (p, t) { var g = el('div', 'sl-grp'), h = el('div', 'sl-gh'); h.appendChild(el('b', '', t)); g.appendChild(h); p.appendChild(g); return g; };
    var row = function (g, t, s, tail) { var r = el('div', 'sl-r'), x = el('div', ''); x.appendChild(el('b', '', t)); if (s) x.appendChild(el('small', '', s)); r.appendChild(x); if (tail) r.appendChild(tail); g.appendChild(r); return r; };
    var val = function (t) { var v = el('span', 'sl-val'); v.appendChild(el('span', '', t)); v.appendChild(icon('go-down-symbolic')); return v; };
    var num = function (t) { var v = el('span', 'dr-num'); v.appendChild(el('span', '', t)); v.appendChild(icon('list-remove-symbolic')); v.appendChild(icon('list-add-symbolic')); return v; };
    var swc = function (c) { var s = el('i', 'dr-sw'); s.style.background = c; return s; };
    var pp = pane('Order Fulfilment'), g1 = grp(pp, 'Page');
    row(g1, 'Name', 'Order Fulfilment'); row(g1, 'Size', '', val('Custom')); row(g1, 'Orientation', '', val('Portrait')); row(g1, 'Width', '', num('850.00')); row(g1, 'Height', '', num('1100.00')); row(g1, 'Background', '', swc('#fff'));
    var fit = el('span', 'dr-btn', 'Fit'); row(g1, 'Fit Page to Drawing', 'Resize the page around everything on it.', fit);
    var g2 = grp(pp, 'Grid and Guides'); row(g2, 'Show Grid', '', el('span', 'sui-switch on')); row(g2, 'Snap to Grid', '', el('span', 'sui-switch on'));
    var sp = pane('Rounded Rectangle'), f1 = grp(sp, 'Fill'); row(f1, 'Type', '', val('Solid')); row(f1, 'Color', '', swc('#dae8fc'));
    var f2 = grp(sp, 'Line'); row(f2, 'Color', '', swc('#6c8ebf')); row(f2, 'Width', '', num('1.0')); row(f2, 'Dash', '', val('Solid')); row(f2, 'Corner Radius', '', num('0'));
    var f3 = grp(sp, 'Text'); row(f3, 'Font', '', val('Helvetica')); row(f3, 'Size', '', num('8.2'));
    w.appendChild(pn);
    var foot = el('div', 'ss-foot dr-foot'); foot.appendChild(icon('list-add-symbolic')); foot.appendChild(el('span', 'ss-tab', 'Order Fulfilment'));
    var stt = el('span', 'dr-stat', '729.23, 740 px'); foot.appendChild(stt); var sel = el('span', 'dr-selst', '1 selected     140 × 60 px'); foot.appendChild(sel); foot.appendChild(el('span', 'ss-zoom', '62%')); w.appendChild(foot);
    var pop = el('div', 'dr-pop'); pop.appendChild(el('h5', '', 'Themes')); var tg = el('div', 'dr-tg'), tcards = [];
    DR_THEMES.forEach(function (t, i) {
      var c = el('div', 'dr-tc' + (i === 0 ? ' on' : '')); c.style.setProperty('--k', i);
      if (!t) c.innerHTML = '<svg viewBox="0 0 77 50"><rect x="17" y="16" width="18" height="18" class="o"/><circle cx="51" cy="25" r="9" class="o"/></svg>';
      else c.innerHTML = '<svg viewBox="0 0 77 50"><rect x="8" y="6" width="22" height="15" fill="' + t[0] + '"/><path d="M30 13.5h18" stroke="#333" stroke-width="1.2"/><circle cx="56" cy="13.5" r="8" fill="' + t[1] + '"/>' + t.slice(2).map(function (c2, j) { return '<rect x="' + (j * 12.84) + '" y="29" width="12.9" height="21" fill="' + c2 + '"/>'; }).join('') + '</svg>';
      tg.appendChild(c); tcards.push(c);
    });
    pop.appendChild(tg); pop.appendChild(el('h5', 'qs', 'Quick Styles')); pop.appendChild(el('p', '', 'Select shapes to style them'));
    var qs = el('div', 'dr-qs');
    for (var r = 0; r < 7; r++) DR_QS.forEach(function (c, j) { var a = el('span', '', 'Ab'), k = [12, 22, 45, 40, 55, 65, 0][r]; a.style.background = r === 6 ? '#fff' : 'color-mix(in srgb, ' + c + ' ' + k + '%, #fff)'; a.style.borderColor = 'color-mix(in srgb, ' + c + ' ' + (r === 5 ? 100 : 75) + '%, #555)'; a.style.setProperty('--k', r * 7 + j); qs.appendChild(a); });
    pop.appendChild(qs); pop.appendChild(el('div', 'dr-ps', 'Page Setup')); w.appendChild(pop);
    var ghost = el('span', 'dr-ghost'); ghost.innerHTML = '<svg viewBox="0 0 60 36"><path d="' + DR_LIB[18] + '"/></svg>'; w.appendChild(ghost);
    var api = offDesk(host, ['Draw', 'File', 'Edit', 'View', 'Insert', 'Format', 'Arrange', 'Page', 'Data', 'Help', 'Window'], 'draw', w);
    var show = el('div', 'dr-show'), sdia = drDiagram(); sdia.el.classList.add('teal'); sdia.nodes.dbT[0].textContent = 'Orders'; sdia.nodes.dbT[1].textContent = 'DB'; sdia.el.classList.add('hasdb'); show.appendChild(el('i', 'dr-sp')); show.appendChild(sdia.el); api.desk.appendChild(show);
    api.frame = function (f) {
      tm.forEach(clearTimeout); tm = [];
      segInd(seg, f === 3 || f === 4 ? 2 : 0); requestAnimationFrame(function () { segInd(seg, f === 3 || f === 4 ? 2 : 0); });
      rh.classList.toggle('on', f < 3 || f === 5); rd.classList.toggle('on', f === 3 || f === 4);
      w.classList.toggle('shape', f === 1); dia.el.classList.toggle('sel', f === 1);
      dia.el.classList.toggle('hasdb', f >= 2); dia.el.classList.remove('fly');
      dia.el.classList.toggle('teal', f >= 4);
      var T = dia.nodes.dbT;
      if (f === 2) {
        T[0].textContent = ''; T[1].textContent = ''; dia.el.classList.add('fly'); ghost.classList.remove('go', 'on'); void ghost.offsetWidth; ghost.classList.add('on');
        tm.push(setTimeout(function () { ghost.classList.add('go'); }, 120));
        tm.push(setTimeout(function () { ghost.classList.remove('on', 'go'); dia.el.classList.remove('fly'); }, 1050));
        'Orders DB'.split('').forEach(function (ch, k) { tm.push(setTimeout(function () { var s = 'Orders DB'.slice(0, k + 1); T[0].textContent = s.slice(0, 6); T[1].textContent = s.slice(7); }, 1300 + k * 90)); });
      } else { ghost.classList.remove('on', 'go'); T[0].textContent = f >= 2 ? 'Orders' : ''; T[1].textContent = f >= 2 ? 'DB' : ''; }
      rd.querySelector('.th').classList.toggle('on', f === 3);
      pop.classList.toggle('on', f === 3);
      tcards.forEach(function (c, i) { c.classList.toggle('on', i === 0); c.classList.remove('hov'); });
      if (f === 3) tm.push(setTimeout(function () { tcards[2].classList.add('hov'); }, 1500));
      show.classList.remove('on', 'go'); if (f === 5) { show.classList.add('on'); void show.offsetWidth; tm.push(setTimeout(function () { show.classList.add('go'); }, 100)); }
    };
    api.frame(0);
    return api;
  };
  var fmF = function (n, d) { return '<span class="fm-fr"><span>' + n + '</span><span>' + d + '</span></span>'; };
  var fmSq = function (x) { return '<span class="fm-sq"><span class="fm-rad">√</span><span class="fm-ov">' + x + '</span></span>'; };
  var fmOp = function (s, lo, hi) { return '<span class="fm-op"><small>' + (hi || '&nbsp;') + '</small><b>' + s + '</b><small>' + (lo || '&nbsp;') + '</small></span>'; };
  var fmPh = '<i class="fm-ph"></i>', fmPq = '<i class="fm-ph q"></i>';
  var FM_GAL = [
    ['<i>x</i> = ' + fmF('−<i>b</i> ± ' + fmSq('<i>b</i><sup>2</sup> − 4<i>ac</i>'), '2<i>a</i>'), 'Quadratic Formula'],
    ['(<i>x</i> + <i>y</i>)<sup><i>n</i></sup> = ' + fmOp('∑', '<i>k</i>=0', '<i>n</i>') + '<span class="fm-bi">(<span class="fm-st"><i>n</i><i>k</i></span>)</span><i>x</i><sup><i>n</i>−<i>k</i></sup><i>y</i><sup><i>k</i></sup>', 'Binomial Theorem'],
    [fmOp('∑', '<i>k</i>=0', '∞') + '<i>ar</i><sup><i>k</i></sup> = ' + fmF('<i>a</i>', '1 − <i>r</i>') + ', &nbsp; |<i>r</i>| &lt; 1', 'Geometric Series'],
    [fmOp('∑', '<i>i</i>=1', '<i>n</i>') + '<i>i</i> = ' + fmF('<i>n</i>(<i>n</i> + 1)', '2'), 'Arithmetic Sum'],
    ['|<i>x</i>| = <span class="fm-cs"><b>{</b><span class="fm-st l"><span><i>x</i> &nbsp; &nbsp; <i>x</i> ≥ 0</span><span>−<i>x</i> &nbsp; <i>x</i> &lt; 0</span></span></span>', 'Absolute Value'],
    ['<i>a</i><sup>2</sup> + <i>b</i><sup>2</sup> = <i>c</i><sup>2</sup>', 'Pythagorean Theorem'],
    ['<i>c</i><sup>2</sup> = <i>a</i><sup>2</sup> + <i>b</i><sup>2</sup> − 2<i>ab</i> cos <i>γ</i>', 'Law of Cosines']
  ];
  var FM_EQ = [
    ['∇ · <b>E</b>', fmF('<i>ρ</i>', '<i>ε</i><sub>0</sub>')],
    ['∇ · <b>B</b>', '0'],
    ['∇ × <b>E</b>', '− ' + fmF('∂<b>B</b>', '∂<i>t</i>')],
    ['∇ × <b>B</b>', '<i>μ</i><sub>0</sub><b>J</b> + <i>μ</i><sub>0</sub><i>ε</i><sub>0</sub> ' + fmF('∂<b>E</b>', '∂<i>t</i>')]
  ];
  var FM_SYM = [
    ['FRACTIONS', [fmF(fmPq, fmPq), '<span class="fm-sm">' + fmF(fmPq, fmPq) + '</span>', '<sup>' + fmPq + '</sup>/<sub>' + fmPq + '</sub>', '<span class="fm-bi big">(<span class="fm-st">' + fmPq + fmPq + '</span>)</span>']],
    ['SCRIPTS AND ROOTS', ['<i class="fm-bx"></i><sup>' + fmPq + '</sup>', '<i class="fm-bx"></i><sub>' + fmPq + '</sub>', '<i class="fm-bx"></i><span class="fm-st s">' + fmPq + fmPq + '</span>', fmSq(fmPq), '<sup class="ix">' + fmPq + '</sup>' + fmSq(fmPq), '<sup class="ix">3</sup>' + fmSq(fmPq), '<span class="fm-st s">' + fmPq + fmPq + '</span><i class="fm-bx"></i>', '<sub>' + fmPq + '</sub><i class="fm-bx"></i>', '<sup>' + fmPq + '</sup><i class="fm-bx"></i>']],
    ['BRACKETS', ['(' + fmPh + ')', '[' + fmPh + ']', '{' + fmPh + '}', '|' + fmPh + '|', '‖' + fmPh + '‖', '⟨' + fmPh + '⟩', '⌊' + fmPh + '⌋', '⌈' + fmPh + '⌉', '|' + fmPh]],
    ['BIG OPERATORS', [fmOp('∑', fmPq, fmPq), fmOp('∏', fmPq, fmPq), fmOp('∫', fmPq, fmPq), fmOp('∬', fmPq, fmPq), fmOp('∮', fmPq, fmPq), fmOp('⋃', fmPq, fmPq), fmOp('⋂', fmPq, fmPq), '<span class="fm-lim">lim<small>' + fmPq + '</small></span>']]
  ];
  var FM_TEX = '\\begin{aligned} \\nabla\\cdot\\mathbf{E} & =\\frac{\\rho}{\\varepsilon_{0}} \\\\ \\nabla\\cdot\\mathbf{B} & =0 \\\\ \\nabla\\times\\mathbf{E} & =-\\frac{\\partial\\mathbf{B}}{\\partial t} \\\\ \\nabla\\times\\mathbf{B} & =\\mu_{0}\\mathbf{J}+\\mu_{0}\\varepsilon_{0}\\frac{\\partial\\mathbf{E}}{\\partial t} \\end{aligned}';
  var FM_QX = 'x=\\frac{-b\\pm\\sqrt{b^{2}-4ac}}{2a}';
  var FM_UNI = '■(∇⋅E&=ρ/ε_0@∇⋅B&=0@∇×E&=-(∂B)/(∂t)@∇×B&=μ_0 J+μ_0 ε_0 (∂E)/(∂t))';
  OFFICE.formula = function (host) {
    var w = el('div', 'sui-win sui-app wr-win sl-win fm-win of-float'), tm = [];
    var side = el('div', 'sl-side fm-side');
    var mb = el('span', 'sui-bub fm-mode'), mt = el('span', '', 'Symbols'); mb.appendChild(mt); mb.appendChild(icon('go-down-symbolic')); side.appendChild(mb);
    var sb = bub('system-search'); sb.classList.add('fm-sb'); side.appendChild(sb);
    var sym = el('div', 'fm-sym');
    FM_SYM.forEach(function (g) { sym.appendChild(el('h6', '', g[0])); var gr = el('div', 'fm-sg'); g[1].forEach(function (h) { var c = el('span', 'fm-m'); c.innerHTML = h; gr.appendChild(c); }); sym.appendChild(gr); });
    side.appendChild(sym);
    var gal = el('div', 'fm-gal'), cards = FM_GAL.map(function (g, i) { var c = el('div', 'fm-card'), m = el('div', 'fm-m'); m.innerHTML = g[0]; c.appendChild(m); c.appendChild(el('span', '', g[1])); c.style.setProperty('--k', i); gal.appendChild(c); return c; });
    side.appendChild(gal); w.appendChild(side);
    var head = el('div', 'wr-head fm-head'); w.appendChild(head);
    var bubs = el('div', 'wr-bubs'); var dl = null;
    ['go-previous', 'sidebar-show', 'wr-download', 'singularity-share', 'system-users', 'edit-undo', 'edit-redo', 'edit-copy'].forEach(function (n) { var b = bub(n); if (n === 'edit-redo') b.classList.add('dim'); if (n === 'wr-download') dl = b; bubs.appendChild(b); });
    var seg = mkSeg('fm-lx', ['LaTeX', 'UnicodeMath'], 0); bubs.appendChild(seg);
    bubs.appendChild(bub('list-drag-handle')); bubs.appendChild(bub('window-close')); w.appendChild(bubs);
    var area = el('div', 'fm-area'), blk = el('div', 'fm-blk');
    FM_EQ.forEach(function (e, i) { var ln = el('div', 'fm-ln fm-m'), l = el('span', 'l'), r = el('span', 'r'); l.innerHTML = e[0]; r.innerHTML = '= ' + e[1]; ln.appendChild(l); ln.appendChild(r); ln.style.setProperty('--k', i); blk.appendChild(ln); });
    area.appendChild(blk);
    var qx = el('div', 'fm-qx fm-m'); qx.innerHTML = FM_GAL[0][0]; area.appendChild(qx);
    var car = el('i', 'fm-caret'); area.appendChild(car); w.appendChild(area);
    var src = el('div', 'fm-src'), stx = el('span', 'tx'), sun = el('span', 'un', FM_UNI); stx.textContent = FM_TEX; var sadd = el('span', 'add'); stx.appendChild(sadd); src.appendChild(stx); src.appendChild(sun); w.appendChild(src);
    var menu = el('div', 'fm-menu');
    [['document-save', 'Save'], ['document-save-as', 'Save As'], ['network-workgroup', 'Save to Online Account'], '|', ['image-x-generic', 'Export as SVG'], ['image-x-generic', 'Export as PNG'], ['text-x-generic', 'Export as PDF'], ['text-x-generic', 'Export as MathML'], ['text-x-generic', 'Export as LaTeX'], ['text-x-generic', 'Export as Word Document'], ['text-x-generic', 'Export as OpenDocument Formula'], ['text-x-generic', 'Export as Office Math (OMML)'], '|', ['document-send', 'Print']].forEach(function (m, i) {
      if (m === '|') { menu.appendChild(el('i', 'sep')); return; }
      var it = el('div', 'mi'); it.appendChild(icon(m[0] + '-symbolic')); it.appendChild(el('span', '', m[1])); it.style.setProperty('--k', i); menu.appendChild(it);
    });
    w.appendChild(menu);
    var api = offDesk(host, ['Formula', 'File', 'Edit', 'View', 'Insert', 'Format', 'Help', 'Window'], 'formula', w);
    api.frame = function (f) {
      tm.forEach(clearTimeout); tm = [];
      segInd(seg, f === 1 ? 1 : 0); requestAnimationFrame(function () { segInd(seg, f === 1 ? 1 : 0); });
      w.classList.toggle('uni', f === 1); w.classList.toggle('gal', f >= 2); w.classList.toggle('qx', f >= 3); w.classList.toggle('menu', f === 4);
      mt.textContent = f >= 2 ? 'Gallery' : 'Symbols';
      cards[0].classList.toggle('press', f === 3);
      blk.classList.remove('in'); if (f === 0) { void blk.offsetWidth; blk.classList.add('in'); }
      dl.classList.toggle('on', f === 4);
      sadd.textContent = f >= 4 ? FM_QX : '';
      if (f === 3) FM_QX.split('').forEach(function (c, k) { tm.push(setTimeout(function () { sadd.textContent = FM_QX.slice(0, k + 1); }, 650 + k * 30)); });
    };
    api.frame(0);
    return api;
  };
  var DB_ORD = [[1, 2, 'Pro plan', 9, '441', '08/09/2026'], [2, 7, 'Storage add-on', 2, '38', '08/19/2026'], [3, 3, 'Pro plan', 12, '1,440', '08/20/2026'], [4, 4, 'Support pack', 5, '245', '07/10/2026'], [5, 7, 'Team plan', 5, '95', '07/15/2026'], [6, 3, 'Support pack', 11, '104.5', '07/22/2026'], [7, 1, 'Support pack', 4, '196', '09/21/2026'], [8, 3, 'Pro plan', 8, '76', '08/24/2026'], [9, 3, 'Pro plan', 10, '95', '07/27/2026'], [10, 6, 'Pro plan', 1, '9.5', '09/20/2026'], [11, 1, 'Storage add-on', 4, '196', '08/15/2026'], [12, 1, 'Storage add-on', 1, '19', '08/24/2026'], [13, 3, 'Team plan', 11, '104.5', '08/11/2026'], [14, 7, 'Support pack', 3, '57', '08/20/2026'], [15, 4, 'Storage add-on', 4, '196', '08/13/2026'], [16, 2, 'Team plan', 6, '114', '09/02/2026']];
  var DB_RES = [['Rotterdam Labs', 'Pro plan', '441'], ['Casa Verde', 'Pro plan', '1,440'], ['Nordlicht GmbH', 'Support pack', '245'], ['Casa Verde', 'Support pack', '104.5'], ['Bianchi Design', 'Support pack', '196'], ['Bianchi Design', 'Storage add-on', '196'], ['Casa Verde', 'Team plan', '104.5'], ['Nordlicht GmbH', 'Storage add-on', '196'], ['Rotterdam Labs', 'Storage add-on', '190'], ['Nordlicht GmbH', 'Pro plan', '240'], ['Blue Harbor', 'Team plan', '360'], ['Nordlicht GmbH', 'Pro plan', '196'], ['Bianchi Design', 'Pro plan', '960'], ['Nordlicht GmbH', 'Pro plan', '1,320']];
  var dbSheet = function (cols, rows, foot, extra) {
    var t = el('div', 'db-sheet'), hd = el('div', 'db-hr');
    hd.appendChild(el('span', 'db-rn'));
    cols.forEach(function (c) { var h = el('span', 'db-c' + (c[2] ? ' r' : ''), c[0]); h.style.left = c[1] + 'px'; h.style.width = c[3] + 'px'; if (c[4]) h.classList.add('key'); hd.appendChild(h); });
    t.appendChild(hd);
    var body = el('div', 'db-body');
    rows.concat(extra === 1 ? [null] : []).forEach(function (r, i) {
      var rw = el('div', 'db-row'); rw.style.setProperty('--k', i);
      rw.appendChild(el('span', 'db-rn', r ? String(i + 1) : '+'));
      if (r) cols.forEach(function (c, j) { var d = el('span', 'db-c' + (c[2] ? ' r' : ''), String(r[j])); d.style.left = c[1] + 'px'; d.style.width = c[3] + 'px'; if (i === 0 && j === 0) d.classList.add('cur'); rw.appendChild(d); });
      body.appendChild(rw);
    });
    t.appendChild(body);
    var ft = el('div', 'db-foot'); ['go-first', 'go-previous'].forEach(function (n) { ft.appendChild(icon((n === 'go-first' ? 'media-skip-backward' : 'go-previous') + '-symbolic')); });
    ft.appendChild(el('span', 'lb', 'Record')); ft.appendChild(el('span', 'bx', '1')); ft.appendChild(el('span', 'lb', 'of ' + (typeof extra === 'number' && extra > 1 ? extra : rows.length))); ft.appendChild(icon('go-next-symbolic')); ft.appendChild(icon('media-skip-forward-symbolic')); ft.appendChild(icon('db-newrec-symbolic'));
    ft.appendChild(el('span', 'rt', foot)); t.appendChild(ft);
    return t;
  };
  var dbCard = function (name, fields, star) {
    var c = el('div', 'db-card'); c.appendChild(el('b', '', name));
    var ul = el('div', 'db-fl'); if (star) ul.appendChild(el('span', 'st', '*'));
    fields.forEach(function (f, i) { var s = el('span', i === 0 ? 'key' : '', f); ul.appendChild(s); }); c.appendChild(ul);
    return c;
  };
  var DB_HOME = [['dd', 'View', 130], '|', ['tool', 'edit-undo'], ['tool', 'edit-redo'], '|', ['tool', 'edit-cut'], ['tool', 'edit-copy'], ['tool', 'edit-paste'], '|', ['tool', 'db-sorta'], ['tool', 'db-sortd'], ['tool', 'db-sort'], '|', ['tool', 'db-filter', 'Filter...', 0, 'fi'], ['tool', 'db-filter', '', 1], ['tool', 'db-unfilter'], '|', ['tool', 'db-newrec', '', 0, 'nr'], ['tool', 'wr-download'], ['tool', 'db-del'], '|', ['tool', 'wr-sigma', 'Totals', 0, 'to']];
  var DB_REL = [['tool', 'db-arrange', 'Arrange'], '|', ['tool', 'db-print'], ['tool', 'text-x-generic']];
  var DB_QD = [['tool', 'media-playback-start', 'Run', 0, 'run'], ['tool', 'wr-table', 'Add Table'], '|', ['tool', 'code'], ['tool', 'view-grid']];
  OFFICE.database = function (host) {
    var w = el('div', 'sui-win sui-app wr-win sl-win db-win'), tm = [];
    var side = el('div', 'sl-side db-side'), ad = bub('list-add'); ad.classList.add('sl-plus'); side.appendChild(ad); var sr = bub('system-search'); sr.classList.add('db-sr'); side.appendChild(sr);
    var nav = function (ic, t, n, cls) { var r = el('div', 'db-nav ' + cls); r.appendChild(icon(ic + '-symbolic')); r.appendChild(el('span', '', t)); if (n) r.appendChild(el('small', '', n)); side.appendChild(r); return r; };
    var nOv = nav('go-home', 'Overview', '', 'n0'), nRel = nav('dr-conn', 'Relationships', '', 'n1'); side.appendChild(el('h6', 'db-th', 'TABLES  2'));
    var nCu = nav('wr-table', 'Customers', '7', 'n2'), nOr = nav('wr-table', 'Orders', '24', 'n3');
    w.appendChild(side);
    var head = el('div', 'wr-head sl-head db-head'); w.appendChild(head);
    var bubs = el('div', 'wr-bubs'); bubs.appendChild(bub('go-previous'));
    var seg = el('span', 'sui-bub sui-sseg wr-seg db-seg'); seg.appendChild(el('i', 'sui-sseg-ind'));
    var tabs = ['Home', 'Create', 'External Data', 'Database Tools', 'Relationship Design'].map(function (t, i) { var s = el('span', i === 0 ? 'on' : '', t); if (i === 4) s.classList.add('xt'); seg.appendChild(s); return s; });
    bubs.appendChild(seg);
    var srch = el('span', 'sui-bub sui-ssearch db-search'); srch.appendChild(icon('system-search-symbolic')); srch.appendChild(el('span', 'ph', 'Search Records')); bubs.appendChild(srch);
    var save = el('span', 'sui-bub sl-play db-save', 'Save'); bubs.appendChild(save);
    bubs.appendChild(bub('system-users')); bubs.appendChild(bub('list-drag-handle')); bubs.appendChild(bub('window-close')); w.appendChild(bubs);
    var ribs = el('div', 'wr-ribs sl-ribs db-ribs'), rh = buildRibbon(DB_HOME), rr = buildRibbon(DB_REL), rq = buildRibbon(DB_QD);
    [rh, rr, rq].forEach(function (r) { r.classList.add('ss-rib'); ribs.appendChild(r); }); var more = el('span', 'wr-more'); more.appendChild(icon('view-more-symbolic')); ribs.appendChild(more); w.appendChild(ribs);
    var ddv = rh.querySelector('.wr-dd'); ddv.insertBefore(icon('db-view-symbolic'), ddv.firstChild);
    var main = el('div', 'db-main'); w.appendChild(main);
    var ov = el('div', 'db-pane db-ov'), oi = img('../formats/x-office-database.svg'); oi.className = 'db-oi'; ov.appendChild(oi); ov.appendChild(el('h2', '', 'Northwind')); ov.appendChild(el('p', '', '2 tables, 0 queries, 0 forms and 0 reports'));
    var ol = el('div', 'db-ol');
    [['x-office-database', 'New Table', 'Design fields, types and keys'], ['x-office-spreadsheet', 'Import Data', 'CSV, Excel, JSON, SQL and Access files'], ['', 'New Query', 'Combine and filter tables visually or in SQL'], ['../appicons/contacts', 'New Form', 'A friendly screen to enter and browse records'], ['application-vnd.openxmlformats-officedocument.wordprocessingml.document', 'New Report', 'Grouped, totalled pages to print or share']].forEach(function (c, i) {
      var r = el('div', 'db-oc'); r.style.setProperty('--k', i);
      if (c[0]) { var im = img(c[0].indexOf('../') === 0 ? c[0] + '.svg' : '../formats/' + c[0] + '.svg'); r.appendChild(im); } else { var q = el('span', 'db-mag'); q.innerHTML = '<svg viewBox="0 0 32 32"><circle cx="13" cy="13" r="8.5" fill="#cfe6ff" stroke="#3584e4" stroke-width="3"/><path d="M19.5 19.5l7 7" stroke="#5e5c64" stroke-width="4.5" stroke-linecap="round"/></svg>'; r.appendChild(q); }
      var tx = el('div', ''); tx.appendChild(el('b', '', c[1])); tx.appendChild(el('small', '', c[2])); r.appendChild(tx); r.appendChild(icon('go-next-symbolic')); ol.appendChild(r);
    });
    ov.appendChild(ol); main.appendChild(ov);
    var tOrd = dbSheet([['id', 50, 0, 95, 1], ['customer', 145, 1, 120], ['product', 265, 0, 478], ['quantity', 743, 1, 80], ['total', 823, 1, 146], ['date', 969, 0, 160]], DB_ORD, 'id, AutoNumber', 24); tOrd.classList.add('db-pane', 'db-ord'); main.appendChild(tOrd);
    var tRes = dbSheet([['name', 50, 0, 463], ['product', 513, 0, 460], ['total', 973, 1, 156]], DB_RES, 'name, Short Text', 1); tRes.classList.add('db-pane', 'db-res'); main.appendChild(tRes);
    var rel = el('div', 'db-pane db-rel'); rel.appendChild(el('p', 'db-hint', 'Drag a field onto the matching field of another table to relate them. Double-click a line to change it.'));
    var rp = el('div', 'db-cvs'); var rc1 = dbCard('Customers', ['id', 'name', 'city', 'email', 'since']), rc2 = dbCard('Orders', ['id', 'customer', 'product', 'quantity', 'total', 'date']); rc1.classList.add('a'); rc2.classList.add('b'); rp.appendChild(rc1); rp.appendChild(rc2);
    rp.insertAdjacentHTML('beforeend', '<svg class="db-link" viewBox="0 0 1125 608"><path class="ln" d="M263 78 C 340 78, 360 103, 436 103"/><text x="270" y="71">1</text><text x="416" y="98">∞</text></svg>');
    rel.appendChild(rp); main.appendChild(rel);
    var qd = el('div', 'db-pane db-qd'), qt = el('div', 'db-qt');
    qt.appendChild(el('span', 'lb', 'Query Type')); var qs = el('span', 'db-box w'); qs.appendChild(el('span', '', 'Select')); qs.appendChild(icon('go-down-symbolic')); qt.appendChild(qs);
    [['Totals'], ['Unique Values']].forEach(function (c) { var k = el('span', 'db-ck'); k.appendChild(el('i', '')); k.appendChild(el('span', '', c[0])); qt.appendChild(k); });
    qt.appendChild(el('span', 'lb', 'Top')); var tp = el('span', 'db-box n'); tp.appendChild(el('span', '', '0')); tp.appendChild(icon('list-remove-symbolic')); tp.appendChild(icon('list-add-symbolic')); qt.appendChild(tp); qt.appendChild(el('span', 'db-btn', 'Parameters...'));
    qd.appendChild(qt);
    var qp = el('div', 'db-cvs q'), qc1 = dbCard('Customers', ['id', 'name', 'city', 'email', 'since'], 1), qc2 = dbCard('Orders', ['id', 'customer', 'product', 'quantity', 'total', 'date'], 1); qc1.classList.add('a'); qc2.classList.add('b'); qp.appendChild(qc1); qp.appendChild(qc2);
    qp.insertAdjacentHTML('beforeend', '<svg class="db-link" viewBox="0 0 1125 272"><path class="ln" d="M263 96 C 285 96, 288 120, 312 120"/></svg>');
    qd.appendChild(qp);
    var gr = el('div', 'db-grid');
    ['Field', 'Alias', 'Sort', 'Show', 'Criteria', 'Or'].forEach(function (l, i) { var s = el('span', 'db-gl', l); s.style.top = [0, 35, 71, 105, 136, 171][i] + 'px'; gr.appendChild(s); });
    var gadd = bub('list-add'); gadd.classList.add('db-gadd'); gr.appendChild(gadd);
    var crit = null;
    [['Customers.name'], ['Orders.product'], ['Orders.total']].forEach(function (c, i) {
      var col = el('div', 'db-gc'); col.style.left = (80 + i * 338) + 'px'; col.style.setProperty('--k', i);
      var fd = el('span', 'db-box f'); fd.appendChild(el('span', '', c[0])); fd.appendChild(icon('go-down-symbolic')); col.appendChild(fd); col.appendChild(icon('view-more-symbolic'));
      var al = el('span', 'db-box a', 'Name'); col.appendChild(al);
      var so = el('span', 'db-box s'); so.appendChild(el('span', '', 'Not Sorted')); so.appendChild(icon('go-down-symbolic')); col.appendChild(so);
      var ck = el('i', 'db-cb'); col.appendChild(ck);
      var cr = el('span', 'db-box c' + (i === 2 ? ' crit' : ''), i === 2 ? '' : 'e.g. > 100 or Like "A*"'); if (i === 2) crit = cr; col.appendChild(cr);
      col.appendChild(el('span', 'db-box o', ''));
      gr.appendChild(col);
    });
    qd.appendChild(gr); main.appendChild(qd);
    var api = offDesk(host, ['Database', 'File', 'Edit', 'View', 'Insert', 'Records', 'Tools', 'Help', 'Window'], 'database', w);
    var paneOn = function (p) { [ov, tOrd, tRes, rel, qd].forEach(function (x) { x.classList.toggle('on', x === p); }); };
    api.frame = function (f) {
      tm.forEach(clearTimeout); tm = [];
      var xt = f >= 2 && f <= 4, ti = f === 0 || f === 1 || f === 5 ? 0 : 4;
      tabs[4].textContent = f === 2 ? 'Relationship Design' : 'Query Design'; seg.classList.toggle('xt', xt);
      var fix = function () { segInd(seg, ti); }; fix(); requestAnimationFrame(fix); tm.push(setTimeout(fix, 650));
      srch.classList.toggle('on', f === 1 || f === 5); save.classList.toggle('on', f >= 3);
      rh.classList.toggle('on', f <= 1 || f === 5); rr.classList.toggle('on', f === 2); rq.classList.toggle('on', f === 3 || f === 4);
      rh.classList.toggle('idle', f === 0); ddv.childNodes[1].textContent = f === 5 ? 'Results' : f === 1 ? 'Data' : 'View';
      nOv.classList.toggle('on', f === 0); nRel.classList.toggle('on', f === 2); nOr.classList.toggle('on', f === 1);
      paneOn([ov, tOrd, rel, qd, qd, tRes][f]);
      qd.classList.toggle('fields', f === 4); qc2.classList.toggle('hl', f === 4);
      crit.textContent = '';
      if (f === 4) '>100'.split('').forEach(function (c, k) { tm.push(setTimeout(function () { crit.textContent = '>100'.slice(0, k + 1); }, 1300 + k * 140)); });
    };
    api.frame(0);
    return api;
  };
  var PU_T1 = 'hen the last timber pile of the old ferry pier was lifted from the mud in the spring of last year, few people in Porthaven expected to walk its length again before retirement. Yet on a grey Saturday morning in September, more than four hundred residents lined up behind the brass band to do exactly that. <br>&nbsp; The repair was always going to be difficult. Salt had eaten through the iron straps that held the deck together, and the original drawings from 1889 had been lost in a flood at the town hall. Engineers had to rebuild the plans by measuring every beam that remained. <br>&nbsp; Divers from the sailing club spent three winters mapping the footings. Their survey showed that the stone base was sound, which saved the council from the far more expensive option of starting again from nothing.';
  var PU_T2 = '<b class="rd">A town effort</b><br>&nbsp; Money came from everywhere. The school ran a sponsored swim, the bakery sold a pier-shaped loaf for a whole summer, and an anonymous donor paid for the new lamps along the rail. In total the appeal raised a little over a third of the final cost. <br>&nbsp; The rest came from a regional heritage grant, awarded after the parish council showed that the pier';
  var PU_T3 = 'would once again carry the ferry that links the town with the island villages across the bay. <br>&nbsp; Harbour master Tom Penrose said the crew had worked through two storms and one memorable week when a seal refused to leave the scaffolding. The seal, now known locally as Gerald, was given a plaque of his own.';
  var PU_T4 = 'he long tables went up in the boathouse on the last Saturday of October, and by six every bench was full. Tickets include three courses cooked with produce from the allotments and a glass of cider from the orchard on the hill. <br>&nbsp; Tables seat ten, so bring friends or make some.';
  var PU_T5 = 'Tickets are on sale at the post office and the bakery. Last year they were gone in a week, so the club has added more tables. <br><b class="rd">Cooking together</b><br>&nbsp; Volunteers meet in the club kitchen from two o’clock to';
  var PU_T6 = 'peel, chop and gossip. No experience is needed, only an apron and a sharp knife, and the band plays for free from April to October.';
  var puPage = function (k) {
    var p = el('div', 'pu-pg p' + k), g = '<i class="gd v" style="left:37px"></i><i class="gd v" style="left:144px"></i><i class="gd v" style="left:150px"></i><i class="gd v" style="left:256px"></i><i class="gd v" style="left:262px"></i><i class="gd v" style="left:366px"></i><i class="gd h" style="top:40px"></i><i class="gd h" style="top:518px"></i>';
    if (k === 1) p.innerHTML = '<i class="rule"></i><h3>The Harbour Gazette</h3><p class="meta">AUTUMN ISSUE &nbsp;·&nbsp; COMMUNITY NEWS FROM PORTHAVEN &nbsp;·&nbsp; FREE</p><h4>The old ferry pier opens again after two years of repairs</h4><p class="sub">Volunteers, divers and a very patient crane driver brought the landmark back in time for the winter timetable.</p><div class="c c1"><b class="dc">W</b>' + PU_T1 + '</div><div class="im"></div><p class="cap">The restored pier at low tide, photographed from the harbour wall.</p><div class="c c2">' + PU_T2 + '</div><div class="c c3">' + PU_T3 + '</div><div class="box"><b>IN THIS ISSUE</b><span>Pier reopens, page 1 &nbsp; &nbsp; Market days return, page 2 &nbsp; &nbsp; Harvest supper, page 3 &nbsp; &nbsp; What’s on, page 4</span></div>' + g;
    else if (k === 3) p.innerHTML = '<p class="tiny">THE HARBOUR GAZETTE</p><i class="rule s"></i><div class="im or"></div><h4 class="hv">Harvest supper</h4><p class="sub s">Long tables, local produce and a band in the boathouse</p><div class="c c1 s"><b class="dc">T</b>' + PU_T4 + '</div><div class="c c2 s">' + PU_T5 + '</div><div class="c c3 s">' + PU_T6 + '</div><div class="box lt"><b class="rd">Lantern walk photo competition</b><span>Send your best picture of the lantern walk to the harbour office by the end of November. The winner will appear on the cover of the winter Gazette.</span></div><p class="pn">Page 3</p>' + g;
    else if (k === 2) p.innerHTML = '<div class="c c1 s2">' + PU_T1 + '</div><h4 class="mk">Market days return to the square</h4><div class="c c2 s2">' + PU_T3 + PU_T3 + '</div><div class="c c3 s2">' + PU_T1 + '</div>';
    else p.innerHTML = '<h4 class="wo">What’s on</h4><div class="c c1 s3">' + PU_T6 + PU_T6 + PU_T6 + '</div><div class="im w"></div><div class="box w"><b>LISTINGS</b></div>';
    return p;
  };
  var PU_TPL = [['Flyer', 'Marketing', 'p', '<div class="t-fly"><i class="a"></i><i class="b"></i><i class="c2"></i><b>Summer Jazz Nights</b><span></span><span class="s"></span><em></em></div>'], ['Tri-Fold Brochure', 'Marketing', 'l', '<div class="t-tri"><i class="p1"></i><i class="p2"></i><i class="p3"><b>Greenway Architects</b></i></div>'], ['Newsletter', 'Publications', 'p', ''], ['Business Cards', 'Stationery', 'c', '<div class="t-bc"><b>Mara Lindqvist</b><small>LEAD PRODUCT DESIGNER</small><span></span><span></span><span></span><i>★</i></div>'],
    ['Poster', 'Marketing', 'p', '<div class="t-pos"><i class="a"></i><i class="b"></i><i class="r"></i><b>Light and Glass</b><span></span></div>'], ['Folded Greeting Card', 'Cards', 'l', '<div class="t-gc"><i class="l"></i><i class="r"><em></em><b>Happy Birthday</b></i></div>'], ['Menu', 'Hospitality', 'p', '<div class="t-menu"><b>Trattoria Luna</b><span></span><span></span><span></span><span></span><span></span><span></span><span></span><span></span></div>'], ['Certificate', 'Stationery', 'l', '<div class="t-cert"><b>Certificate of Achievement</b><em>Jonah Whitaker</em><i></i></div>']];
  OFFICE.publish = function (host) {
    var w = el('div', 'sui-win sui-app wr-win sl-win pu-win of-float'), tm = [];
    var tpl = el('div', 'pu-tpl'), tl = el('div', 'pu-tl'), ti = img('../appicons/publish.svg'); tl.appendChild(ti); tl.appendChild(el('h2', '', 'Publish')); tl.appendChild(el('p', '', 'Lay out flyers, brochures, newsletters and cards for print'));
    var tlist = el('div', 'db-ol pu-ol');
    [['x-office-document', 'New Publication', 'Choose the page size, margins, columns and bleed'], ['', 'Open', 'Publish, Scribus, InDesign IDML and Publisher files'], ['x-office-document', 'Browse Templates', 'Flyers, brochures, cards, menus and more']].forEach(function (c, i) { var r = el('div', 'db-oc'); r.style.setProperty('--k', i); if (c[0]) r.appendChild(img('../formats/' + c[0] + '.svg')); else r.appendChild(img('c-folder.svg')); var tx = el('div', ''); tx.appendChild(el('b', '', c[1])); tx.appendChild(el('small', '', c[2])); r.appendChild(tx); r.appendChild(icon('go-next-symbolic')); tlist.appendChild(r); });
    tl.appendChild(tlist); tpl.appendChild(tl);
    var tr = el('div', 'pu-tr'); tr.appendChild(el('h3', '', 'Templates'));
    PU_TPL.forEach(function (t, i) {
      var c = el('div', 'pu-tc'); c.style.setProperty('--k', i); c.style.left = (i % 4 * 193.5) + 'px'; c.style.top = (i < 4 ? 0 : 248) + 'px';
      var th = el('div', 'pu-th ' + t[2]); if (i === 2) { var mp = puPage(1); th.appendChild(mp); } else th.innerHTML = t[3];
      c.appendChild(th); c.appendChild(el('b', '', t[0])); c.appendChild(el('small', '', t[1])); tr.appendChild(c);
    });
    tpl.appendChild(tr);
    var tb = el('div', 'wr-bubs pu-tb'); tb.appendChild(bub('list-drag-handle')); tb.appendChild(bub('window-close')); tpl.appendChild(tb);
    w.appendChild(tpl);
    var ed = el('div', 'pu-ed');
    var side = el('div', 'sl-side pu-side'); side.appendChild(mkSeg('pu-pm', ['Pages', 'Masters'], 0)); var pa = bub('list-add'); pa.classList.add('pu-pa'); side.appendChild(pa);
    var thumbs = [1, 2, 3, 4].map(function (k) { var t = el('div', 'pu-tn n' + k); var f = el('div', 'fr'); f.appendChild(puPage(k)); t.appendChild(f); t.appendChild(el('span', '', k + ' A')); side.appendChild(t); return t; });
    ed.appendChild(side);
    var head = el('div', 'wr-head sl-head pu-head'); ed.appendChild(head);
    var bubs = el('div', 'wr-bubs'); bubs.appendChild(bub('go-previous')); bubs.appendChild(bub('sidebar-show'));
    var seg = mkSeg('wr-seg', ['Home', 'Insert', 'Page Design', 'Arrange', 'Mailings', 'Review', 'View'], 0); bubs.appendChild(seg);
    bubs.appendChild(bub('system-search')); bubs.appendChild(bub('text-x-generic')); bubs.appendChild(bub('system-users'));
    var exp = el('span', 'sui-bub sl-play pu-exp', 'Export'); bubs.appendChild(exp); bubs.appendChild(bub('list-drag-handle')); bubs.appendChild(bub('window-close')); ed.appendChild(bubs);
    var ribs = el('div', 'wr-ribs sl-ribs pu-ribs'), rb = buildRibbon([['tool', 'edit-undo'], ['tool', 'edit-redo'], '|', ['tool', 'edit-cut'], ['tool', 'edit-copy'], ['tool', 'edit-paste'], '|', ['dd', 'Paragraph Style', 176]]); rb.classList.add('on', 'ss-rib'); ribs.appendChild(rb);
    var more = el('span', 'wr-more'); more.appendChild(icon('view-more-symbolic')); ribs.appendChild(more); ed.appendChild(ribs);
    var ddt = rb.querySelector('.wr-dd').firstChild;
    var cv = el('div', 'pu-cv'), rl = el('div', 'dr-rl pu-rl'), rbt = el('div', 'pu-rb'); var s = ''; for (var i = 0; i <= 4; i++) s += '<span style="left:' + (91 + i * 90.5) + 'px">' + (i * 50) + '</span>'; rbt.innerHTML = s; var ls = ''; for (var j = 0; j <= 6; j++) ls += '<span style="top:' + (34 + j * 94) + 'px">' + (j * 50) + '</span>'; rl.innerHTML = ls;
    var scroll = el('div', 'pu-scroll'), pg1 = puPage(1), pg3 = puPage(3); pg1.classList.add('big', 'a'); pg3.classList.add('big', 'b'); scroll.appendChild(pg1); scroll.appendChild(pg3);
    var selb = el('div', 'pu-sel'); ['tl', 'tm', 'tr', 'ml', 'mr', 'bl', 'bm', 'br'].forEach(function (c) { selb.appendChild(el('i', c)); }); selb.appendChild(el('b', 'rot')); pg1.appendChild(selb);
    cv.appendChild(scroll); cv.appendChild(rl); cv.appendChild(rbt);
    var tools = el('div', 'dr-tools pu-tools'); ['dr-pointer', 'dr-pointer', 'dr-hand', 'text-x-generic', 'image-x-generic', 'wr-table', 'sl-new', 'sk-ellipse', 'ss-pivot', 'starred', 'sk-line'].forEach(function (n, k) { var t = el('span', k === 0 ? 'on' : ''); t.appendChild(icon(n + '-symbolic')); tools.appendChild(t); }); cv.appendChild(tools);
    ed.appendChild(cv);
    var pn = el('div', 'sl-panel pu-panel'); pn.appendChild(mkSeg('sl-pseg pu-ps', ['Format', 'Styles', 'Swatches', 'Layers'], 0)); var pm = bub('view-more'); pm.classList.add('pu-pmore'); pn.appendChild(pm);
    var pane = function () { var p = el('div', 'dr-pane pu-pane'); pn.appendChild(p); return p; };
    var grp = function (p, t, sub) { var g = el('div', 'sl-grp'), h = el('div', 'sl-gh'); h.appendChild(el('b', '', t)); if (sub) h.appendChild(el('small', '', sub)); g.appendChild(h); p.appendChild(g); return g; };
    var row = function (g, t, sub, tail) { var r = el('div', 'sl-r'), x = el('div', ''); x.appendChild(el('b', '', t)); if (sub) x.appendChild(el('small', '', sub)); r.appendChild(x); if (tail) r.appendChild(tail); g.appendChild(r); return r; };
    var val = function (t) { var v = el('span', 'sl-val'); v.appendChild(el('span', '', t)); v.appendChild(icon('go-down-symbolic')); return v; };
    var num = function (t) { var v = el('span', 'dr-num'); v.appendChild(el('span', '', t)); v.appendChild(icon('list-remove-symbolic')); v.appendChild(icon('list-add-symbolic')); return v; };
    var pp = pane(), g1 = grp(pp, 'Page 1'), ptit = g1.querySelector('b');
    row(g1, 'Size', '210 mm × 297 mm, facing pages'); row(g1, 'Document Setup', 'Size, margins, columns, bleed and baseline grid', el('span', 'dr-btn', 'Edit...')); row(g1, 'Master', '', val('A-Master'));
    var msw = el('span', 'sui-switch'); row(g1, 'Show Master Items', '', msw); row(g1, 'Numbering and Sections', '', el('span', 'dr-btn', 'Edit...'));
    var g2 = grp(pp, 'Page Transition', 'Used when the exported PDF is shown full screen'); row(g2, 'Effect', '', val('None'));
    var g3 = grp(pp, 'Page Size', 'Pages of one publication can have different sizes, for example a fold-out or a cover with spine'); row(g3, 'Own Size', 'This page does not use the document size', el('span', 'sui-switch'));
    var jn = row(g3, 'Join to Previous Spread', 'Spreads of three or more pages, such as gatefolds', el('span', 'sui-switch')); jn.classList.add('pu-join');
    var tp = pane(), t1 = grp(tp, 'Text Frame'); row(t1, 'X (mm)', '', num('20.00')); row(t1, 'Y (mm)', '', num('50.22')); row(t1, 'Width (mm)', '', num('175.00')); row(t1, 'Height (mm)', '', num('38.81')); row(t1, 'Rotation', '', num('0.0'));
    var trf = el('span', 'pu-trf'); ['pan-down', 'pan-down', 'edit-undo', 'edit-redo'].forEach(function (n) { trf.appendChild(icon(n + '-symbolic')); }); row(t1, 'Transform', '', trf);
    var t2 = grp(tp, 'Styles'); row(t2, 'Paragraph Style', '', val('Headline')); row(t2, 'Character Style', '', val('None'));
    var t3 = grp(tp, 'Character'); var fnt = el('span', 'db-box pu-font'); fnt.appendChild(el('span', '', 'DejaVu Serif')); fnt.appendChild(icon('go-down-symbolic')); row(t3, 'Font', '', fnt);
    ed.appendChild(pn);
    var menu = el('div', 'fm-menu pu-menu');
    [['text-x-generic', 'PDF for Print...'], ['image-x-generic', 'Images...'], ['network-workgroup', 'Web Page (HTML)...'], ['', 'Web Site...'], ['', 'EPUB, Reflowable...'], ['', 'EPUB, Fixed Layout...'], ['', 'XPS Document...'], ['', 'Word Document (DOCX)...'], ['', 'OpenDocument Drawing (ODG)...'], ['', 'InDesign Markup (IDML)...'], ['', 'Scribus Document...'], '|', ['db-print', 'Print...'], ['folder', 'Package for a Printer...'], ['document-send', 'Send as Email...']].forEach(function (m, i) {
      if (m === '|') { menu.appendChild(el('i', 'sep')); return; }
      var it = el('div', 'mi' + (m[0] ? '' : ' ni')); if (m[0]) it.appendChild(icon(m[0] + '-symbolic')); it.appendChild(el('span', '', m[1])); it.style.setProperty('--k', i); menu.appendChild(it);
    });
    ed.appendChild(menu); w.appendChild(ed);
    var api = offDesk(host, ['Publish', 'File', 'Edit', 'View', 'Insert', 'Page Design', 'Text', 'Object', 'Layout', 'Mailings', 'Tools', 'Help', 'Window'], 'publish', w);
    api.frame = function (f) {
      tm.forEach(clearTimeout); tm = [];
      w.classList.toggle('edit', f >= 1); w.classList.toggle('tf', f === 2); w.classList.toggle('p3', f >= 3); w.classList.toggle('menu', f === 4);
      var fix = function () { segInd(seg, 0); }; fix(); requestAnimationFrame(fix);
      thumbs.forEach(function (t, i) { t.classList.toggle('sel', i === (f >= 3 ? 2 : 0)); });
      ptit.textContent = f >= 3 ? 'Page 3' : 'Page 1'; msw.classList.toggle('on', f >= 3);
      ddt.textContent = f === 2 ? 'Headline' : 'Paragraph Style';
      exp.classList.toggle('on', f === 4);
    };
    api.frame(0);
    return api;
  };
  var VC_POSTER = '<svg class="vc-art" viewBox="0 0 800 1100"><defs><linearGradient id="vcSky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#28234f"/><stop offset=".28" stop-color="#4a3263"/><stop offset=".5" stop-color="#b65a5c"/><stop offset=".62" stop-color="#ec8a52"/><stop offset=".7" stop-color="#f3a35a"/></linearGradient><radialGradient id="vcSun" cx=".45" cy=".35" r=".75"><stop offset="0" stop-color="#ffe7a3"/><stop offset=".55" stop-color="#ffc35e"/><stop offset="1" stop-color="#f39a3c"/></radialGradient><filter id="vcGlow" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="34"/></filter></defs>' +
    '<rect width="800" height="1100" fill="url(#vcSky)"/>' +
    '<circle class="vc-glow" cx="518" cy="518" r="185" fill="#ffe14a" filter="url(#vcGlow)"/>' +
    '<circle class="vc-sun" cx="518" cy="518" r="150" fill="url(#vcSun)"/>' +
    '<path d="M0 690C70 650 130 600 210 585S330 640 390 610 470 520 560 478 700 560 800 640V1100H0Z" fill="#4b3f86"/>' +
    '<path d="M0 760C120 720 220 700 330 720S560 690 680 700 760 690 800 680V1100H0Z" fill="#3b3373"/>' +
    '<path d="M0 860C150 820 300 845 420 830S650 800 800 820V1100H0Z" fill="#2a2556"/>' +
    '<path d="M0 940C200 905 420 930 560 915S730 905 800 900V1100H0Z" fill="#1d1a40"/>' +
    '<path d="M150 380q30-28 58-4q28-24 58 4" fill="none" stroke="#2a2148" stroke-width="7" stroke-linecap="round"/><path d="M235 300q24-20 48-3q24-17 48 3" fill="none" stroke="#2a2148" stroke-width="6" stroke-linecap="round"/>' +
    '<text x="62" y="148" fill="#fff" font-family="Inter, sans-serif" font-weight="800" font-size="104" letter-spacing="2">SPRING</text>' +
    '<text x="64" y="220" fill="#eadde4" fill-opacity=".85" font-family="Inter, sans-serif" font-size="40" letter-spacing="13">RETREAT 2027</text>' +
    '<text x="400" y="1028" text-anchor="middle" fill="#e9b04c" font-family="Inter, sans-serif" font-weight="700" font-size="26" letter-spacing="6">NORTHWIND STUDIO · LISBON</text></svg>';
  var VC_TOOLS = ['dr-pointer', 'vc-direct', 'vc-lasso', 'vc-pen', 'vc-curve', 'vc-pencil', 'vc-brush', 'vc-blob', 'sk-rect', 'vc-rrect', 'vc-ellipse', 'vc-polygon', 'vc-star', 'sk-line', 'vc-text', 'vc-scissors', 'vc-knife', 'vc-eraser', 'vc-builder', 'vc-bucket', 'vc-scale', 'vc-mesh', 'vc-width', 'vc-dropper', 'vc-blend', 'vc-rotate', 'vc-ftrans', 'vc-reflect', 'vc-crop', 'vc-persp', 'vc-spray', 'dr-hand', 'system-search'];
  var VC_LAYERS = [['NORTHWIND ST...', 't'], ['RETREAT 2027', 't'], ['SPRING', 'sp'], ['Path', 'p0'], ['Path', 'p0'], ['Path', 'p1'], ['Path', 'p2'], ['Path', 'p3'], ['Ellipse', 'el'], ['Rectangle', 'rc']];
  var VC_FX = ['Drop Shadow', 'Outer Glow', 'Inner Glow', 'Gaussian Blur', 'Feather', 'Round Corners', 'Offset Path', 'Roughen', 'Zig Zag', 'Pucker and Bloat', 'Twist', 'Transform', 'Warp', 'Free Distort'];
  var VC_RIB = [['tool', 'edit-undo'], ['tool', 'edit-redo', '', 0, 'dim'], '|', ['tool', 'edit-cut'], ['tool', 'edit-copy'], ['tool', 'edit-paste'], '|', ['dd', 'Paste Special', 128], ['tool', 'edit-copy', 'Duplicate', 0, 'tc'], ['tool', 'vc-xcirc'], '|', ['tool', 'vc-fitsel'], ['tool', 'vc-clearx']];
  OFFICE.vector = function (host) {
    var w = el('div', 'sui-win sui-app wr-win sl-win vc-win'), tm = [];
    var side = el('div', 'sl-side vc-side'); side.appendChild(el('h6', '', 'Layers'));
    var tree = el('div', 'vc-tree'), top = el('div', 'vc-ly top'); top.appendChild(icon('go-down-symbolic')); top.appendChild(el('i', 'vc-bar')); top.appendChild(el('i', 'vc-th lay')); top.appendChild(el('span', '', 'Layer 1')); top.appendChild(icon('vc-eye-symbolic')); top.appendChild(icon('vc-lock-symbolic')); tree.appendChild(top);
    var kids = el('div', 'vc-kids'), elRow = null;
    VC_LAYERS.forEach(function (l, i) { var r = el('div', 'vc-ly'); r.appendChild(el('i', 'vc-bar')); r.appendChild(el('i', 'vc-th ' + l[1])); r.appendChild(el('span', '', l[0])); r.appendChild(icon('vc-eye-symbolic')); r.appendChild(icon('vc-lock-symbolic')); r.style.setProperty('--k', i); kids.appendChild(r); if (l[1] === 'el') elRow = r; });
    tree.appendChild(kids); side.appendChild(tree);
    var sf = el('div', 'vc-sfoot'); ['list-add', 'edit-copy', 'go-up', 'go-down', 'user-trash'].forEach(function (n) { sf.appendChild(bub(n)); }); side.appendChild(sf);
    w.appendChild(side);
    w.appendChild(el('div', 'wr-head sl-head vc-head'));
    var bubs = el('div', 'wr-bubs'); bubs.appendChild(bub('go-previous')); var sbb = bub('sidebar-show'); sbb.classList.add('vc-acc'); bubs.appendChild(sbb);
    bubs.appendChild(mkSeg('vc-seg', ['Edit', 'Object', 'Path', 'Insert', 'View'], 0)); bubs.appendChild(bub('wr-download')); var spl = bub('vc-split'); spl.classList.add('vc-acc'); bubs.appendChild(spl);
    bubs.appendChild(el('span', 'sui-bub vc-exp', 'Export')); bubs.appendChild(bub('list-drag-handle')); bubs.appendChild(bub('window-close')); w.appendChild(bubs);
    var ribs = el('div', 'wr-ribs sl-ribs vc-ribs'), rb = buildRibbon(VC_RIB); rb.classList.add('on', 'ss-rib'); ribs.appendChild(rb);
    var more = el('span', 'wr-more'); more.appendChild(icon('view-more-symbolic')); ribs.appendChild(more); w.appendChild(ribs);
    var cv = el('div', 'vc-cv'), rl = el('div', 'vc-rl'), rbm = el('div', 'vc-rb'), s1 = '', s2 = '';
    [0, 200, 400, 600, 800, 1000, 1200].forEach(function (v, i) { s1 += '<span style="top:' + (49 + i * 87.5) + 'px">' + v + '</span>'; });
    [-400, -200, 0, 200, 400, 600, 800, 1000].forEach(function (v, i) { s2 += '<span style="left:' + (108 + i * 87.3) + 'px">' + v + '</span>'; });
    rl.innerHTML = s1 + '<i class="vc-mk"></i>'; rbm.innerHTML = s2 + '<i class="vc-mk"></i>'; cv.appendChild(rl); cv.appendChild(rbm);
    var ab = el('div', 'vc-ab'); ab.appendChild(el('span', 'vc-abl', 'Artboard 1')); var art = el('div', 'vc-artw'); art.innerHTML = VC_POSTER; ab.appendChild(art);
    var sel = el('div', 'vc-sel'); ['tl', 'tm', 'tr', 'ml', 'mr', 'bl', 'bm', 'br'].forEach(function (c) { sel.appendChild(el('i', c)); }); art.appendChild(sel); cv.appendChild(ab);
    var tools = el('div', 'vc-tools'); VC_TOOLS.forEach(function (n, i) { var t = el('span', i === 0 ? 'on' : ''); t.appendChild(icon(n + '-symbolic')); tools.appendChild(t); });
    var sw = el('div', 'vc-swatch'); sw.appendChild(el('i', 'st')); sw.appendChild(el('i', 'fl')); sw.appendChild(icon('vc-swap-symbolic')); tools.appendChild(sw); cv.appendChild(tools);
    var cur = el('i', 'vc-cur'); cv.appendChild(cur);
    w.appendChild(cv);
    var foot = el('div', 'ss-foot vc-foot'); foot.appendChild(icon('list-add-symbolic')); var tab = el('span', 'ss-tab vc-tab', 'Artboard 1'); tab.appendChild(icon('window-close-symbolic')); foot.appendChild(tab);
    var stk = el('span', 'vc-stk', 'Ellipse'); var st = el('span', 'vc-st'); st.appendChild(stk); st.appendChild(el('span', '', '938.3, 1175.0 px')); st.appendChild(el('span', '', '39%')); st.appendChild(el('span', '', 'RGB')); foot.appendChild(st); w.appendChild(foot);
    var pn = el('div', 'sl-panel vc-panel'), pseg = mkSeg('sl-pseg vc-pseg', ['Properties', 'Appearance', 'Libraries'], 0); pn.appendChild(pseg);
    var pane = function (k) { var p = el('div', 'vc-pane ' + k); pn.appendChild(p); return p; };
    var grp = function (p, t, s, tail) { var g = el('div', 'sl-grp'), h = el('div', 'sl-gh'), x = el('div', ''); x.appendChild(el('b', '', t)); if (s) x.appendChild(el('small', '', s)); h.appendChild(x); if (tail) h.appendChild(tail); g.appendChild(h); p.appendChild(g); return g; };
    var row = function (g, t, s, tail) { var r = el('div', 'sl-r'), x = el('div', ''); x.appendChild(el('b', '', t)); if (s) x.appendChild(el('small', '', s)); r.appendChild(x); if (tail) r.appendChild(tail); g.appendChild(r); return r; };
    var num = function (t) { var v = el('span', 'dr-num'); var s = el('span', '', t); v.appendChild(s); v.appendChild(icon('list-remove-symbolic')); v.appendChild(icon('list-add-symbolic')); v.tx = s; return v; };
    var val = function (t) { var v = el('span', 'sl-val'); v.appendChild(el('span', '', t)); v.appendChild(icon('go-down-symbolic')); return v; };
    var btn = function (t) { return el('span', 'dr-btn', t); };
    var addb = function () { var b = el('span', 'dr-btn vc-add'); b.appendChild(el('span', '', 'Add')); b.appendChild(icon('go-down-symbolic')); return b; };
    var P0 = pane('p0'), a1 = grp(P0, 'Artboard', 'Lengths in px', btn('Duplicate'));
    row(a1, 'Name', 'Artboard 1'); row(a1, 'X', '', num('0.00')); row(a1, 'Y', '', num('0.00')); row(a1, 'Width', '', num('800.00')); row(a1, 'Height', '', num('1100.00')); row(a1, 'Bleed', '', num('0.00')); row(a1, 'Preset', '', val('Custom')); row(a1, 'Transparent Background', '', el('span', 'sui-switch on')); row(a1, 'Fit to Artwork', 'Resize the artboard around its content.', btn('Fit'));
    var a2 = grp(P0, 'Document', 'Lengths in px'); row(a2, 'Units', '', val('Pixels'));
    var P1 = pane('p1'), t1 = grp(P1, 'Transform', 'Lengths in px, angles in degrees. Rotate and Shear apply when you press Enter.');
    row(t1, 'X', '', num('370.00')); row(t1, 'Y', '', num('370.00')); row(t1, 'Width', '', num('300.00')); row(t1, 'Height', '', num('300.00')); row(t1, 'Constrain Proportions', '', el('span', 'sui-switch')); row(t1, 'Rotate', '', num('0.0')); row(t1, 'Shear', '', num('0.0'));
    var fl = el('span', 'vc-flip'); fl.appendChild(btn('Horizontal')); fl.appendChild(btn('Vertical')); row(t1, 'Flip', '', fl);
    var t2 = grp(P1, 'Ellipse', 'Lengths in px'); row(t2, 'Width', '', num('300.00')); row(t2, 'Height', '', num('300.00'));
    var P2 = pane('p2'), f1 = grp(P2, 'Fills and Strokes', 'Ellipse', addb());
    var fr = row(f1, 'Fill', 'Opacity 100%'); var fsw = el('i', 'vc-fsw'); fr.insertBefore(fsw, fr.firstChild); var fe = el('span', 'vc-fe'); fe.appendChild(icon('vc-eye-symbolic')); fe.appendChild(icon('view-more-symbolic')); fr.appendChild(fe);
    var fxAdd = addb(), fxg = grp(P2, 'Effects', 'Effects change how the object looks without editing its paths.', fxAdd);
    var og = row(fxg, 'Outer Glow', 'Blur 16, opacity 75%'); og.classList.add('vc-og'); var oge = el('span', 'vc-fe'); oge.appendChild(icon('vc-eye-symbolic')); oge.appendChild(icon('view-more-symbolic')); og.appendChild(oge);
    grp(P2, 'Graphic Styles', 'Save the look of an object to apply it to others.', btn('New...'));
    var P3 = pane('p3'), ns = el('div', 'vc-ns'); ns.appendChild(img('../appicons/vector.svg')); ns.appendChild(el('h3', '', 'No Selection')); ns.appendChild(el('p', '', 'Select an object to see its fills, strokes and effects.')); P3.appendChild(ns);
    var nsc = el('div', 'sl-grp vc-nsc');
    [['vc-ic-sel', 'Select All', 'Every unlocked object'], ['vc-ic-img', 'Place Image...', 'Add a picture']].forEach(function (c) { var r = el('div', 'sl-r'), x = el('div', ''); r.appendChild(el('i', c[0])); x.appendChild(el('b', '', c[1])); x.appendChild(el('small', '', c[2])); r.appendChild(x); r.appendChild(icon('go-next-symbolic')); nsc.appendChild(r); });
    P3.appendChild(nsc); var gs = grp(P3, 'Graphic Styles', 'Save the look of an object to apply it to others.'); gs.classList.add('vc-gs');
    w.appendChild(pn);
    var menu = el('div', 'fm-menu vc-menu'); VC_FX.forEach(function (t, i) { var m = el('div', 'mi' + (i === 1 ? ' hov' : ''), t); m.style.setProperty('--k', i); menu.appendChild(m); }); w.appendChild(menu);
    var dlg = el('div', 'vc-dlg'); dlg.appendChild(el('h4', '', 'Outer Glow')); var dg = el('div', 'sl-grp'), dh = el('div', 'sl-gh'); dh.appendChild(el('b', '', 'Options')); dg.appendChild(dh);
    var blur = num('16.0'); blur.classList.add('foc'); row(dg, 'Blur', '', blur); var op = num('75'); row(dg, 'Opacity', '', op); var cs = el('i', 'vc-csw'); row(dg, 'Color', '', cs); var pv = el('span', 'sui-switch on'); row(dg, 'Preview', '', pv);
    dlg.appendChild(dg); var db = el('div', 'of-dbtn'); db.appendChild(el('span', '', 'Cancel')); db.appendChild(el('span', 'ok', 'OK')); dlg.appendChild(db); w.appendChild(dlg);
    var api = offDesk(host, ['Vector', 'File', 'Edit', 'Object', 'Type', 'Select', 'Effect', 'View', 'Help', 'Window'], 'vector', w);
    var panes = [P0, P1, P2, P3];
    api.frame = function (f) {
      tm.forEach(clearTimeout); tm = [];
      var ps = f >= 2 ? 1 : 0; segInd(pseg, ps); requestAnimationFrame(function () { segInd(pseg, ps); });
      var pi = f === 0 ? 0 : f === 1 ? 1 : f === 5 ? 3 : 2;
      panes.forEach(function (p, i) { p.classList.toggle('on', i === pi); });
      w.classList.toggle('open', f >= 1); w.classList.toggle('sel', f >= 1 && f <= 4); w.classList.toggle('ell', f === 4);
      w.classList.toggle('menu', f === 3); w.classList.toggle('dlg', f === 4); w.classList.toggle('glow', f === 5); w.classList.remove('gp', 'fx');
      w.classList.toggle('fx', f === 5);
      blur.tx.textContent = '16.0'; op.tx.textContent = '75';
      if (f === 4) {
        blur.tx.textContent = '0.0'; op.tx.textContent = '0';
        for (var k = 1; k <= 8; k++) (function (k) { tm.push(setTimeout(function () { blur.tx.textContent = (k * 2).toFixed(1); op.tx.textContent = String(Math.round(k * 9.375)); w.style.setProperty('--gk', k / 8); }, 500 + k * 110)); })(k);
        w.style.setProperty('--gk', 0); tm.push(setTimeout(function () { w.classList.add('gp'); }, 500));
      } else w.style.setProperty('--gk', 1);
    };
    api.frame(0);
    return api;
  };
  var phN = 0;
  var phRidge = function (x0, x1, base, peaks, seed, rough, bottom) {
    var r = seed, rnd = function () { r = (r * 9301 + 49297) % 233280; return r / 233280; }, d = 'M' + x0 + ' ' + bottom, y;
    for (var x = x0; x <= x1; x += 6) {
      var h = 0; peaks.forEach(function (k) { h = Math.max(h, k[1] * Math.exp(-Math.pow((x - k[0]) / k[2], 2))); });
      y = base - h - (rnd() - 0.5) * rough - Math.sin(x * 0.09 + seed) * rough * 0.4;
      d += 'L' + x + ' ' + y.toFixed(1);
    }
    return d + 'L' + x1 + ' ' + bottom + 'Z';
  };
  var PH_SVG = null;
  var phPhoto = function () {
    var u = 'ph' + (++phN), d = document.createElement('div'); d.className = 'ph-pic';
    if (!PH_SVG) PH_SVG = '<rect width="1000" height="562" fill="url(#Us)"/><rect width="1000" height="562" fill="url(#Ug)"/>' +
      '<path d="M405 140A178 178 0 0 1 625 470" fill="none" stroke="url(#Um)" stroke-width="2.4"/>' +
      '<path d="' + phRidge(380, 1000, 372, [[640, 50, 70], [760, 70, 60], [900, 95, 80]], 7, 10, 470) + '" fill="#5d5046" opacity=".55" filter="url(#Ub2)"/>' +
      '<path d="' + phRidge(0, 830, 404, [[60, 90, 70], [175, 130, 50], [247, 165, 45], [330, 110, 60], [450, 55, 80], [600, 22, 90]], 3, 14, 470) + '" fill="url(#Ua)"/>' +
      '<path d="' + phRidge(820, 1000, 395, [[990, 135, 70], [900, 70, 40]], 11, 14, 470) + '" fill="url(#Ua)"/>' +
      '<g filter="url(#Ub)" fill="#b9a690" opacity=".3"><ellipse cx="230" cy="392" rx="260" ry="20"/><ellipse cx="560" cy="402" rx="160" ry="14"/><ellipse cx="880" cy="382" rx="170" ry="16"/></g>' +
      '<path d="' + phRidge(0, 560, 440, [[30, 70, 60], [140, 45, 60], [260, 30, 70], [420, 18, 60]], 5, 10, 562) + '" fill="url(#Uc)"/>' +
      '<g filter="url(#Ub)" fill="#c9b49a" opacity=".22"><ellipse cx="160" cy="455" rx="220" ry="16"/></g>' +
      '<path d="M0 470H1000V562H0Z" fill="url(#Uw)"/><rect y="460" width="1000" height="102" fill="url(#Ur)"/>' +
      '<g filter="url(#Ub2)" fill="#ffd28a"><ellipse cx="520" cy="492" rx="60" ry="9" opacity=".35"/><ellipse cx="530" cy="508" rx="34" ry="5" opacity=".28"/><ellipse cx="505" cy="522" rx="22" ry="3.5" opacity=".22"/></g>' +
      '<path d="M640 470 662 448 700 440 712 418 760 404 800 401 836 392 880 390 905 380 960 376 1000 372V505L950 498 880 486 800 474 720 478 680 482Z" fill="#141312"/>' +
      '<path d="M735 404V268h49V404Z" fill="#151413"/><path d="M750 404V306a9.5 9.5 0 0 1 19 0V404Z" fill="url(#Ua2)"/>' +
      '<g class="ph-tree" fill="#0f0f0f" stroke="#0f0f0f"><path d="M851 384v-15" stroke-width="2.2" fill="none"/><path d="M834 370c7-7 25-9 34 0-9 2-25 3-34 0Z" stroke="none"/><path d="M841 363c4-6 15-7 21 0-7 2-15 2-21 0Z" stroke="none"/><path d="M851 375l-9 4M852 374l10 3" stroke-width="1.4" fill="none"/></g>' +
      '<g fill="#0e0e0e"><path d="M628 516c4-9 22-10 28-1 2 4-28 5-28 1Z"/><path d="M676 522c5-10 26-11 31 0 1 4-31 4-31 0Z"/><path d="M736 528c4-9 22-9 26 0 1 3-26 3-26 0Z"/><path d="M586 538c6-7 26-8 32 0Z"/><path d="M822 532c6-11 31-12 36 0 1 4-36 4-36 0Z"/><path d="M900 526c8-14 40-15 46 0 1 5-46 5-46 0Z"/></g>';
    d.innerHTML = '<svg viewBox="0 0 1000 562" preserveAspectRatio="xMidYMid slice"><defs>' +
      '<linearGradient id="Us" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0c0d0f"/><stop offset=".45" stop-color="#191817"/><stop offset=".68" stop-color="#3e3226"/><stop offset=".8" stop-color="#241f1b"/></linearGradient>' +
      '<radialGradient id="Ug" cx=".53" cy=".72" r=".48"><stop offset="0" stop-color="#ffdc96"/><stop offset=".12" stop-color="#f0a44e" stop-opacity=".9"/><stop offset=".38" stop-color="#8a542a" stop-opacity=".45"/><stop offset="1" stop-color="#000" stop-opacity="0"/></radialGradient>' +
      '<linearGradient id="Um" x1="0" y1="0" x2="1" y2="0"><stop offset=".2" stop-color="#e8d2b0" stop-opacity="0"/><stop offset=".75" stop-color="#f0d8b0" stop-opacity=".75"/><stop offset="1" stop-color="#ffe6c0"/></linearGradient>' +
      '<linearGradient id="Ua" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#4a4541"/><stop offset=".5" stop-color="#2c2926"/><stop offset="1" stop-color="#1a1817"/></linearGradient>' +
      '<linearGradient id="Uc" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#252321"/><stop offset="1" stop-color="#0e0e0d"/></linearGradient>' +
      '<linearGradient id="Ua2" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#7a5232"/><stop offset=".6" stop-color="#e09a50"/><stop offset="1" stop-color="#ffd08a"/></linearGradient>' +
      '<linearGradient id="Uw" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3a3029"/><stop offset="1" stop-color="#0f0f10"/></linearGradient>' +
      '<radialGradient id="Ur" cx=".52" cy=".15" r=".45"><stop offset="0" stop-color="#ffcf7e" stop-opacity=".95"/><stop offset=".35" stop-color="#c47a35" stop-opacity=".5"/><stop offset="1" stop-color="#000" stop-opacity="0"/></radialGradient>' +
      '<filter id="Ub" x="-20%" y="-200%" width="140%" height="500%"><feGaussianBlur stdDeviation="12"/></filter><filter id="Ub2" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="3"/></filter></defs>' +
      PH_SVG + '</svg>';
    d.innerHTML = d.innerHTML.replace(/\bU([a-z][a-z0-9]?)\b/g, u + '$1');
    return d;
  };
  var PH_FILTERS = [['Original', ''], ['Vivid', 'saturate(1.6) contrast(1.12)'], ['Warm', 'sepia(.35) saturate(1.45) hue-rotate(-8deg) brightness(1.04)'], ['Cool', 'hue-rotate(165deg) saturate(.55) brightness(1.02)'], ['Fade', 'contrast(.72) brightness(1.18) saturate(.7)'], ['Dramatic', 'contrast(1.45) brightness(.86) saturate(1.1)'], ['Mono', 'grayscale(1) contrast(1.05)'], ['Noir', 'grayscale(1) contrast(1.55) brightness(.82)'], ['Sepia', 'sepia(.9) contrast(.95)']];
  var PH_LIGHT = [['Exposure', '+0.00 EV'], ['Contrast', '0'], ['Highlights', '0'], ['Shadows', '0'], ['Whites', '0'], ['Blacks', '0'], ['Brightness', '0']];
  OFFICE.photos = function (host) {
    var w = el('div', 'sui-win sui-app wr-win sl-win ph-win of-float'), tm = [];
    var side = el('div', 'sl-side ph-side');
    var sec = function (t, plus) { var h = el('h6', '', t); if (plus) h.appendChild(icon('list-add-symbolic')); side.appendChild(h); };
    var srow = function (ic, t, on) { var r = el('div', 'ph-sr' + (on ? ' on' : '')); r.appendChild(icon(ic + '-symbolic')); r.appendChild(el('span', '', t)); side.appendChild(r); };
    sec('Library'); srow('ph-lib', 'Library', 1); srow('ph-star', 'Favorites'); srow('ph-recent', 'Recently Added'); srow('ph-pin', 'Map'); srow('ph-people', 'People');
    sec('Collections', 1); sec('Other'); srow('ph-trash', 'Trash'); w.appendChild(side);
    var stage = el('div', 'ph-stage'); w.appendChild(stage);
    var frame = el('div', 'ph-frame'), main = phPhoto(); frame.appendChild(main);
    var bef = el('div', 'ph-bef'), befIn = phPhoto(); bef.appendChild(befIn); frame.appendChild(bef);
    var cmpL = el('i', 'ph-cline'); cmpL.appendChild(el('b', '')); frame.appendChild(cmpL);
    frame.appendChild(el('span', 'ph-lb b', 'Before')); frame.appendChild(el('span', 'ph-lb a', 'After'));
    var sp1 = el('i', 'ph-spot s'), sp2 = el('i', 'ph-spot d'); frame.appendChild(sp1); frame.appendChild(sp2);
    w.appendChild(frame);
    var vb = el('div', 'wr-bubs ph-vb'); ['go-previous', 'ph-info', 'zoom-out', 'zoom-in', 'ph-upload', 'list-drag-handle', 'window-close'].forEach(function (n) { vb.appendChild(bub(n)); }); w.appendChild(vb);
    var bar = el('div', 'ph-bar');
    ['ph-rotl', 'go-previous', 'ph-staro'].forEach(function (n) { bar.appendChild(icon(n + '-symbolic')); });
    bar.appendChild(el('b', '', 'Horizon.png')); bar.appendChild(el('small', '', 'November 13, 2026 · 1.3 MB'));
    ['go-next', 'ph-adjust', 'document-edit', 'ph-crop', 'ph-info', 'ph-rotr'].forEach(function (n) { bar.appendChild(icon(n + '-symbolic')); });
    w.appendChild(bar);
    var eb = el('div', 'wr-bubs ph-eb'); eb.appendChild(bub('ph-info')); eb.appendChild(el('span', 'sui-bub', 'Cancel')); eb.appendChild(el('span', 'sui-bub', 'Save as Copy')); eb.appendChild(el('span', 'sui-bub ph-done', 'Done')); eb.appendChild(bub('list-drag-handle')); eb.appendChild(bub('window-close')); w.appendChild(eb);
    var pn = el('div', 'ph-panel'), pseg = mkSeg('sl-pseg ph-pseg', ['Adjust', 'Filters', 'Crop', 'Masks'], 0); pn.appendChild(pseg); var pm = bub('view-more'); pm.classList.add('ph-pm'); pn.appendChild(pm);
    var pane = function (k) { var p = el('div', 'ph-pane ' + k); pn.appendChild(p); return p; };
    var PA = pane('pa'), hist = el('div', 'ph-hist');
    var hp = function (seed, amp) { var d = 'M0 108'; for (var x = 0; x <= 350; x += 3.5) { var t = x / 350, y = 108 - amp * (Math.exp(-Math.pow((t - 0.12) / 0.07, 2)) * 0.9 + Math.exp(-Math.pow((t - 0.3) / 0.25, 2)) * 0.35 + 0.05) * (0.8 + 0.2 * Math.sin(x * seed)); d += 'L' + x + ' ' + y.toFixed(1); } return d + 'L350 108Z'; };
    hist.innerHTML = '<svg viewBox="0 0 350 108" preserveAspectRatio="none"><path d="M87.5 0v108M175 0v108M262.5 0v108" stroke="currentColor" stroke-opacity=".12"/><path class="h3" d="' + hp(0.9, 96) + '" fill="#3a6ff0" fill-opacity=".7"/><path class="h2" d="' + hp(1.3, 90) + '" fill="#46b04a" fill-opacity=".6"/><path class="h1" d="' + hp(0.5, 84) + '" fill="#e5484d" fill-opacity=".55"/><path class="h0" d="' + hp(0.7, 88) + '" fill="#f2f2f2" fill-opacity=".9"/></svg><i class="lo"></i><i class="hi"></i>';
    PA.appendChild(hist);
    var lg = el('div', 'sl-grp ph-grp'); lg.appendChild(el('b', 'ph-gt', 'Light')); var sl = {};
    PH_LIGHT.forEach(function (r) { var row = el('div', 'ph-sl'), h = el('div', ''); h.appendChild(el('span', '', r[0])); var v = el('span', 'v', r[1]); h.appendChild(v); row.appendChild(h); var tr = el('i', 'tr'), fi = el('i', 'fi'), kn = el('i', 'kn'); tr.appendChild(fi); tr.appendChild(kn); row.appendChild(tr); lg.appendChild(row); sl[r[0]] = { v: v, kn: kn, fi: fi }; });
    PA.appendChild(lg);
    var cg = el('div', 'sl-grp ph-grp ph-cg'), ch = el('div', 'ph-ch'); ch.appendChild(el('b', 'ph-gt', 'Color')); var dp = el('span', 'ph-dp'); dp.appendChild(icon('vc-dropper-symbolic')); ch.appendChild(dp); cg.appendChild(ch);
    var wr = el('div', 'ph-sl'), wh = el('div', ''); wh.appendChild(el('span', '', 'Warmth')); wh.appendChild(el('span', 'v', '0')); wr.appendChild(wh); var wt = el('i', 'tr'); wt.appendChild(el('i', 'kn')); wr.appendChild(wt); cg.appendChild(wr); PA.appendChild(cg);
    var PF = pane('pf'), fg = el('div', 'sl-grp ph-grp ph-fg'); fg.appendChild(el('b', 'ph-gt', 'Filters')); var fgrid = el('div', 'ph-fgrid'), fcards = [];
    PH_FILTERS.forEach(function (f, i) { var c = el('div', 'ph-fc' + (i === 2 ? ' on' : '')), t = el('div', 'ph-ft'), p = phPhoto(); p.style.filter = f[1]; t.appendChild(p); c.appendChild(t); c.appendChild(el('span', '', f[0])); c.style.setProperty('--k', i); fgrid.appendChild(c); fcards.push(c); });
    fg.appendChild(fgrid); PF.appendChild(fg);
    var PS = pane('ps'), sh = el('div', 'ph-sh'); sh.appendChild(icon('go-previous-symbolic')); sh.appendChild(el('b', '', 'Spot Removal')); sh.appendChild(icon('view-more-symbolic')); PS.appendChild(sh);
    var mrow = function (g, t, v, fill, kind) { var r = el('div', 'ph-sl ' + (kind || '')), h = el('div', ''); h.appendChild(el('span', '', t)); h.appendChild(el('span', 'v', v)); r.appendChild(h); if (fill != null) { var tr = el('i', 'tr'), fi = el('i', 'fi'), kn = el('i', 'kn'); fi.style.width = fill + '%'; kn.style.left = fill + '%'; tr.appendChild(fi); tr.appendChild(kn); r.appendChild(tr); } g.appendChild(r); return r; };
    var bg = el('div', 'sl-grp ph-grp'); bg.appendChild(el('b', 'ph-gt', 'Brush')); bg.appendChild(el('small', 'ph-gd', 'Click a blemish to remove it, or drag to set its size. Drag the dashed circle to choose where the texture comes from.'));
    var md = el('div', 'ph-md'); md.appendChild(el('span', '', 'Mode')); var mv = el('span', 'sl-val'); mv.appendChild(el('span', '', 'Heal')); mv.appendChild(icon('go-down-symbolic')); md.appendChild(mv); bg.appendChild(md);
    mrow(bg, 'Brush Size', '2.0', 12, 'acc'); var ra = el('div', 'ph-act'); ra.appendChild(icon('view-list-symbolic')); ra.appendChild(el('span', '', 'Remove All Spots')); bg.appendChild(ra); PS.appendChild(bg);
    var sg = el('div', 'sl-grp ph-grp'); sg.appendChild(el('b', 'ph-gt', 'Selected Spot')); mrow(sg, 'Size', '3.3', 10, 'acc'); mrow(sg, 'Feather', '50', 50, 'acc'); mrow(sg, 'Opacity', '100', 100, 'acc');
    var fa = el('div', 'ph-act'); fa.appendChild(icon('system-search-symbolic')); fa.appendChild(el('span', '', 'Find a New Source')); sg.appendChild(fa);
    var da = el('div', 'ph-act'); da.appendChild(icon('user-trash-symbolic')); da.appendChild(el('span', '', 'Delete Spot')); sg.appendChild(da); PS.appendChild(sg);
    w.appendChild(pn);
    var tl = el('div', 'ph-tl'), wand = bub('ph-wand'), cmp = bub('ph-compare'); tl.appendChild(wand); tl.appendChild(cmp); w.appendChild(tl);
    var tr2 = el('div', 'ph-tr'); tr2.appendChild(bub('edit-undo')); var rd = bub('edit-redo'); rd.classList.add('dim'); tr2.appendChild(rd); w.appendChild(tr2);
    var api = offDesk(host, ['Photos', 'File', 'Edit', 'View', 'Image', 'Help', 'Window'], 'photos', w);
    var setSl = function (name, val, txt) { var s = sl[name]; s.v.textContent = txt; s.kn.style.left = (50 + val / 2) + '%'; s.fi.style.left = val >= 0 ? '50%' : (50 + val / 2) + '%'; s.fi.style.width = Math.abs(val / 2) + '%'; };
    var look = function (sh, warm) { return 'brightness(' + (1 + sh * 0.004).toFixed(3) + ') contrast(' + (1 - sh * 0.0008).toFixed(3) + ')' + (warm ? ' ' + PH_FILTERS[2][1] : ''); };
    api.frame = function (f) {
      tm.forEach(clearTimeout); tm = [];
      var pi = f === 3 || f === 4 ? 1 : 0; segInd(pseg, pi); requestAnimationFrame(function () { segInd(pseg, pi); });
      w.classList.toggle('edit', f >= 1); w.classList.toggle('flt', f === 3 || f === 4); w.classList.toggle('spot', f === 5); w.classList.toggle('cmp', f === 4);
      wand.classList.toggle('on', f === 1); cmp.classList.toggle('on', f === 4);
      w.classList.remove('heal', 'swp');
      var sh0 = f === 1 ? 31 : f >= 2 ? 73 : 0;
      setSl('Shadows', f === 2 ? 31 : sh0, '+' + (f === 2 ? 31 : sh0)); if (!sh0) sl.Shadows.v.textContent = '0';
      main.style.filter = look(f === 2 ? 31 : sh0, f >= 3);
      if (f === 1) { setSl('Shadows', 0, '0'); main.style.filter = look(0, false); for (var k = 1; k <= 8; k++) (function (k) { tm.push(setTimeout(function () { var v = Math.round(31 * k / 8); setSl('Shadows', v, '+' + v); main.style.filter = look(v, false); }, 450 + k * 70)); })(k); }
      if (f === 2) for (var j = 1; j <= 14; j++) (function (j) { tm.push(setTimeout(function () { var v = Math.round(31 + 42 * j / 14); setSl('Shadows', v, '+' + v); main.style.filter = look(v, false); }, 350 + j * 60)); })(j);
      befIn.style.filter = '';
      fcards.forEach(function (c, i) { c.classList.toggle('on', f >= 3 && i === 2); });
      if (f === 3) { fcards[2].classList.remove('on'); main.style.filter = look(73, false); tm.push(setTimeout(function () { fcards[2].classList.add('on'); main.style.filter = look(73, true); }, 1100)); }
      if (f === 4) { void w.offsetWidth; tm.push(setTimeout(function () { w.classList.add('swp'); }, 80)); }
      if (f === 5) { tm.push(setTimeout(function () { w.classList.add('heal'); }, 1200)); }
    };
    api.frame(0);
    return api;
  };
  var AT_PIECES = [
    { d: 'M189 119Q216 108 228 60L321 94Q320 170 352 199L373 540H189Z', c: [520, 300] },
    { d: 'M471 77Q496 75 512 60L603 94Q602 170 634 199L655 540H471Z', c: [562, 300] },
    { d: 'M632 132C682 92 716 58 754 58C792 58 828 94 878 132L866 240H642Z', c: [754, 150] }
  ];
  var AT_PTS = [['A', 189, 64, -1], ['C', 189, 119, -1], ['D', 230, 62, 1], ['E', 321, 96, 1], ['F', 189, 199, 1], ['G', 352, 199, 1], ['H', 189, 523, 1], ['I', 366, 523, 1],
    ['A1', 471, 64, -1], ['C1', 471, 77, 1], ['D1', 512, 62, 1], ['E1', 603, 96, 1], ['F1', 471, 199, 1], ['G1', 634, 199, 1], ['H1', 471, 523, 1], ['I1', 648, 523, 1],
    ['L', 637, 137, 1], ['T', 754, 64, 1], ['R', 871, 137, 1], ['LH', 647, 222, 1], ['M', 754, 222, 1], ['RH', 860, 222, 1]];
  var AT_SIZES = ['#e5484d', '#f5a524', '#d8c43a', '#46b04a', '#3fb8c0', '#3a6ff0', '#9b59d0'];
  var atPattern = function () {
    var s = '<svg class="at-pat" viewBox="0 0 1067 596"><g class="at-grade">';
    AT_SIZES.forEach(function (c, i) {
      var k = 1 + (3 - i) * 0.03;
      s += '<g class="at-sz" style="--k:' + i + '">' + AT_PIECES.map(function (p) { return '<path d="' + p.d + '" fill="none" stroke="' + c + '" stroke-width="1.3" style="transform-origin:' + p.c[0] + 'px ' + p.c[1] + 'px;--s:' + k + '"/>'; }).join('') + '</g>';
    });
    s += '</g><g class="at-base">' + AT_PIECES.map(function (p) { return '<path class="pc" pathLength="1" d="' + p.d + '"/>'; }).join('');
    s += '<path class="cs" d="M189 64H230M189 64V119M189 199H352M189 523H366M471 64H512M471 64V77M471 199H634M471 523H648M647 222H860M754 64 647 222M754 64 860 222"/>';
    s += '<path class="cs" d="M234 70 316 101Q316 172 345 204L362 523M516 70 598 101Q598 172 627 204L644 523M646 138C692 104 722 72 754 72C786 72 816 104 862 138"/>';
    s += '<path class="nt" d="M199 210V440H192M481 168V432H474"/><path class="gr" d="M281 246V352M276 254 281 244 286 254M276 344 281 354 286 344M563 246V352M558 254 563 244 568 254M558 344 563 354 568 344M754 64V222M749 214 754 224 759 214"/>';
    AT_PTS.forEach(function (p) { s += '<circle class="pt" cx="' + p[1] + '" cy="' + p[2] + '" r="3.6"/><text x="' + (p[1] + 6) + '" y="' + (p[2] - 6) + '">' + p[0] + '</text>'; });
    return s + '</g></svg>';
  };
  var AT_SHIRT = 'M230 40Q276 72 322 40L440 82 500 230 448 248 420 172V600H132V172L104 248 52 230 112 82Z';
  var atFlat = function () {
    return '<svg class="at-flat" viewBox="0 0 552 554"><path class="cl" d="M276 18V52"/><path class="sh" pathLength="1" d="' + AT_SHIRT + '"/>' +
      '<path class="rib" d="M236 44Q276 84 316 44"/><path class="st" d="M232 52Q276 92 320 52M447 238 497 220M105 238 55 220"/>' +
      '<path class="st" d="M444 228 494 210M108 228 58 210"/></svg>';
  };
  var atAvatar = function () {
    return '<svg class="at-av" viewBox="0 0 1067 754"><defs>' +
      '<radialGradient id="atSk" cx=".35" cy=".3" r=".9"><stop offset="0" stop-color="#f4f2ee"/><stop offset=".6" stop-color="#d9d6d0"/><stop offset="1" stop-color="#a9a59e"/></radialGradient>' +
      '<linearGradient id="atLg" x1="0" x2="1"><stop offset="0" stop-color="#bcb8b1"/><stop offset=".35" stop-color="#ebe8e3"/><stop offset=".7" stop-color="#dcd9d3"/><stop offset="1" stop-color="#aeaaa3"/></linearGradient>' +
      '<linearGradient id="atSh" x1="0" x2="1"><stop offset="0" stop-color="#d8d6d0"/><stop offset=".3" stop-color="#fbfaf7"/><stop offset=".65" stop-color="#f1efea"/><stop offset="1" stop-color="#c9c6bf"/></linearGradient>' +
      '<radialGradient id="atGr" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#000" stop-opacity=".16"/><stop offset=".45" stop-color="#000" stop-opacity=".09"/><stop offset=".46" stop-color="#000" stop-opacity=".05"/><stop offset="1" stop-color="#000" stop-opacity="0"/></radialGradient></defs>' +
      '<ellipse cx="533" cy="626" rx="250" ry="27" fill="url(#atGr)"/>' +
      '<path d="M480 236 330 396" stroke="url(#atLg)" stroke-width="15" stroke-linecap="round"/><path d="M586 236 736 396" stroke="url(#atLg)" stroke-width="15" stroke-linecap="round"/>' +
      '<path d="M482 382h52l-3 216c-1 18-9 30-18 30h-12c-10 0-15-12-16-30Z" fill="url(#atLg)"/><path d="M532 382h52l-4 216c-1 18-6 30-16 30h-12c-9 0-17-12-18-30Z" fill="url(#atLg)"/>' +
      '<path d="M492 590h28v40c0 6-28 6-28 0ZM546 590h28v40c0 6-28 6-28 0Z" fill="#efedea"/>' +
      '<path d="M470 210c16-8 110-8 126 0l10 170c-40 12-106 12-146 0Z" fill="url(#atLg)"/>' +
      '<path d="M520 172h26v26h-26Z" fill="#d6d3cd"/><ellipse cx="533" cy="148" rx="25" ry="30" fill="url(#atSk)"/>' +
      '<g class="at-tee"><path d="M478 206c18-6 34-8 40-8 6 10 24 10 30 0 6 0 22 2 40 8l34 50-24 22-14-18 6 128c-40 14-118 14-158 0l6-128-14 18-24-22Z" fill="url(#atSh)"/>' +
      '<path d="M518 198c6 10 24 10 30 0" fill="none" stroke="#c8c5bf" stroke-width="2"/><path d="M475 384c40 10 118 10 158 0" fill="none" stroke="#cfccc6" stroke-width="3"/>' +
      '<path d="M500 260c8 40 6 80 2 118M566 260c-6 40-6 80-2 118" fill="none" stroke="#e2dfd9" stroke-width="2"/></g>' +
      '<g class="at-flyp"><path class="p1" d="M410 230h70l8 150h-80Z"/><path class="p2" d="M586 230h70l2 150h-80Z"/><path class="p3" d="M400 196l40-16 24 30-34 18Z"/><path class="p4" d="M666 196l-40-16-24 30 34 18Z"/></g></svg>';
  };
  var AT_NEW = [['at-g-tee', 'New Garment', 'Sketch, pattern with sizes, flats, tech pack and 3D fitting'], ['at-g-bag', 'New Leather Goods', 'Bags and small leather goods with thickness, turn allowances and developed pieces'], ['at-g-cube', 'New Product Concept', 'Concept sketches, perspective grids and subdivision models'], ['at-g-car', 'New Automotive Concept', 'Side view templates with proportions, tape drawing and sketching'], ['at-g-dir', 'Open', 'Atelier projects, DXF AAMA and ASTM, Seamly2D and Valentina']];
  var AT_GLYPH = {
    'at-g-tee': '<svg viewBox="0 0 32 32"><path d="M11 5c2 2 8 2 10 0l7 4-3 7-3-1v13H10V15l-3 1-3-7Z" fill="#3a8ee6"/><path d="M11 5c2 2 8 2 10 0" fill="none" stroke="#1c5fb0" stroke-width="1.4"/></svg>',
    'at-g-bag': '<svg viewBox="0 0 32 32"><path d="M11 11V8a5 5 0 0 1 10 0v3" fill="none" stroke="#8a4b12" stroke-width="2"/><rect x="5" y="11" width="22" height="17" rx="2.5" fill="#f08a24"/><rect x="5" y="11" width="22" height="5" fill="#d26d12"/></svg>',
    'at-g-cube': '<svg viewBox="0 0 32 32"><path d="M16 3 28 9.5v13L16 29 4 22.5v-13Z" fill="#8e5bdc"/><path d="M16 3 28 9.5 16 16 4 9.5Z" fill="#b48af0"/><path d="M16 16v13L4 22.5v-13Z" fill="#6c3cbc"/></svg>',
    'at-g-car': '<svg viewBox="0 0 32 32"><path d="M3 20c0-3 2-4 5-4l4-5h9l5 5c2 0 3 1.5 3 4v2H3Z" fill="#e5484d"/><path d="M13 12h7l3 4H11Z" fill="#cfe6ff"/><circle cx="9" cy="22" r="3" fill="#333"/><circle cx="23" cy="22" r="3" fill="#333"/></svg>',
    'at-g-dir': '<svg viewBox="0 0 32 32"><path d="M3 8a2 2 0 0 1 2-2h8l3 3h11a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2Z" fill="#3a8ee6"/><path d="M3 13h26v12a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2Z" fill="#62aaf2"/></svg>'
  };
  OFFICE.atelier = function (host) {
    var w = el('div', 'sui-win sui-app wr-win sl-win at-win'), tm = [];
    var wel = el('div', 'at-wel'); wel.appendChild(img('../appicons/atelier.svg')); wel.appendChild(el('h2', '', 'Atelier')); wel.appendChild(el('p', '', 'Sketch, make patterns, grade sizes and prepare tech packs'));
    var wl = el('div', 'sl-grp at-wl'); AT_NEW.forEach(function (n, i) { var r = el('div', 'sl-r'), g = el('span', 'at-gl'); g.innerHTML = AT_GLYPH[n[0]]; r.appendChild(g); var x = el('div', ''); x.appendChild(el('b', '', n[1])); x.appendChild(el('small', '', n[2])); r.appendChild(x); r.appendChild(icon('go-next-symbolic')); r.style.setProperty('--k', i); wl.appendChild(r); });
    wel.appendChild(wl); var wb = el('div', 'wr-bubs at-wb'); wb.appendChild(bub('list-drag-handle')); wb.appendChild(bub('window-close')); wel.appendChild(wb); w.appendChild(wel);
    var app = el('div', 'at-app'); w.appendChild(app);
    var side = el('div', 'at-side'); app.appendChild(side);
    var grp = function (p, t, s, tail) { var g = el('div', 'sl-grp'), h = el('div', 'sl-gh'), x = el('div', ''); x.appendChild(el('b', '', t)); if (s) x.appendChild(el('small', '', s)); h.appendChild(x); if (tail) h.appendChild(tail); g.appendChild(h); p.appendChild(g); return g; };
    var row = function (g, t, s, tail) { var r = el('div', 'sl-r'), x = el('div', ''); x.appendChild(el('b', '', t)); if (s) x.appendChild(el('small', '', s)); r.appendChild(x); if (tail) r.appendChild(tail); g.appendChild(r); return r; };
    var btn = function (t, cls) { return el('span', 'dr-btn at-btn' + (cls ? ' ' + cls : ''), t); };
    var val = function (t) { var v = el('span', 'sl-val'); v.appendChild(el('span', '', t)); v.appendChild(icon('go-down-symbolic')); return v; };
    var sw = function (c) { var s = el('i', 'at-sw'); s.style.background = c; return s; };
    var pane = function (k) { var p = el('div', 'at-pane ' + k); side.appendChild(p); return p; };
    var PP = pane('pp'); grp(PP, 'Select', 'Click to select, Shift to add, drag base points to move them.');
    var vg = grp(PP, 'Variables', 'Named values such as ease, used in formulas as #name.', btn('Add'));
    [['#ease', '4', '= 4'], ['#armhole', 'bust_circ / 8 + 8', '= 19'], ['#length', 'back_waist_length + waist_to_hip + 4', '= 65'], ['#cap', '#armhole * 0.55', '= 10.45'], ['#bicep', 'upper_arm_circ + 5', '= 33']].forEach(function (v) { var r = el('div', 'at-var'); r.appendChild(el('b', '', v[0])); r.appendChild(el('span', '', v[1])); r.appendChild(el('small', '', v[2])); vg.appendChild(r); });
    var sg = grp(PP, 'Seams', 'Matching edges between pieces, used for sewing in 3D and seam checks.', btn('Keep')); row(sg, 'Front 2, Back 2', '13.5 and 13.5 cm, difference 0', btn('Walk'));
    var PF = pane('pf'), dg = grp(PF, 'Drawings', '', btn('Add'));
    [['Front', 1], ['Back', 0]].forEach(function (d) { var r = el('div', 'sl-r at-dr'), th = el('i', 'at-dth'); r.appendChild(th); var x = el('div', ''); x.appendChild(el('b', '', d[0])); r.appendChild(x); var t = el('span', 'at-dt'); if (d[1]) t.appendChild(icon('object-select-symbolic')); t.appendChild(icon('view-more-symbolic')); r.appendChild(t); dg.appendChild(r); });
    var cw = grp(PF, 'Colorways', '', btn('Duplicate')); row(cw, 'Shown', '', val('Main'));
    var cws = {}; [['Body', 'Natural', '#efe9d9'], ['Trim', 'Ink', '#262a3a'], ['Stitching', 'Tobacco', '#8a6230'], ['Outline', 'Black', '#151515'], ['Lining', 'Red', '#c43a3a']].forEach(function (c) { var t = el('span', 'at-cw'); t.appendChild(icon('preferences-color-symbolic')); var s = sw(c[2]); t.appendChild(s); cws[c[0]] = row(cw, c[0], c[1], t); });
    row(cw, 'Rename Colorway', 'Main', btn('Rename'));
    var P3 = pane('p3'); P3.appendChild(mkSeg('sl-pseg at-gp', ['Garment', 'Product'], 0));
    var av = grp(P3, 'Avatar'); row(av, 'Size', '', val('38')); var ps = el('span', 'at-pose'); ps.appendChild(el('span', 'on', 'A-Pose')); ps.appendChild(el('span', '', 'T-Pose')); row(av, 'Pose', '', ps);
    var fb = grp(P3, 'Fabric'); row(fb, 'Default Fabric', '', val('Cotton Poplin'));
    var fp = grp(P3, 'Fabric per Piece'); ['Front', 'Back', 'Sleeve'].forEach(function (t) { row(fp, t, '', val('Cotton Poplin')); });
    var simB = btn('Simulate', 'acc'), sm = grp(P3, 'Simulation', 'Pieces are placed around the avatar and sewn together. Smaller spacing is finer and slower.', simB);
    var drp = row(sm, 'Draped', 'Largest seam gap 5.7 mm, largest stretch 95%'); drp.classList.add('at-drp'); row(sm, 'Reset the Cloth', 'Puts the pieces back around the avatar', btn('Reset'));
    var pnum = el('span', 'dr-num'); pnum.appendChild(el('span', '', '18')); pnum.appendChild(icon('list-remove-symbolic')); pnum.appendChild(icon('list-add-symbolic')); row(sm, 'Particle Spacing', 'In millimetres', pnum);
    var head = el('div', 'at-head'); app.appendChild(head);
    var bubs = el('div', 'wr-bubs at-bubs'); ['go-previous', 'sidebar-show', 'wr-download', 'edit-undo', 'edit-redo'].forEach(function (n) { bubs.appendChild(bub(n)); });
    var seg = mkSeg('at-seg', ['Sketch', 'Pattern', 'Flats', 'Tech Pack', '3D'], 1); bubs.appendChild(seg);
    var seg2 = mkSeg('at-seg2', ['Draft', 'Pieces', 'Sizes', 'Marker'], 0); bubs.appendChild(seg2);
    ['at-print', 'list-drag-handle', 'window-close'].forEach(function (n) { bubs.appendChild(bub(n)); }); app.appendChild(bubs);
    var r1 = el('div', 'at-row r1'), r2 = el('div', 'at-row r2');
    var dd = function (t, w2) { var d = el('span', 'at-dd'); d.style.width = w2 + 'px'; d.appendChild(el('span', '', t)); d.appendChild(icon('go-down-symbolic')); return d; };
    var tl = function (ic, t) { var d = el('span', 'at-tl'); d.appendChild(icon(ic + '-symbolic')); if (t) d.appendChild(el('span', '', t)); return d; };
    r1.appendChild(dd('Size 38', 120)); r1.appendChild(dd('Centimetres', 150)); r1.appendChild(el('i', 'wr-sep')); r1.appendChild(tl('at-meas', 'Measurements')); r1.appendChild(tl('folder-open')); r1.appendChild(tl('at-cam'));
    r2.appendChild(dd('Size 38', 82)); r2.appendChild(dd('By Measurements', 128)); r2.appendChild(tl('view-refresh', 'Derive Rules')); r2.appendChild(tl('at-table', 'Rule Table')); r2.appendChild(tl('at-thumb')); r2.appendChild(dd('On Grain Line', 130));
    app.appendChild(r1); app.appendChild(r2);
    var cv = el('div', 'at-cv'); app.appendChild(cv);
    var pat = el('div', 'at-patw'); pat.innerHTML = atPattern(); cv.appendChild(pat);
    var page = el('div', 'at-page'); page.innerHTML = atFlat(); cv.appendChild(page);
    var three = el('div', 'at-3d'); three.innerHTML = atAvatar(); app.appendChild(three);
    var tools = el('div', 'at-tools'); app.appendChild(tools);
    var setTools = function (list) { tools.innerHTML = ''; list.forEach(function (n, i) { var t = el('span', i === 0 ? 'on' : ''); t.appendChild(icon(n + '-symbolic')); tools.appendChild(t); }); };
    var foot = el('div', 'at-foot'), fl = el('span', 'at-fl', 'Size 38'); foot.appendChild(fl); var zz = el('span', 'at-zz'); zz.appendChild(icon('zoom-out-symbolic')); var zp = el('span', '', '63%'); zz.appendChild(zp); zz.appendChild(icon('zoom-in-symbolic')); zz.appendChild(el('span', '', 'Fit')); foot.appendChild(zz); app.appendChild(foot);
    var api = offDesk(host, ['Atelier', 'File', 'Edit', 'View', 'Help', 'Window'], 'atelier', w);
    var PAT_T = ['dr-pointer', 'at-pt', 'vc-curve', 'at-piece', 'at-perp', 'window-close', 'at-len', 'at-dart', 'at-table', 'at-ruler'];
    var FLT_T = ['dr-pointer', 'vc-pen', 'vc-pencil', 'at-fold', 'vc-ellipse', 'at-grain', 'at-len', 'vc-dropper', 'vc-text', 'text-x-generic'];
    var sv = pat.querySelector('svg');
    api.frame = function (f) {
      tm.forEach(clearTimeout); tm = [];
      w.classList.toggle('app', f >= 1); w.classList.toggle('sz', f === 2); w.classList.toggle('flt', f === 3); w.classList.toggle('td', f === 4); w.classList.remove('sim', 'drawn');
      var si = f === 3 ? 2 : f === 4 ? 4 : 1; segInd(seg, si); segInd(seg2, f === 2 ? 2 : 0);
      requestAnimationFrame(function () { segInd(seg, si); segInd(seg2, f === 2 ? 2 : 0); });
      setTools(f === 3 ? FLT_T : PAT_T);
      fl.textContent = f === 3 ? 'Front' : 'Size 38'; zp.textContent = f === 3 ? '100%' : '63%';
      sv.classList.remove('draw'); if (f === 1) { void sv.getBBox; sv.getBoundingClientRect(); requestAnimationFrame(function () { sv.classList.add('draw'); }); } else sv.classList.add('draw');
      if (f === 3) { page.classList.remove('drawn'); void page.offsetWidth; tm.push(setTimeout(function () { page.classList.add('drawn'); }, 300)); } else page.classList.add('drawn');
      if (f === 4) { simB.classList.remove('press'); tm.push(setTimeout(function () { simB.classList.add('press'); }, 600)); tm.push(setTimeout(function () { simB.classList.remove('press'); w.classList.add('sim'); }, 850)); }
    };
    api.frame(0);
    return api;
  };
  var KF_LAYERS = [['NORTHWIND S...', [0.4, 1.2, 1.8]], ['Q3 Report', [1.33, 2.07]], ['Accent bar', [0.67, 1.33]], ['Sun', [0, 1.33]]];
  var KF_TITLE = 'NORTHWIND STUDIO';
  var kfClamp = function (x) { return x < 0 ? 0 : x > 1 ? 1 : x; };
  var kfBack = function (x) { var c = 1.70158, d = x - 1; return 1 + (c + 1) * d * d * d + c * d * d; };
  var kfSmooth = function (x) { return x * x * (3 - 2 * x); };
  var kfTc = function (t) { var f = Math.round(t * 30), s = Math.floor(f / 30), r = f % 30; return '0:00:' + (s < 10 ? '0' : '') + s + ':' + (r < 10 ? '0' : '') + r; };
  OFFICE.keyframe = function (host) {
    var w = el('div', 'sui-win sui-app wr-win sl-win kf-win'), tm = [], tok = 0;
    var side = el('div', 'kf-side'); w.appendChild(side);
    var lb = el('div', 'wr-bubs kf-lb'); ['list-add', 'kf-doc-add', 'kf-folder-add', 'system-search'].forEach(function (n) { lb.appendChild(bub(n)); }); side.appendChild(lb);
    side.appendChild(el('div', 'kf-cap', 'Compositions'));
    [['Composition 1', '1920 x 1080, 30 fps, 0:00:10:00'], ['Northwind Opener', '1920 x 1080, 30 fps, 0:00:05:00']].forEach(function (c) { var r = el('div', 'kf-cr'); r.appendChild(icon('kf-comp-symbolic')); var x = el('div', ''); x.appendChild(el('b', '', c[0])); x.appendChild(el('small', '', c[1])); r.appendChild(x); side.appendChild(r); });
    side.appendChild(el('h3', 'kf-nf', 'No Footage Yet'));
    side.appendChild(el('p', 'kf-nfp', 'Bring in video, audio, pictures or vector art to animate in your compositions.'));
    var cg = el('div', 'sl-grp kf-cg');
    var GL = { imp: '<svg viewBox="0 0 36 44"><path d="M4 3h20l9 9v29H4Z" fill="#f4f4f6"/><path d="M24 3v9h9" fill="#dcdce2"/><rect x="9" y="17" width="19" height="15" rx="2" fill="#2b2f3a"/><path d="M16 21v7l6-3.5Z" fill="#f08a2c"/><path d="M9 20h19M9 29h19" stroke="#454b5a" stroke-width="1.2"/></svg>',
      cmp: '<svg viewBox="0 0 36 44"><path d="M4 3h20l9 9v29H4Z" fill="#f4f4f6"/><path d="M24 3v9h9" fill="#dcdce2"/><rect x="9" y="17" width="19" height="14" rx="2" fill="#f5893a"/><path d="M12 27h4v-4h-4ZM18 27h4v-7h-4ZM24 27h2v-5h-2Z" fill="#fff"/></svg>' };
    [['imp', 'Import Footage', 'Video, audio, pictures and SVG files'], ['cmp', 'New Composition', 'Another timeline in this project']].forEach(function (c) { var r = el('div', 'sl-r kf-card'), g = el('span', 'kf-gl'); g.innerHTML = GL[c[0]]; r.appendChild(g); var x = el('div', ''); x.appendChild(el('b', '', c[1])); x.appendChild(el('small', '', c[2])); r.appendChild(x); r.appendChild(icon('go-next-symbolic')); cg.appendChild(r); });
    side.appendChild(cg);
    var view = el('div', 'kf-view'); w.appendChild(view);
    var tools = el('div', 'kf-tools'); ['dr-pointer', 'kf-hand', '|', 'kf-rect', 'vc-ellipse', 'vc-star', 'vc-pen', 'vc-text', '|', 'kf-puppet', 'kf-anchor', 'kf-fit'].forEach(function (n, i) { if (n === '|') { tools.appendChild(el('i', 'kf-tsep')); return; } var t = el('span', i === 0 ? 'on' : ''); t.appendChild(icon(n + '-symbolic')); tools.appendChild(t); }); view.appendChild(tools);
    var comp = el('div', 'kf-comp'); view.appendChild(comp);
    var sun = el('i', 'kf-sun'), abar = el('i', 'kf-abar'); comp.appendChild(el('i', 'kf-band')); comp.appendChild(el('i', 'kf-sea')); comp.appendChild(sun); comp.appendChild(abar);
    var title = el('div', 'kf-title'), letters = [];
    KF_TITLE.split('').forEach(function (ch) { var s = el('span', ch === ' ' ? 'sp' : '', ch === ' ' ? ' ' : ch); title.appendChild(s); letters.push(s); }); comp.appendChild(title);
    var sub = el('div', 'kf-sub', 'Q3 Report  ·  October 2026'); comp.appendChild(sub);
    var sel = el('div', 'kf-sel'); ['nw', 'n', 'ne', 'e', 'se', 's', 'sw', 'w'].forEach(function (k) { sel.appendChild(el('i', k)); }); sel.appendChild(el('b', 'kf-anc')); comp.appendChild(sel);
    var vb = el('div', 'kf-vbar'); var au = el('span', 'kf-chip'); au.appendChild(el('span', '', 'Auto')); au.appendChild(icon('go-down-symbolic')); vb.appendChild(au); vb.appendChild(icon('kf-fit-symbolic'));
    vb.appendChild(el('span', 'kf-tp', 'Transparency')); ['Guides', 'Fit', '100%'].forEach(function (t) { vb.appendChild(el('span', '', t)); });
    var vsel = el('span', 'kf-dim', '... pener'), vms = el('span', 'kf-dim', '144 ms'); vb.appendChild(vsel); vb.appendChild(vms); view.appendChild(vb);
    var insp = el('div', 'kf-insp'); w.appendChild(insp);
    var bubs = el('div', 'wr-bubs kf-bubs'); ['go-previous', 'sidebar-show', 'wr-download', 'edit-undo', 'edit-redo', 'media-playback-start', 'kf-present', 'list-drag-handle', 'window-close'].forEach(function (n) { bubs.appendChild(bub(n, n === 'edit-redo' ? 'dim' : '')); }); insp.appendChild(bubs);
    var tabs = mkSeg('kf-tabs', ['Layer', 'Text', 'Essential', 'Tracker', 'Library'], 0); insp.appendChild(tabs);
    var pane = function (k) { var p = el('div', 'kf-pane ' + k); insp.appendChild(p); return p; };
    var grp = function (p, t, tail) { var g = el('div', 'sl-grp'), h = el('div', 'sl-gh'); h.appendChild(el('b', '', t)); if (tail) h.appendChild(tail); g.appendChild(h); p.appendChild(g); return g; };
    var kv = function (g, k, v) { var r = el('div', 'sl-r kf-kv'), x = el('div', ''); x.appendChild(el('b', '', k)); x.appendChild(el('small', '', v)); r.appendChild(x); g.appendChild(r); return r; };
    var row = function (g, k, tail) { var r = el('div', 'sl-r'); r.appendChild(el('b', '', k)); if (tail) r.appendChild(tail); g.appendChild(r); return r; };
    var num = function (v) { var d = el('span', 'dr-num kf-num'), s = el('span', '', v); d.appendChild(s); d.appendChild(icon('list-remove-symbolic')); d.appendChild(icon('list-add-symbolic')); return { el: d, v: s }; };
    var PL = pane('pl'), lg = grp(PL, 'Northwind Opener'); kv(lg, 'Size', '1920 × 1080'); kv(lg, 'Frame Rate', '30 fps'); kv(lg, 'Duration', '0:00:05:00'); kv(lg, 'Layers', '7');
    var PT = pane('pt'), apply = el('span', 'dr-btn kf-btn', 'Apply'), st = grp(PT, 'Source Text', apply); st.appendChild(el('div', 'kf-src', KF_TITLE));
    var ch = grp(PT, 'Character'); var fnt = el('span', 'kf-fnt'); fnt.appendChild(el('span', '', 'Inter Bold')); fnt.appendChild(el('span', '', '132px')); row(ch, 'Font', fnt);
    var wt = el('span', 'sl-val'); wt.appendChild(el('span', '', 'Bold')); wt.appendChild(icon('go-down-symbolic')); row(ch, 'Weight', wt);
    row(ch, 'Size', num('132').el); var trk = num('20'); row(ch, 'Tracking', trk.el); row(ch, 'Leading', num('158').el);
    var PE = pane('pe'), addP = el('span', 'dr-btn kf-btn off', 'Add Property'), ex = grp(PE, 'Exposed Properties', addP);
    ex.querySelector('.sl-gh').appendChild(el('small', 'kf-exd', 'Properties that Montage and templates can change without opening the composition'));
    var none = el('div', 'kf-none'); none.appendChild(el('b', '', 'No Exposed Properties')); none.appendChild(el('small', '', 'Select a property in the timeline, then press Add Property.')); ex.appendChild(none);
    var exr = el('div', 'kf-exr'); var exx = el('div', ''); exx.appendChild(el('b', '', 'Title')); exx.appendChild(el('small', '', 'NORTHWIND STUDIO, Source Text')); exr.appendChild(exx); exr.appendChild(icon('document-edit-symbolic')); ex.appendChild(exr);
    var saveB = el('span', 'dr-btn kf-btn', 'Save'), tg = grp(PE, 'Template'); var sr = el('div', 'sl-r kf-kv'), sx = el('div', ''); sx.appendChild(el('b', '', 'Save as Motion Template')); sx.appendChild(el('small', '', 'A .keyframe file whose exposed properties Montage can edit')); sr.appendChild(sx); sr.appendChild(saveB); tg.appendChild(sr);
    var toast = el('div', 'of-toast kf-toast'); toast.appendChild(icon('object-select-symbolic')); toast.appendChild(el('span', '', 'Saved Northwind Opener.keyframe, ready in Montage')); w.appendChild(toast);
    var tl = el('div', 'kf-tl'); w.appendChild(tl);
    var tb = el('div', 'kf-tb'); tb.appendChild(mkSeg('kf-tg', ['Timeline', 'Graph'], 0));
    ['media-skip-backward', 'media-seek-backward', 'media-seek-forward', 'media-skip-forward'].forEach(function (n) { var b = el('span', 'kf-tr'); b.appendChild(icon(n + '-symbolic')); tb.appendChild(b); });
    var tcN = el('span', 'kf-tcn', '0:00:00:00'); var tcw = el('span', 'kf-tc'); tcw.appendChild(tcN); tcw.appendChild(el('span', '', ' / 0:00:05:00')); tb.appendChild(tcw);
    tb.appendChild(el('span', 'kf-ao', 'Animated Only')); var zz = el('span', 'kf-zz'); zz.appendChild(icon('zoom-out-symbolic')); zz.appendChild(icon('zoom-in-symbolic')); tb.appendChild(zz); tl.appendChild(tb);
    var rh = el('div', 'kf-rh'), tc2 = el('b', '', '0:00:00:00'), fr = el('span', '', 'Frame 0'); rh.appendChild(tc2); rh.appendChild(fr);
    var rul = el('div', 'kf-rul'); for (var s = 0; s <= 4; s++) { var m = el('span', '', s + 's'); m.style.left = (s * 135) + 'px'; rul.appendChild(m); } rh.appendChild(rul); tl.appendChild(rh);
    var rows = el('div', 'kf-rows'); tl.appendChild(rows);
    var rowEls = KF_LAYERS.map(function (L, i) {
      var r = el('div', 'kf-lr'); r.appendChild(icon('vc-eye-symbolic')); r.appendChild(icon('kf-ring-symbolic')); r.appendChild(icon('kf-lock-symbolic')); r.appendChild(el('i', 'kf-lc')); r.appendChild(icon('kf-tri-symbolic'));
      r.appendChild(el('b', '', (i + 1) + '  ' + L[0])); var sw = el('span', 'kf-sw'); ['Shy', 'fx', 'MB', 'Adj', '3D'].forEach(function (t) { sw.appendChild(el('span', '', t)); }); r.appendChild(sw); r.appendChild(el('span', 'kf-bl', 'Normal'));
      var tr = el('div', 'kf-trk'); L[1].forEach(function (k, j) { var d = el('i', 'kf-key'); d.style.left = (k * 135) + 'px'; d.style.setProperty('--k', i * 3 + j); tr.appendChild(d); }); r.appendChild(tr); rows.appendChild(r); return r;
    });
    var ph = el('div', 'kf-ph'); ph.appendChild(el('i', '')); tl.appendChild(ph);
    var render = function (t) {
      var e = kfSmooth(kfClamp(t / 1.33)); sun.style.transform = 'translate(' + (374 + 40 * (1 - e)).toFixed(1) + 'px,' + (28 + 120 * (1 - e)).toFixed(1) + 'px)';
      abar.style.width = Math.max(0, 140 * kfBack(kfClamp((t - 0.67) / 0.66))).toFixed(1) + 'px';
      letters.forEach(function (l, i) { var a = kfClamp((t - 0.4 - i * 0.06) / 0.28), b = kfBack(a); l.style.opacity = Math.min(1, a * 2.5).toFixed(2); l.style.transform = 'translateY(' + ((1 - b) * 20).toFixed(1) + 'px) scale(' + (0.55 + 0.45 * b).toFixed(3) + ')'; });
      var c = kfClamp((t - 1.33) / 0.74), d = kfSmooth(c); sub.style.opacity = d.toFixed(2); sub.style.transform = 'translateY(' + (10 * (1 - d)).toFixed(1) + 'px)';
      var f = Math.round(t * 30); tcN.textContent = kfTc(t); tc2.textContent = kfTc(t); fr.textContent = 'Frame ' + f; ph.style.left = (518 + t * 135).toFixed(1) + 'px';
      vms.textContent = (20 + ((f * 37) % 120)) + ' ms';
    };
    var play = function (a, b, dur, delay) {
      var my = ++tok; render(a);
      tm.push(setTimeout(function () { var t0 = performance.now(); var step = function (now) { if (my !== tok) return; var p = kfClamp((now - t0) / dur); render(a + (b - a) * p); if (p < 1) requestAnimationFrame(step); }; requestAnimationFrame(step); }, delay));
    };
    var api = offDesk(host, ['Keyframe', 'File', 'Edit', 'Composition', 'Layer', 'Animation', 'View', 'Help', 'Window'], 'keyframe', w);
    api.frame = function (f) {
      tm.forEach(clearTimeout); tm = []; tok++;
      var ti = f === 2 ? 1 : f === 3 ? 2 : 0; segInd(tabs, ti); requestAnimationFrame(function () { segInd(tabs, ti); });
      w.classList.toggle('txt', f === 2); w.classList.toggle('ess', f === 3); w.classList.toggle('sel', f >= 2); w.classList.remove('exp', 'saved');
      rowEls[0].classList.toggle('on', f >= 2); vsel.textContent = f >= 2 ? '...TUDIO' : '... pener';
      addP.classList.add('off'); saveB.classList.remove('press'); addP.classList.remove('press'); trk.v.textContent = '40'; title.style.letterSpacing = '';
      if (f === 0) play(0, 37 / 30, 2600, 450);
      else if (f === 1) play(37 / 30, 2.8, 2600, 350);
      else render(2.8);
      if (f === 2) {
        trk.v.textContent = '20'; title.style.letterSpacing = '0.5px';
        tm.push(setTimeout(function () { var v = 20; var it = setInterval(function () { v += 2; trk.v.textContent = String(v); title.style.letterSpacing = (0.5 + (v - 20) * 0.05).toFixed(2) + 'px'; if (v >= 40) clearInterval(it); }, 55); tm.push(it); }, 900));
      }
      if (f === 3) {
        tm.push(setTimeout(function () { addP.classList.remove('off'); }, 500));
        tm.push(setTimeout(function () { addP.classList.add('press'); }, 900));
        tm.push(setTimeout(function () { addP.classList.remove('press'); w.classList.add('exp'); }, 1120));
        tm.push(setTimeout(function () { saveB.classList.add('press'); }, 2100));
        tm.push(setTimeout(function () { saveB.classList.remove('press'); w.classList.add('saved'); }, 2320));
      }
    };
    api.frame(0);
    return api;
  };
  SintyUI.lift = function (host, sel, delay) {
    clearTimeout(host._liftT);
    [].forEach.call(host.querySelectorAll('.sui-lifted'), function (n) { n.classList.remove('sui-lifted'); n.classList.add('sui-landing'); setTimeout(function () { n.classList.remove('sui-landing'); if (n._liftPos) { n.style.position = ''; n._liftPos = 0; } }, 650); });
    host.classList.remove('sui-lifting');
    if (!sel) return;
    host._liftT = setTimeout(function () {
      var list = host.querySelectorAll(sel); if (!list.length) return;
      host.classList.add('sui-lifting');
      [].forEach.call(list, function (n) { if (getComputedStyle(n).position === 'static') { n.style.position = 'relative'; n._liftPos = 1; } n.classList.remove('sui-landing'); n.classList.add('sui-lifted'); });
    }, delay == null ? 650 : delay);
  };
  var liftSeq = 0;
  SintyUI.liftNode = function (host, nodes, delay) {
    nodes = [].concat(nodes).filter(Boolean);
    if (!nodes.length) return SintyUI.lift(host, null);
    var id = 'l' + (++liftSeq);
    nodes.forEach(function (n) { n.setAttribute('data-lf', id); });
    SintyUI.lift(host, '[data-lf="' + id + '"]', delay);
  };
  var rowOf = function (n) { while (n && n.classList && !n.classList.contains('sui-row')) n = n.parentNode; return n && n.classList ? n : null; };
  SintyUI.rowOf = rowOf;
  var LT_MAIL = [
    ['Marta Lindqvist', 'Q3 report: final numbers', 'Hi Alex, The finance team signed off on the Q3 figures this morning. Revenue closed at...', '09:12', 1, 0, 'att'],
    ['Jonas Weber, Alex Rivera', 'Re: Lisbon workshop, 2 to 4 December', 'Done, the studio is yours. I will send the address and a map on Monday. Jonas', '08:30', 1, 3, ''],
    ['Sofia Marino', 'Invitation: Q3 board review, Mon 16 No...', 'Hi Alex, The board review moved to Monday at 15:00 in meeting room 2. We will walk thr...', 'Yesterday', 1, 0, 'att'],
    ['Priya Nair', 'Roadmap 2027 slides, round two', 'Alex, I reworked the roadmap deck after Tuesday’s feedback: the timeline is on one ...', 'Wed', 0, 0, ''],
    ['Daniel Okafor', 'Invoice 2026-118', 'Hello, Please find my invoice for the October illustrations. Payment within 30 days to the ...', 'Wed', 0, 0, 'att'],
    ['Luca Bianchi', 'Brand photos from the harbour shoot', 'Ciao Alex, The photos from Saturday are ready. I picked my favourite twenty, the res...', 'Tue', 0, 0, ''],
    ['Emma Clarke', 'Contract renewal for 2027', 'Hi Alex, Attached is the renewal for next year, same terms as this one with the new rate...', 'Tue', 0, 0, '']
  ];
  var LT_HOME = [['tool', 'lt-new', 'New Message'], '|', ['tool', 'user-trash'], ['tool', 'lt-archive'], ['tool', 'lt-junk'], ['tool', 'edit-clear-all'], '|', ['tool', 'lt-reply'], ['tool', 'lt-replyall'], ['tool', 'lt-forward'], '|', ['tool', 'folder', 'Move', 1, 'mv'], ['tool', 'document-new', '', 1], ['tool', 'go-next', '', 1], '|', ['tool', 'lt-unread'], ['tool', 'starred'], ['tool', 'alarm', '', 1]];
  OFFICE.lettere = function (host) {
    var w = el('div', 'sui-win sui-app wr-win sl-win lt-win'), tm = [];
    var side = el('div', 'sl-side lt-side'), ad = bub('list-add'); ad.classList.add('sl-plus'); side.appendChild(ad);
    side.appendChild(el('h6', 'lt-th', 'ON THIS COMPUTER'));
    var badge = null;
    [['lt-inbox', 'Inbox'], ['document-edit', 'Drafts'], ['lt-send', 'Sent'], ['lt-archive', 'Archive'], ['lt-junk', 'Junk'], ['user-trash', 'Trash']].forEach(function (r, i) {
      var n = el('div', 'lt-nav' + (i ? '' : ' on')); n.style.top = (88 + i * 38) + 'px'; n.appendChild(icon(r[0] + '-symbolic')); n.appendChild(el('span', '', r[1]));
      if (!i) { badge = el('small', '', '3'); n.appendChild(badge); } side.appendChild(n);
    });
    w.appendChild(side);
    w.appendChild(el('div', 'wr-head sl-head lt-head'));
    var bubs = el('div', 'wr-bubs');
    var seg = mkSeg('wr-seg lt-seg', ['Home', 'Send / Receive', 'Folder', 'View'], 0); bubs.appendChild(seg);
    var srch = el('span', 'sui-bub sui-ssearch lt-search'); srch.appendChild(icon('system-search-symbolic'));
    var sph = el('span', 'ph', 'Search Mail, try from: or has:attac...'), sty = el('span', 'typed', ''); srch.appendChild(sph); srch.appendChild(sty);
    var sclr = icon('edit-clear-symbolic'); sclr.classList.add('lt-clr'); srch.appendChild(sclr); bubs.appendChild(srch);
    bubs.appendChild(bub('list-drag-handle')); bubs.appendChild(bub('window-close')); w.appendChild(bubs);
    var ribs = el('div', 'wr-ribs sl-ribs lt-ribs'), rh = buildRibbon(LT_HOME); rh.classList.add('on'); ribs.appendChild(rh); w.appendChild(ribs);
    var mv = rh.querySelector('.mv');
    var list = el('div', 'lt-list'), rows = [];
    LT_MAIL.forEach(function (m, i) {
      var r = el('div', 'lt-row'); r.style.setProperty('--k', i);
      var top = el('div', 'lt-top'); top.appendChild(el('b', '', m[0]));
      var meta = el('span', 'lt-meta'); if (m[5]) meta.appendChild(el('em', 'lt-cnt', String(m[5]))); if (m[6]) meta.appendChild(icon('lt-attach-symbolic')); meta.appendChild(el('span', '', m[3])); top.appendChild(meta);
      r.appendChild(top); r.appendChild(el('div', 'lt-sub', m[1])); r.appendChild(el('p', 'lt-pre', m[2])); r.appendChild(el('i', 'lt-dot'));
      list.appendChild(r); rows.push(r);
    });
    w.appendChild(list);
    var read = el('div', 'lt-read'); w.appendChild(read);
    var pane = function (cls) { var p = el('div', 'lt-pane ' + cls); read.appendChild(p); return p; };
    var pw = pane('lt-welcome'), wi = img('../appicons/lettere.svg'); wi.className = 'lt-wi'; pw.appendChild(wi);
    pw.appendChild(el('h2', '', 'No Message Selected')); pw.appendChild(el('p', '', 'Choose a message from the list. Use the arrow keys, or J and K, to move between messages. Hold Ctrl or Shift to choose several.'));
    var wl = el('div', 'lt-wl');
    [['lt-c-new', 'New Message', 'Write to someone'], ['lt-c-sync', 'Sync Now', 'Check every account for new mail'], ['lt-c-search', 'Search Mail', 'Find a message by sender, subject or words']].forEach(function (c, i) {
      var r = el('div', 'lt-wr'); r.style.setProperty('--k', i); r.appendChild(img(c[0] + '.svg')); var tx = el('div', ''); tx.appendChild(el('b', '', c[1])); tx.appendChild(el('small', '', c[2])); r.appendChild(tx); r.appendChild(icon('go-next-symbolic')); wl.appendChild(r);
    });
    pw.appendChild(wl);
    var card = function (p, ini, name, mail, date, open, body, k) {
      var c = el('div', 'lt-card' + (open ? ' open' : '')); c.style.setProperty('--k', k || 0);
      var h = el('div', 'lt-ch'); h.appendChild(el('span', 'lt-av', ini)); h.appendChild(el('b', '', name)); h.appendChild(el('span', 'lt-mail', mail)); h.appendChild(el('span', 'lt-add', 'Add to Contacts'));
      if (open === 2) h.appendChild(el('span', 'lt-date in', date)); c.appendChild(h);
      if (open !== 2) c.appendChild(el('div', 'lt-date', date));
      if (open) {
        c.appendChild(el('div', 'lt-to', 'To: Alex Rivera'));
        var pl = el('div', 'lt-pills'); ['Reply', 'Reply All', 'Forward', 'Translate'].forEach(function (t) { pl.appendChild(el('span', '', t)); }); c.appendChild(pl);
        var bd = el('div', 'lt-body'); body.forEach(function (t) { bd.appendChild(el('p', '', t)); }); c.appendChild(bd);
      } else c.appendChild(el('p', 'lt-prev', body));
      p.appendChild(c); return c;
    };
    var chip = function (ic, n, s, k) { var c = el('div', 'lt-chip'); c.style.setProperty('--k', k || 0); c.appendChild(img('../formats/' + ic + '.svg')); var t = el('div', ''); t.appendChild(el('b', '', n)); t.appendChild(el('small', '', s)); c.appendChild(t); c.appendChild(icon('folder-open-symbolic')); c.appendChild(icon('wr-download-symbolic')); return c; };
    var pi = pane('lt-inv'); pi.appendChild(el('h1', '', 'Invitation: Q3 board review, Mon 16 Nov 15:00'));
    var iv = el('div', 'lt-ivb'); iv.appendChild(img('../formats/text-calendar.svg')); var ivt = el('div', ''); ivt.appendChild(el('b', '', 'Q3 board review')); ivt.appendChild(el('span', '', 'Monday 16 November 2026, 15:00 - 16:00')); ivt.appendChild(el('small', '', 'Meeting room 2')); ivt.appendChild(el('small', '', 'Organizer: Sofia Marino')); iv.appendChild(ivt); pi.appendChild(iv);
    pi.appendChild(el('p', 'lt-note', 'You were invited. Your answer goes back to the organizer.'));
    var ib = el('div', 'lt-ibtn'), acc = null; ['Accept', 'Tentative', 'Decline', 'Propose New Time...', 'Open in Calendar'].forEach(function (t, i) { var b = el('span', i ? '' : 'acc', t); if (!i) acc = b; ib.appendChild(b); }); pi.appendChild(ib);
    var ich = el('div', 'lt-chips'); ich.appendChild(chip('text-calendar', 'invite.ics', '417 bytes')); pi.appendChild(ich);
    card(pi, 'S', 'Sofia Marino', 'sofia@northwind.studio', 'Thursday 12 November 2026, 10:00', 1, ['Hi Alex,', 'The board review moved to Monday at 15:00 in meeting room 2. We will walk through the Q3 report together.', 'Sofia']);
    var pt = pane('lt-thr'); pt.appendChild(el('h1', '', 'Re: Lisbon workshop, 2 to 4 December'));
    card(pt, 'J', 'Jonas Weber', 'jonas@harbourline.eu', 'Thursday 12 November 2026, 16:40', 0, 'Hello Alex, We would love to host your team in Lisbon for the design workshop. The studio by th...', 0);
    card(pt, 'A', 'Alex Rivera', 'alex@northwind.studio', 'Thursday 12 November 2026, 17:05', 0, 'Hi Jonas, Yes please, book it. We will be six people. Alex > We would love to host your team in Li...', 1);
    card(pt, 'J', 'Jonas Weber', 'jonas@harbourline.eu', 'Friday 13 November 2026, 08:30', 2, ['Done, the studio is yours. I will send the address and a map on Monday.', 'Jonas'], 2);
    var pa = pane('lt-att'); pa.appendChild(el('h1', '', 'Q3 report: final numbers'));
    var ach = el('div', 'lt-chips'); ach.appendChild(chip('application-vnd.openxmlformats-officedocument.wordprocessingml.document', 'Q3 Report.docx', '37.3 kB', 0)); ach.appendChild(chip('application-vnd.oasis.opendocument.spreadsheet', 'Budget 2026.csv', '323 bytes', 1)); ach.appendChild(el('span', 'lt-saveall', 'Save All...')); pa.appendChild(ach);
    card(pa, 'M', 'Marta Lindqvist', 'marta@northwind.studio', 'Friday 13 November 2026, 09:12', 1, ['Hi Alex,', 'The finance team signed off on the Q3 figures this morning. Revenue closed at 412,000 euro, 15% up on Q2, and churn stayed under 3%.', 'I attached the report with the budget table. Could you add the highlights before Friday’s board call?', 'Thanks,\nMarta']);
    var dlg = el('div', 'lt-dlg'), dh = el('div', 'lt-dh'); dh.appendChild(el('b', '', 'Daily Summary')); dh.appendChild(icon('window-close-symbolic')); dlg.appendChild(dh);
    dlg.appendChild(el('h5', '', 'Friday, 11/13/26'));
    var g1 = el('div', 'lt-dg'); g1.appendChild(el('div', 'lt-dgh', 'Unread Mail')); var ur = el('div', 'lt-dr ic'); ur.appendChild(icon('lt-unread-symbolic')); ur.appendChild(el('span', '', '3 Unread Messages')); g1.appendChild(ur);
    [['Q3 report: final numbers', 'Marta Lindqvist'], ['Re: Lisbon workshop, 2 to 4 December', 'Jonas Weber'], ['Invitation: Q3 board review, Mon 16 Nov 15:00', 'Sofia Marino']].forEach(function (r, i) { var d = el('div', 'lt-dr'); d.style.setProperty('--k', i + 1); d.appendChild(el('span', '', r[0])); d.appendChild(el('small', '', r[1])); g1.appendChild(d); });
    dlg.appendChild(g1);
    var g2 = el('div', 'lt-dg'); g2.appendChild(el('div', 'lt-dgh', 'Today’s Appointments and Tasks'));
    ['Book the Lisbon trip', 'Send the Q3 report to the board', 'Review the roadmap slides'].forEach(function (t, i) { var d = el('div', 'lt-dr ck'); d.style.setProperty('--k', i + 4); d.appendChild(icon('object-select-symbolic')); var x = el('div', ''); x.appendChild(el('span', '', t)); x.appendChild(el('small', '', 'Due Today')); d.appendChild(x); g2.appendChild(d); });
    dlg.appendChild(g2); w.appendChild(dlg);
    var api = offDesk(host, ['Lettere', 'File', 'Edit', 'View', 'Message', 'Tools', 'Account', 'Help', 'Window'], 'lettere', w);
    var paneOn = function (p) { [pw, pi, pt, pa].forEach(function (x) { x.classList.toggle('on', x === p); }); };
    var unread = function (n) { rows.forEach(function (r, i) { r.classList.toggle('un', i < 3 && n.indexOf(i) >= 0); }); badge.textContent = n.length ? String(n.length) : ''; };
    api.frame = function (f) {
      tm.forEach(clearTimeout); tm = [];
      var fix = function () { segInd(seg, 0); }; fix(); requestAnimationFrame(fix);
      dlg.classList.toggle('on', f === 0);
      unread([[0, 1, 2], [0, 1], [0], [], []][f]);
      rows.forEach(function (r, i) { r.classList.toggle('sel', (f === 1 && i === 2) || (f === 2 && i === 1) || (f === 3 && i === 0)); r.classList.remove('gone'); });
      if (f === 4) tm.push(setTimeout(function () { rows.forEach(function (r, i) { r.classList.toggle('gone', !LT_MAIL[i][6]); }); }, 1350));
      mv.classList.toggle('dim', f === 0 || f === 4);
      paneOn([pw, pi, pt, pa, pw][f]);
      acc.classList.remove('press', 'done'); acc.textContent = 'Accept';
      if (f === 1) { tm.push(setTimeout(function () { acc.classList.add('press'); }, 1500)); tm.push(setTimeout(function () { acc.classList.remove('press'); acc.classList.add('done'); acc.textContent = 'Accepted'; }, 1750)); }
      srch.classList.toggle('focus', f === 4); sty.textContent = ''; sph.style.display = f === 4 ? 'none' : ''; srch.classList.toggle('has', false);
      if (f === 4) 'has:attachment'.split('').forEach(function (c, k) { tm.push(setTimeout(function () { sty.textContent = 'has:attachment'.slice(0, k + 1); srch.classList.add('has'); }, 300 + k * 70)); });
    };
    api.frame(0);
    return api;
  };
  var mtN = 0;
  var mtAurora = function () {
    var u = 'mta' + (++mtN), d = document.createElement('div'); d.className = 'mt-aur';
    var st = ''; for (var i = 0; i < 46; i++) { var x = (i * 137.5) % 1000, y = (i * 71.3) % 300; st += '<circle cx="' + x.toFixed(0) + '" cy="' + y.toFixed(0) + '" r="' + (i % 3 ? 1 : 1.6) + '"/>'; }
    d.innerHTML = '<svg viewBox="0 0 1000 562" preserveAspectRatio="xMidYMid slice"><defs><linearGradient id="' + u + 's" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#05070d"/><stop offset=".7" stop-color="#0b1220"/><stop offset="1" stop-color="#05060a"/></linearGradient>' +
      '<linearGradient id="' + u + 'g" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#1fd6a0" stop-opacity=".2"/><stop offset=".45" stop-color="#2cf0b2"/><stop offset="1" stop-color="#12b58a" stop-opacity=".5"/></linearGradient>' +
      '<linearGradient id="' + u + 'p" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#5a2fd0" stop-opacity=".9"/><stop offset=".6" stop-color="#8a4dff"/><stop offset="1" stop-color="#3b2aa8" stop-opacity=".4"/></linearGradient>' +
      '<filter id="' + u + 'b" x="-10%" y="-60%" width="120%" height="220%"><feGaussianBlur stdDeviation="14"/></filter><filter id="' + u + 'c" x="-10%" y="-60%" width="120%" height="220%"><feGaussianBlur stdDeviation="5"/></filter></defs>' +
      '<rect width="1000" height="562" fill="url(#' + u + 's)"/><g fill="#cfe6ff" opacity=".55">' + st + '</g>' +
      '<g class="mt-rib r1"><path d="M-40 250C120 120 300 90 470 170S800 330 1040 120" fill="none" stroke="url(#' + u + 'g)" stroke-width="70" filter="url(#' + u + 'b)"/><path d="M-40 250C120 120 300 90 470 170S800 330 1040 120" fill="none" stroke="#7dffd2" stroke-width="7" opacity=".8" filter="url(#' + u + 'c)"/></g>' +
      '<g class="mt-rib r2"><path d="M-40 330C160 230 330 250 520 300S820 280 1040 210" fill="none" stroke="url(#' + u + 'p)" stroke-width="60" filter="url(#' + u + 'b)"/><path d="M-40 330C160 230 330 250 520 300S820 280 1040 210" fill="none" stroke="#c49bff" stroke-width="5" opacity=".7" filter="url(#' + u + 'c)"/></g>' +
      '<g class="mt-rib r3"><path d="M-40 200C200 260 380 140 600 210S880 160 1040 260" fill="none" stroke="#1a9fd8" stroke-width="40" opacity=".45" filter="url(#' + u + 'b)"/></g>' +
      '<path d="M0 470L80 452 130 462 210 440 300 458 380 446 470 466 560 450 650 462 760 444 860 460 1000 448V562H0Z" fill="#06080b"/></svg>';
    return d;
  };
  var mtWave = function (w, h, seed) {
    var r = seed, rnd = function () { r = (r * 9301 + 49297) % 233280; return r / 233280; }, d = '', mid = h / 2;
    for (var x = 1; x < w; x += 2.4) { var a = (0.15 + rnd() * 0.85) * (0.35 + 0.65 * Math.abs(Math.sin(x * 0.05 + seed))) * mid * 0.85; d += 'M' + x.toFixed(1) + ' ' + (mid - a).toFixed(1) + 'V' + (mid + a).toFixed(1); }
    var s = document.createElementNS('http://www.w3.org/2000/svg', 'svg'); s.setAttribute('viewBox', '0 0 ' + w + ' ' + h); s.setAttribute('preserveAspectRatio', 'none');
    s.innerHTML = '<path d="' + d + '" stroke="rgba(255,255,255,.55)" stroke-width="1" fill="none"/><path d="M0 ' + mid + 'H' + w + '" stroke="#f2d64b" stroke-width="2"/>';
    return s;
  };
  var MT_CAP = [['0:00:01', 'Every winter the sky over the fjord starts to move.'], ['0:00:04', 'We waited three nights for this one.'], ['0:00:07', 'Then it came all at once.'], ['0:00:11', 'Horizon, a Northwind short.']];
  OFFICE.montage = function (host) {
    var w = el('div', 'sui-win sui-app wr-win sl-win mt-win'), tm = [], tok = 0;
    var bubs = el('div', 'wr-bubs mt-bubs'); ['go-previous', 'sidebar-show', 'wr-download', 'edit-undo', 'edit-redo'].forEach(function (n) { bubs.appendChild(bub(n)); });
    bubs.appendChild(mkSeg('mt-mseg', ['Edit', 'Clip', 'Insert', 'Markers', 'View'], 0));
    var rec = bub('media-record', 'mt-rec'); bubs.appendChild(rec);
    bubs.appendChild(el('span', 'sui-bub mt-exp', 'Export...')); bubs.appendChild(bub('view-app-grid')); bubs.appendChild(bub('window-close')); w.appendChild(bubs);
    var tools = el('div', 'mt-tools');
    [['mt-sel', 'on'], ['mt-next'], ['mt-ripple'], ['mt-split'], ['media-playlist-shuffle'], ['edit-cut'], '|', ['view-grid', 'on'], ['insert-link', 'on'], '|', ['edit-cut'], ['process-stop'], ['edit-clear-all'], ['open-menu'], 'io', '|', ['list-add'], ['edit-paste'], ['mt-next']].forEach(function (t) {
      if (t === '|') { tools.appendChild(el('i', 'mt-tsep')); return; }
      if (t === 'io') { var s = el('span', 'mt-io'); s.appendChild(el('span', '', 'In to Out')); s.appendChild(icon('go-down-symbolic')); tools.appendChild(s); return; }
      var b = el('span', 'mt-tl' + (t[1] ? ' on' : '')); b.appendChild(icon(t[0] + '-symbolic')); tools.appendChild(b);
    });
    w.appendChild(tools);
    var mon = function (cls, lab, tc, pic, ctl) {
      var m = el('div', 'mt-mon ' + cls), v = el('div', 'mt-pv'); v.appendChild(pic); v.appendChild(el('span', 'mt-lab', lab)); var t = el('span', 'mt-tc', tc); v.appendChild(t); m.appendChild(v);
      var c = el('div', 'mt-ctl'); ctl.forEach(function (n) { var s = el('span', n.length < 4 ? 'tx' : ''); if (n.length < 4) s.textContent = n; else s.appendChild(icon(n + '-symbolic')); c.appendChild(s); }); m.appendChild(c); w.appendChild(m); return { m: m, tc: t, c: c };
    };
    var src = mon('src', 'Source', '00:00:00:00', phPhoto(), ['In', 'Out', 'media-seek-backward', 'media-playback-start', 'media-seek-forward', 'list-add', 'edit-paste']);
    var aur = mtAurora(), prg = mon('prg', 'Program', '00:00:09:01', aur, ['media-seek-backward', 'media-playback-start', 'media-seek-forward']);
    var tlh = el('div', 'mt-tlh'), ttc = el('b', '', '00:00:09:01'); tlh.appendChild(ttc);
    for (var s = 0; s < 6; s++) { var mk = el('span', 'mt-mk', '00:00:' + s + '0'); mk.style.left = (200 + s * 153.3) + 'px'; tlh.appendChild(mk); }
    w.appendChild(tlh);
    var trk = el('div', 'mt-trk');
    var TR = [['V2', 0, 66], ['V1', 68, 72], ['A1', 142, 70], ['A2', 214, 66]];
    var trows = TR.map(function (t, i) {
      var r = el('div', 'mt-tr' + (i === 1 ? ' v1' : '')); r.style.top = t[1] + 'px'; r.style.height = t[2] + 'px';
      var hd = el('div', 'mt-th'); hd.appendChild(el('b', '', t[0])); if (i > 1) hd.appendChild(el('small', '', '+0 dB'));
      var sl = el('i', 'mt-sl' + (i > 1 ? ' a' : '')); sl.appendChild(el('i', '')); hd.appendChild(sl); r.appendChild(hd); trk.appendChild(r); return r;
    });
    var v1 = el('div', 'mt-clip mt-vc'); v1.appendChild(el('b', '', 'Horizon Reel.webm')); var th = el('div', 'mt-th3'); th.appendChild(phPhoto()); th.appendChild(phPhoto()); th.appendChild(mtAurora()); v1.appendChild(th); trk.appendChild(v1);
    var a1 = el('div', 'mt-clip mt-ac'); a1.appendChild(el('b', '', 'Horizon Reel.webm')); a1.appendChild(mtWave(240, 40, 3)); trk.appendChild(a1);
    var a2 = el('div', 'mt-clip mt-ac b'); a2.appendChild(el('b', '', 'Northwind Theme.flac')); a2.appendChild(mtWave(560, 40, 9)); trk.appendChild(a2);
    var caps = MT_CAP.map(function (c, i) { var e = el('div', 'mt-cc', c[1]); e.style.left = (200 + [1, 4, 7, 11][i] * 15.33) + 'px'; e.style.width = (i === 3 ? 60 : 44) + 'px'; e.style.setProperty('--k', i); trk.appendChild(e); return e; });
    var ph = el('div', 'mt-ph'); ph.appendChild(el('i', '')); trk.appendChild(ph);
    w.appendChild(trk);
    w.appendChild(el('i', 'mt-hs')); var stat = el('div', 'mt-stat', 'Imported 2 files.'); w.appendChild(stat);
    var insp = el('div', 'mt-insp'); w.appendChild(insp);
    var tabs = mkSeg('mt-tabs', ['Edit', 'Colour', 'Audio', 'Captions', 'Review'], 0); insp.appendChild(tabs);
    var pane = function (k) { var p = el('div', 'mt-pane ' + k); insp.appendChild(p); return p; };
    var grp = function (p, t, tail, sub) { var g = el('div', 'sl-grp mt-g'), h = el('div', 'sl-gh' + (tail ? ' mt-gt' : '')), x = el('div', ''); x.appendChild(el('b', '', t)); if (sub) x.appendChild(el('small', '', sub)); h.appendChild(x); if (tail) h.appendChild(tail); g.appendChild(h); p.appendChild(g); return g; };
    var row = function (g, k, sub, tail) { var r = el('div', 'sl-r'), x = el('div', ''); x.appendChild(el('b', '', k)); if (sub) x.appendChild(el('small', '', sub)); r.appendChild(x); if (tail) r.appendChild(tail); g.appendChild(r); return r; };
    var val = function (t, ic) { var v = el('span', 'mt-val'); v.appendChild(el('span', '', t)); v.appendChild(icon((ic || 'mt-down') + '-symbolic')); return v; };
    var P0 = pane('p0'); P0.appendChild(el('h2', 'mt-h', 'Horizon Reel.webm')); P0.appendChild(el('div', 'mt-tcs', '00:00:00:00   00:00:16:00'));
    var g0 = grp(P0, 'Clip'); var nm = el('div', 'mt-name'); nm.appendChild(el('b', '', 'Name')); nm.appendChild(el('span', '', 'Name')); g0.appendChild(nm);
    var en = el('span', 'sui-switch on'); row(g0, 'Enabled', 'Disabled clips are skipped in playback and export', en); row(g0, 'Label', '', val('None', 'pan-down'));
    var g1 = grp(P0, 'Motion'), scaleV = null, scaleK = null;
    [['Position X', 'px', '0'], ['Position Y', 'px', '0'], ['Scale', '%', '100.00'], ['Width', '%', '100.00'], ['Height', '%', '100.00']].forEach(function (m) {
      var n = el('span', 'dr-num mt-num'), v = el('span', '', m[2]); n.appendChild(v); n.appendChild(icon('list-remove-symbolic')); n.appendChild(icon('list-add-symbolic'));
      var tail = el('span', 'mt-kv'); tail.appendChild(n); var k = el('span', 'mt-key'); k.appendChild(icon('mt-key-symbolic')); tail.appendChild(k);
      row(g1, m[0], m[1], tail); if (m[0] === 'Scale') { scaleV = v; scaleK = k; }
    });
    var P1 = pane('p1'), g2 = grp(P1, 'Scopes'), scope = el('div', 'mt-scope'); g2.appendChild(scope); row(g2, 'Scope', '', val('Waveform'));
    var dots = ''; for (var x = 0; x < 350; x += 1.6) for (var j = 0; j < 4; j++) { var base = 128 - 40 * Math.exp(-Math.pow((x - 250) / 60, 2)) - 25 * Math.exp(-Math.pow((x - 160) / 30, 2)) - 10 * Math.sin(x * 0.07); var y = base + ((x * 31 + j * 57) % 60) - 8; dots += '<circle cx="' + x.toFixed(1) + '" cy="' + y.toFixed(1) + '" r=".9"/>'; }
    scope.innerHTML = '<svg viewBox="0 0 352 200" preserveAspectRatio="none"><path d="M0 50H352M0 100H352M0 150H352" stroke="rgba(255,255,255,.12)"/><g class="mt-sd" fill="#7fe3a4" opacity=".75">' + dots + '</g></svg>';
    var g3 = grp(P1, 'Sequence Colour'); row(g3, 'Colour Space', 'HDR sequences export as 10 bit PQ or HLG', val('Rec.709 SDR'));
    var g4 = grp(P1, 'Primary Correction'); row(g4, 'Add Primary Correction', 'Exposure, contrast, saturation and white balance', icon('go-next-symbolic'));
    var P2 = pane('p2'), g5 = grp(P2, 'Mixer'), mix = el('div', 'mt-mix'), meters = [];
    ['A1', 'A2', 'Master'].forEach(function (n, i) {
      var c = el('div', 'mt-ch'); c.appendChild(el('b', '', n));
      if (i < 2) { var pn = el('i', 'mt-pan'); pn.appendChild(el('i', '')); c.appendChild(pn); } else c.appendChild(el('i', 'mt-pan none'));
      var fd = el('div', 'mt-fd'); fd.appendChild(el('span', 'mt-z', '0')); var tr = el('i', 'mt-ftr'); tr.appendChild(el('i', 'mt-ffill')); tr.appendChild(el('i', 'mt-fk')); fd.appendChild(tr);
      var mt = el('i', 'mt-met'); var ml = el('i', 'l'), mr = el('i', 'r'); mt.appendChild(ml); mt.appendChild(mr); fd.appendChild(mt); meters.push([ml, mr]); c.appendChild(fd);
      c.appendChild(el('span', 'mt-db', '+0.0 dB'));
      if (i < 2) { var ms = el('div', 'mt-ms'); ms.appendChild(el('span', '', 'M')); ms.appendChild(el('span', '', 'S')); c.appendChild(ms); c.appendChild(val('Master', 'go-down')); c.appendChild(val('No Role', 'go-down')); }
      mix.appendChild(c);
    });
    g5.appendChild(mix); var wa = el('span', 'sui-switch'); row(g5, 'Write Automation', 'Fader moves during playback write keyframes', wa);
    var g6 = grp(P2, 'Loudness'), lr = row(g6, 'Measured', 'Play the sequence to measure its loudness'), lval = el('span', 'mt-lufs', '-14.1 LUFS'); lr.appendChild(lval);
    var P3 = pane('p3'), trb = el('span', 'dr-btn mt-btn', 'Transcribe'), g7 = grp(P3, 'Transcript', trb, 'This clip has no transcript yet.'), trr = g7.querySelector('.sl-gh');
    var bar = el('i', 'mt-bar'); bar.appendChild(el('i', '')); trr.appendChild(bar);
    row(g7, 'Create Captions', 'Turn the transcripts of the sequence into captions', icon('go-next-symbolic'));
    var pl = el('span', 'mt-plus'); pl.appendChild(icon('list-add-symbolic')); var g8 = grp(P3, 'Captions', pl, 'No captions yet. Transcribe a clip or import a subtitle file.');
    var clist = MT_CAP.map(function (c, i) { var r = el('div', 'mt-cl'); r.appendChild(el('small', '', c[0])); r.appendChild(el('span', '', c[1])); r.style.setProperty('--k', i); g8.appendChild(r); return r; });
    var g9 = grp(P3, 'Subtitle Files'); ['Import SRT or WebVTT...', 'Export SRT...', 'Export WebVTT...'].forEach(function (t) { row(g9, t, '', icon('go-next-symbolic')); });
    var fm = el('div', 'fm-menu mt-fmenu'), sub = el('div', 'fm-menu mt-smenu'), expRow = null;
    [['New Window'], '|', ['New Project', 'Ctrl+Alt+N'], ['New Sequence...', 'Ctrl+N'], ['Open...', 'Ctrl+O'], ['New Window'], '|', ['Save', 'Ctrl+S'], ['Save As...', 'Shift+Ctrl+S'], '|', ['Import', '>'], ['Export', '>'], ['Export Queue'], '|', ['Print Storyboard...', 'Ctrl+P'], '|', ['Close Project', 'Ctrl+W'], ['Close Window'], ['Quit', 'Ctrl+Q']].forEach(function (m, i) {
      if (m === '|') { fm.appendChild(el('i', 'sep')); return; }
      var it = el('div', 'mi'); it.appendChild(el('span', '', m[0])); if (m[1]) { if (m[1] === '>') it.appendChild(icon('go-next-symbolic')); else it.appendChild(el('small', '', m[1])); } it.style.setProperty('--k', i); fm.appendChild(it); if (m[0] === 'Export') expRow = it;
    });
    [['Media...', 'Ctrl+M'], ['Current Frame as PNG...'], ['Subtitles as SRT...'], ['Subtitles as WebVTT...'], ['OpenTimelineIO...'], ['OpenTimelineIO Bundle (OTIOZ)...'], ['EDL CMX3600...'], ['Final Cut Pro XML...'], ['FCPXML...'], ['AAF...'], ['Review Package...']].forEach(function (m, i) {
      var it = el('div', 'mi'); it.appendChild(el('span', '', m[0])); if (m[1]) it.appendChild(el('small', '', m[1])); it.style.setProperty('--k', i); sub.appendChild(it);
    });
    w.appendChild(fm); w.appendChild(sub);
    var tcStr = function (f) { var s = Math.floor(f / 30), r = f % 30; return '00:00:' + (s < 10 ? '0' : '') + s + ':' + (r < 10 ? '0' : '') + r; };
    var setT = function (f) { var t = tcStr(f); prg.tc.textContent = t; ttc.textContent = t; ph.style.left = (200 + f / 30 * 15.33).toFixed(1) + 'px'; aur.style.setProperty('--t', (f / 30).toFixed(3)); };
    var run = function (f0, f1, dur, delay, each) {
      var my = ++tok; setT(f0);
      tm.push(setTimeout(function () { var t0 = performance.now(); var step = function (now) { if (my !== tok) return; var p = Math.min(1, (now - t0) / dur), f = Math.round(f0 + (f1 - f0) * p); setT(f); if (each) each(p, now); if (p < 1) requestAnimationFrame(step); }; requestAnimationFrame(step); }, delay));
    };
    var api = offDesk(host, ['Montage', 'File', 'Edit', 'Clip', 'View', 'Markers', 'Help', 'Window'], 'montage', w);
    api.frame = function (f) {
      tm.forEach(clearTimeout); tm = []; tok++;
      var ti = f === 4 ? 3 : f; segInd(tabs, ti); requestAnimationFrame(function () { segInd(tabs, ti); });
      w.className = w.className.replace(/\bmf\d\b/g, '').trim() + ' mf' + ti;
      w.classList.remove('sel', 'kon', 'tx', 'txd', 'menu', 'sub', 'meas', 'wa');
      scaleV.textContent = '100.00'; en.classList.add('on'); trb.classList.remove('press'); wa.classList.remove('on');
      meters.forEach(function (m) { m[0].style.height = m[1].style.height = '0%'; });
      setT(271);
      if (f === 0) {
        tm.push(setTimeout(function () { w.classList.add('sel'); }, 500));
        tm.push(setTimeout(function () { w.classList.add('kon'); }, 1500));
        tm.push(setTimeout(function () { var v = 100; var it = setInterval(function () { v += 0.75; scaleV.textContent = v.toFixed(2); aur.style.setProperty('--z', (v / 100).toFixed(3)); if (v >= 112) clearInterval(it); }, 40); tm.push(it); }, 1800));
      }
      if (f === 1) run(271, 330, 3200, 500);
      if (f === 2) {
        tm.push(setTimeout(function () { wa.classList.add('on'); }, 600));
        run(271, 360, 3400, 500, function (p, now) { meters.forEach(function (m, i) { var a = 45 + 30 * Math.abs(Math.sin(now / (130 + i * 40))) + 15 * Math.sin(now / 57 + i); m[0].style.height = a.toFixed(0) + '%'; m[1].style.height = (a - 6 + 10 * Math.sin(now / 83)).toFixed(0) + '%'; }); if (p >= 1) w.classList.add('meas'); });
      }
      if (f === 3) {
        tm.push(setTimeout(function () { trb.classList.add('press'); }, 600));
        tm.push(setTimeout(function () { trb.classList.remove('press'); w.classList.add('tx'); }, 820));
        tm.push(setTimeout(function () { w.classList.add('txd'); }, 2100));
      }
      if (f === 4) {
        w.classList.add('txd');
        tm.push(setTimeout(function () { w.classList.add('menu'); }, 200));
        tm.push(setTimeout(function () { w.classList.add('sub'); }, 1300));
      }
      if (expRow) expRow.classList.toggle('hl', f === 4);
    };
    api.frame(0);
    return api;
  };
  var wvAmp = function (x, seed) {
    var beat = (x % 62) / 62, hit = Math.exp(-beat * 9), body = 0.35 + 0.25 * Math.sin(x * 0.031 + seed);
    var r = Math.sin(x * 12.9898 + seed * 78.233) * 43758.5453; r -= Math.floor(r);
    var lead = x < 122 ? 0.45 : 1;
    return Math.min(1, lead * (body * (0.55 + 0.45 * r) + (x > 120 ? hit * (0.35 + 0.65 * r) : 0)));
  };
  var wvSvg = function (w, h, seed, cls) {
    var d = '', mid = h / 2;
    for (var x = 0.5; x < w; x += 1.4) { var a = wvAmp(x * (995 / w), seed) * mid * 0.92; if (a < 1) a = 1; d += 'M' + x.toFixed(1) + ' ' + (mid - a).toFixed(1) + 'V' + (mid + a).toFixed(1); }
    var s = document.createElementNS('http://www.w3.org/2000/svg', 'svg'); s.setAttribute('viewBox', '0 0 ' + w + ' ' + h); s.setAttribute('preserveAspectRatio', 'none'); s.setAttribute('class', cls || '');
    s.innerHTML = '<path d="' + d + '" stroke="currentColor" stroke-width="1.5" fill="none"/>';
    return s;
  };
  var wvSpec = function () {
    var c = document.createElement('canvas'); c.width = 995; c.height = 255; c.className = 'wv-spec';
    var g = c.getContext('2d'); g.fillStyle = '#0a0410'; g.fillRect(0, 0, 995, 255);
    for (var x = 0; x < 995; x += 2) {
      var beat = (x % 62) / 62, hit = Math.exp(-beat * 8), on = x > 122;
      for (var y = 0; y < 255; y += 2) {
        var f = 1 - y / 255, e = Math.pow(1 - f, 2.4) * 0.95;
        if (y > 200) e += 0.25; if (Math.abs(y - 150) < 6 || Math.abs(y - 128) < 4) e += 0.3;
        if (on) e += hit * 0.75 * Math.pow(1 - f * 0.55, 1.5);
        e *= 0.75 + 0.35 * Math.abs(Math.sin(x * 0.7 + y * 0.31));
        if (!on && y < 120) e *= 0.25;
        e = Math.max(0, Math.min(1, e));
        var r = Math.round(30 + 225 * Math.min(1, e * 1.35)), gg = Math.round(10 + 170 * Math.max(0, e - 0.55) * 2), b = Math.round(40 + 130 * Math.min(1, e * 1.6) - 70 * Math.max(0, e - 0.6));
        g.fillStyle = 'rgb(' + r + ',' + Math.min(200, gg) + ',' + b + ')'; g.fillRect(x, y, 2, 2);
      }
    }
    return c;
  };
  var WV_LOUD = [['Integrated', '-19.5 LUFS'], ['Short Term Maximum', '-18.2 LUFS'], ['Momentary Maximum', '-16.7 LUFS'], ['Loudness Range', '3.1 LU'], ['True Peak', '-0.8 dBTP']];
  OFFICE.wave = function (host) {
    var w = el('div', 'sui-win sui-app wr-win sl-win wv-win'), tm = [], tok = 0;
    var bubs = el('div', 'wr-bubs wv-bubs'); bubs.appendChild(bub('go-previous')); bubs.appendChild(mkSeg('wv-m', ['Waveform', 'Multitrack', 'Mixer'], 0));
    var mseg = mkSeg('wv-e', ['Edit', 'Effects', 'Restore', 'View'], 0); bubs.appendChild(mseg);
    ['wr-download', 'media-record', 'view-app-grid', 'window-close'].forEach(function (n) { bubs.appendChild(bub(n, n === 'media-record' ? 'mt-rec' : '')); }); w.appendChild(bubs);
    var mkTools = function (cls, list) {
      var t = el('div', 'wv-tools ' + cls);
      list.forEach(function (x) {
        if (x === '|') { t.appendChild(el('i', 'mt-tsep')); return; }
        if (x[0] === '#') { var s = el('span', 'wv-tt'); if (x[2]) s.appendChild(icon(x[2] + '-symbolic')); s.appendChild(el('span', '', x[1])); t.appendChild(s); return; }
        var b = el('span', 'mt-tl' + (x[1] ? ' on' : '')); b.appendChild(icon(x[0] + '-symbolic')); t.appendChild(b);
      });
      w.appendChild(t); return t;
    };
    mkTools('ed', [['edit-undo'], ['edit-redo'], '|', ['edit-cut'], ['edit-copy'], ['edit-paste'], ['process-stop'], '|', ['#', 'Silence'], ['#', 'Crop'], ['zoom-fit-best'], '|', ['#', 'Marker', 'mark-location'], ['#', 'Split at Markers'], '|', ['wv-sel', 1], ['wv-marq'], ['wv-bubble'], ['view-more']]);
    var vt = mkTools('vw', [['#', 'Both', ''], '|', ['zoom-out'], ['zoom-in'], ['zoom-fit-best'], '|', ['wv-spec'], ['view-fullscreen']]);
    var both = vt.querySelector('.wv-tt'); both.classList.add('both'); both.appendChild(icon('go-down-symbolic'));
    var ov = el('div', 'wv-ov'); ov.appendChild(wvSvg(995, 36, 1)); w.appendChild(ov);
    var rul = el('div', 'wv-rul'); for (var k = 0; k < 8; k++) { var m = el('span', '', '0:' + (k < 2 ? '0' : '') + (k * 5)); m.style.left = (3 + k * 134.8) + 'px'; rul.appendChild(m); } w.appendChild(rul);
    var area = el('div', 'wv-area'); w.appendChild(area);
    area.appendChild(el('i', 'wv-hd l')); area.appendChild(el('i', 'wv-hd r'));
    var ch1 = el('div', 'wv-ch c1'), ch2 = el('div', 'wv-ch c2'); ch1.appendChild(wvSvg(995, 220, 1)); ch2.appendChild(wvSvg(995, 220, 1.4)); area.appendChild(ch1); area.appendChild(el('i', 'wv-sep')); area.appendChild(ch2);
    var sp = el('div', 'wv-sp'); sp.appendChild(wvSpec()); ['20k', '10k', '5k', '2k', '1k', '500', '100'].forEach(function (t, i) { var s = el('span', '', t); s.style.top = ([2, 27, 52, 85, 110, 135, 193][i] / 2.55).toFixed(1) + '%'; sp.appendChild(s); }); area.appendChild(sp);
    var ph = el('i', 'wv-ph'); area.appendChild(ph);
    var tr = el('div', 'wv-tr'); ['wv-first', 'media-playback-start', 'media-playback-stop', 'wv-last', 'media-record', 'media-playlist-repeat', 'alarm'].forEach(function (n) { var s = el('span', ''); s.appendChild(icon(n + '-symbolic')); tr.appendChild(s); });
    var tt = el('b', 'wv-time', '00:00:00.000'); tr.appendChild(tt); tr.appendChild(el('span', 'wv-info', '0:36.923, 48000 Hz, Stereo')); var pb = el('i', 'wv-pb'); pb.appendChild(el('i', '')); tr.appendChild(pb); w.appendChild(tr);
    var insp = el('div', 'wv-insp'); w.appendChild(insp);
    var tabs = mkSeg('wv-tabs', ['Effects', 'Clip', 'Loudness', 'Markers'], 0); insp.appendChild(tabs); var kb = bub('view-more', 'wv-kb'); insp.appendChild(kb);
    var pane = function (k) { var p = el('div', 'wv-pane ' + k); insp.appendChild(p); return p; };
    var plusB = function () { var p = el('span', 'mt-plus wv-pl'); p.appendChild(icon('list-add-symbolic')); return p; };
    var dots = function () { var p = el('span', 'mt-plus wv-pl'); p.appendChild(icon('view-more-symbolic')); return p; };
    var hdr = function (g, t, sub, tails) { var h = el('div', 'sl-gh mt-gt'), x = el('div', ''); x.appendChild(el('b', '', t)); if (sub) x.appendChild(el('small', '', sub)); h.appendChild(x); var tl = el('span', 'wv-tails'); tails.forEach(function (q) { tl.appendChild(q); }); h.appendChild(tl); g.appendChild(h); return h; };
    var P0 = pane('p0'), rack = el('div', 'sl-grp mt-g wv-rack'); P0.appendChild(rack);
    var addB = plusB(); var rh = hdr(rack, 'Effects Rack', 'Add an equalizer, dynamics, reverb, restoration or a plugin.', [addB, dots()]);
    var eqh = el('div', 'wv-eqh'); var esw = el('span', 'sui-switch on'); eqh.appendChild(esw); eqh.appendChild(el('b', '', 'Parametric Equalizer')); eqh.appendChild(icon('go-up-symbolic')); eqh.appendChild(icon('view-more-symbolic')); rack.appendChild(eqh);
    var eq = el('div', 'wv-eq'); rack.appendChild(eq);
    var eqs = document.createElementNS('http://www.w3.org/2000/svg', 'svg'); eqs.setAttribute('viewBox', '0 0 357 168'); eq.appendChild(eqs);
    var grid = ''; for (var gx = 1; gx < 9; gx++) grid += 'M' + (gx * 39.7).toFixed(1) + ' 0V168'; for (var gy = 1; gy < 4; gy++) grid += 'M0 ' + gy * 42 + 'H357';
    eqs.innerHTML = '<path d="' + grid + '" stroke="currentColor" stroke-opacity=".12"/><path class="wv-eqf" fill="currentColor" fill-opacity=".1"/><path class="wv-eqc" fill="none" stroke-width="2"/>';
    var BANDS = [[118, 2], [166, 3], [203, 4], [249, 5], [285, 6], [321, 7]], nodes = BANDS.map(function (b) { var n = el('span', 'wv-node', String(b[1])); eq.appendChild(n); return n; });
    var bandG = 0;
    var drawEq = function (gn) {
      var mid = 84, d = '', pts = [];
      for (var x = 0; x <= 357; x += 3) { var y = mid - gn * 3.6 * Math.exp(-Math.pow((x - 203) / 34, 2)); pts.push([x, y]); d += (x ? 'L' : 'M') + x + ' ' + y.toFixed(1); }
      eqs.querySelector('.wv-eqc').setAttribute('d', d); eqs.querySelector('.wv-eqf').setAttribute('d', d + 'L357 ' + mid + 'L0 ' + mid + 'Z');
      BANDS.forEach(function (b, i) { var y = mid - gn * 3.6 * Math.exp(-Math.pow((b[0] - 203) / 34, 2)); nodes[i].style.left = (b[0] / 357 * 100).toFixed(2) + '%'; nodes[i].style.top = (y / 168 * 100).toFixed(2) + '%'; });
    };
    var bp = el('div', 'wv-bp'); rack.appendChild(bp);
    var brow = el('div', 'wv-br'); brow.appendChild(el('b', '', 'Band')); var bv = el('span', 'mt-val'); bv.appendChild(el('span', '', 'Band 4')); bv.appendChild(icon('mt-down-symbolic')); brow.appendChild(bv); bp.appendChild(brow);
    var b4 = el('div', 'wv-br s'); b4.appendChild(el('span', '', 'Band 4')); b4.appendChild(el('span', 'sui-switch on')); bp.appendChild(b4);
    var shp = el('div', 'wv-br s'); shp.appendChild(el('span', '', 'Shape')); var sv = el('span', 'mt-val'); sv.appendChild(el('span', '', 'Bell')); sv.appendChild(icon('go-down-symbolic')); shp.appendChild(sv); bp.appendChild(shp);
    var sliders = {};
    [['Frequency', '1000 Hz', 0.56], ['Gain', '0.0 dB', 0.5], ['Width', '0.90 Q', 0.42], ['Output', '0.00 dB', 0.5]].forEach(function (s) {
      var r = el('div', 'wv-sr'), top = el('div', ''); top.appendChild(el('span', '', s[0])); var v = el('span', '', s[1]); top.appendChild(v); r.appendChild(top);
      var t = el('i', 'wv-st'); var f = el('i', 'f'), k = el('i', 'k'); t.appendChild(f); t.appendChild(k); r.appendChild(t); bp.appendChild(r);
      var set = function (p) { f.style.width = (p * 100) + '%'; k.style.left = (p * 100) + '%'; }; set(s[2]); sliders[s[0]] = { v: v, set: set };
    });
    var rg = el('div', 'sl-grp mt-g wv-rend'); P0.appendChild(rg); rg.appendChild(el('div', 'sl-gh')).appendChild(el('b', '', 'Render'));
    var ar = el('div', 'sl-r'), ax = el('div', ''); ax.appendChild(el('b', '', 'Apply to Selection')); ax.appendChild(el('small', '', 'Writes the rack into the audio')); ar.appendChild(ax); ar.appendChild(el('span', 'wv-apply', 'Apply')); rg.appendChild(ar);
    var P2 = pane('p2'), gauge = el('div', 'wv-gauge'); P2.appendChild(gauge);
    var C = 2 * Math.PI * 110, ARC = C * 0.75;
    gauge.innerHTML = '<svg viewBox="0 0 260 240"><g transform="rotate(135 130 125)"><circle cx="130" cy="125" r="110" fill="none" stroke="currentColor" stroke-opacity=".14" stroke-width="16" stroke-dasharray="' + ARC.toFixed(1) + ' ' + C.toFixed(1) + '" stroke-linecap="round"/><circle class="wv-ga" cx="130" cy="125" r="110" fill="none" stroke-width="16" stroke-dasharray="0 ' + C.toFixed(1) + '" stroke-linecap="round"/><circle class="wv-gs" cx="130" cy="125" r="93" fill="none" stroke-width="4" stroke-dasharray="0 ' + (2 * Math.PI * 93).toFixed(1) + '" stroke-linecap="round"/><circle cx="130" cy="125" r="110" fill="none" stroke="#5fc79a" stroke-width="16" stroke-dasharray="0 ' + (ARC * 0.505).toFixed(1) + ' ' + (ARC * 0.06).toFixed(1) + ' ' + C.toFixed(1) + '"/></g></svg>';
    var gv = el('b', 'wv-gv', '-70.0'); gauge.appendChild(gv); gauge.appendChild(el('span', 'wv-gl', 'LUFS integrated')); gauge.appendChild(el('span', 'wv-gt', 'Target -16'));
    var mg = el('div', 'sl-grp mt-g wv-meas'); P2.appendChild(mg); var anB = el('span', 'dr-btn mt-btn', 'Analyze'); hdr(mg, 'Measurement', 'EBU R128 and ITU-R BS.1770', [anB]);
    var lv = WV_LOUD.map(function (l, i) { var r = el('div', 'sl-r'); r.appendChild(el('b', '', l[0])); var v = el('span', 'wv-lv', l[1]); v.style.setProperty('--k', i); r.appendChild(v); mg.appendChild(r); return v; });
    var ng = el('div', 'sl-grp mt-g'); P2.appendChild(ng); ng.appendChild(el('div', 'sl-gh')).appendChild(el('b', '', 'Normalize')); var nr = el('div', 'sl-r'); nr.appendChild(el('b', '', 'Target')); var nv = el('span', 'mt-val'); nv.appendChild(el('span', '', 'Podcast, -16 LUFS')); nv.appendChild(icon('mt-down-symbolic')); nr.appendChild(nv); ng.appendChild(nr);
    var setG = function (p) {
      gauge.querySelector('.wv-ga').setAttribute('stroke-dasharray', (ARC * 0.47 * p).toFixed(1) + ' ' + C.toFixed(1));
      gauge.querySelector('.wv-gs').setAttribute('stroke-dasharray', (2 * Math.PI * 93 * 0.75 * 0.5 * p).toFixed(1) + ' ' + (2 * Math.PI * 93).toFixed(1));
      gv.textContent = (-70 + 50.5 * p).toFixed(1);
    };
    var anim = function (dur, delay, fn) { var my = tok; tm.push(setTimeout(function () { var t0 = performance.now(); var step = function (now) { if (my !== tok) return; var p = Math.min(1, (now - t0) / dur); fn(p); if (p < 1) requestAnimationFrame(step); }; requestAnimationFrame(step); }, delay)); };
    var ease = function (p) { return 1 - Math.pow(1 - p, 3); };
    var api = offDesk(host, ['Wave', 'File', 'Edit', 'Effects', 'View', 'Transport', 'Help', 'Window'], 'wave', w);
    api.frame = function (f) {
      tm.forEach(clearTimeout); tm = []; tok++;
      var ti = f === 2 ? 2 : 0; segInd(tabs, ti); segInd(mseg, f === 0 ? 0 : 3); requestAnimationFrame(function () { segInd(tabs, ti); segInd(mseg, f === 0 ? 0 : 3); });
      w.classList.toggle('vw', f >= 1); w.classList.toggle('lo', f === 2); w.classList.toggle('eq', f === 3); w.classList.remove('draw', 'run', 'done', 'gain');
      addB.classList.remove('press'); anB.classList.remove('press'); tt.textContent = '00:00:00.000'; ph.style.left = '0px'; setG(f === 2 ? 0 : 1); drawEq(f === 3 ? 0 : 11.6); sliders.Gain.set(0.5); sliders.Gain.v.textContent = '0.0 dB';
      void w.offsetWidth;
      if (f === 0) {
        w.classList.add('draw');
        anim(3000, 1100, function (p) { ph.style.left = (p * 995).toFixed(1) + 'px'; var s = p * 36.923; tt.textContent = '00:00:' + (s < 10 ? '0' : '') + s.toFixed(3); });
      }
      if (f === 1) w.classList.add('run');
      if (f === 2) {
        tm.push(setTimeout(function () { anB.classList.add('press'); }, 500));
        tm.push(setTimeout(function () { anB.classList.remove('press'); w.classList.add('done'); }, 720));
        anim(1800, 760, function (p) { setG(ease(p)); });
      }
      if (f === 3) {
        tm.push(setTimeout(function () { addB.classList.add('press'); }, 400));
        tm.push(setTimeout(function () { addB.classList.remove('press'); w.classList.add('gain'); }, 620));
        anim(1700, 1500, function (p) { var g = 11.6 * ease(p); drawEq(g); sliders.Gain.set(0.5 + 0.38 * ease(p)); sliders.Gain.v.textContent = g.toFixed(1) + ' dB'; });
      }
    };
    api.frame(0);
    return api;
  };
  var AW = {};
  var awI = function (n, cls) { var i = el('img', cls || 'aw-ci'); i.src = base + n + '.svg'; i.alt = ''; return i; };
  var awAdd = function (p, kids) { (kids || []).forEach(function (k) { if (k) p.appendChild(typeof k === 'string' ? document.createTextNode(k) : k); }); return p; };
  var h = function (tag, cls, kids) { var e = el(tag, cls); if (typeof kids === 'string') e.textContent = kids; else awAdd(e, kids); return e; };
  var awDn = function (t) { return h('em', 'aw-dn', [t, icon('pan-down-symbolic')]); };
  var awBubs = function (w, list) {
    var b = h('div', 'aw-bubs');
    list.forEach(function (x) {
      if (typeof x !== 'string') { b.appendChild(x); return; }
      if (x.indexOf('search:') === 0) { var s = h('span', 'sui-bub sui-ssearch aw-search'); s.appendChild(icon('system-search-symbolic')); var p = x.slice(7).split('|'); s.appendChild(h('span', p[1] ? 'typed' : 'ph', p[1] || p[0])); if (p[1]) s.appendChild(icon('edit-clear-symbolic')); b.appendChild(s); return; }
      if (x.indexOf('txt:') === 0) { b.appendChild(h('span', 'sui-bub aw-tb', x.slice(4))); return; }
      b.appendChild(bub(x));
    });
    w.appendChild(b); return b;
  };
  var awNav = function (side, rows) {
    rows.forEach(function (r) {
      if (typeof r === 'string') { side.appendChild(h('div', 'aw-cap', r)); return; }
      var e = h('div', 'aw-nav' + (r.on ? ' on' : '') + (r.sub ? ' sub' : ''));
      if (r.i) e.appendChild(icon(r.i + '-symbolic'));
      e.appendChild(h('span', '', r.t)); if (r.n != null) e.appendChild(h('small', '', String(r.n))); if (r.x) e.appendChild(icon(r.x + '-symbolic'));
      side.appendChild(e);
    });
  };
  var awCheck = function (on) { var c = h('i', 'aw-ck' + (on ? ' on' : '')); c.appendChild(icon('object-select-symbolic')); return c; };
  var awTitle = function (p, t, s) { p.appendChild(h('h1', 'aw-h1', t)); if (s) p.appendChild(h('div', 'aw-sub', s)); };
  var awPinB = function () { var b = h('span', 'sui-bub ic aw-pinb'); b.appendChild(icon('aw-pin-symbolic')); return b; };
  var NOTES = [['Launch plan', '10/06/26', 'Goals Ship the beta before ...', 'Work › Projects', 1], ['Trip to Lisbon', '10/05/26', 'Things to see Alfama Belem ...', 'Personal › Travel', 1], ['Weekly sync', '10/05/26', 'Attendees: Anna, Luca, Sara...', 'Work'], ['Retrospective', '10/05/26', 'What went well Fast reviews...', 'Work › Projects'], ['Reading list', '10/05/26', 'The Design of Everyday Thi...', 'Personal'], ['Groceries', '10/04/26', 'Bread Coffee Apples Olive oil', 'Personal']];
  AW.notes = function (w, j) {
    var nav = j > 0, lx = nav ? 272 : 0;
    if (nav) { var sd = h('div', 'aw-side'); sd.style.width = '272px'; awNav(sd, [{ i: 'view-list', t: 'All Pages', n: 6, on: j !== 3 }, { i: 'aw-pin', t: 'Pinned', n: 2 }, { i: 'document-edit', t: 'Quick Notes' }, { i: 'aw-tag', t: 'Tags' }, { i: 'user-trash', t: 'Recycle Bin' }, 'Notebooks', { i: 'accessories-dictionary', t: 'Personal', n: 3, x: 'pan-down' }, { i: 'x-office-document', t: 'Travel', n: 1, sub: 1, on: j === 3 }, { i: 'accessories-dictionary', t: 'Work', n: 3, x: 'pan-down' }, { i: 'x-office-document', t: 'Projects', n: 2, sub: 1 }, { i: 'list-add', t: 'New Notebook' }]); sd.appendChild(h('div', 'aw-foot', [icon('computer-symbolic'), h('span', '', 'Not Synced')])); w.appendChild(sd); }
    var ls = h('div', 'aw-list aw-nl'); ls.style.left = lx + 'px'; ls.style.width = (nav ? 301 : 302) + 'px'; w.appendChild(ls);
    if (!nav) { var tg = bub('sidebar-show'); tg.classList.add('aw-tog'); ls.appendChild(tg); }
    awTitle(ls, j === 3 ? 'Travel' : 'All Pages', j === 3 ? '1 page' : '6 pages');
    var order = j === 3 ? [1] : j === 2 ? [0, 1, 5, 2, 3, 4] : [0, 1, 2, 3, 4, 5], sel = j === 0 ? 0 : j === 1 || j === 3 ? 1 : 5;
    order.forEach(function (k, i) {
      var n = NOTES[k], r = h('div', 'aw-nr' + (k === sel ? ' on' : '')); r.style.setProperty('--k', i);
      r.appendChild(h('b', '', n[0])); if (n[4]) { var pi = icon('aw-pin-symbolic'); pi.classList.add('aw-pinc'); r.appendChild(pi); }
      r.appendChild(h('div', '', [h('strong', '', j === 2 && k === 5 ? '00:48' : j === 3 ? '03:48' : n[1]), ' ' + n[2]])); if (j !== 3) r.appendChild(h('small', '', n[3])); ls.appendChild(r);
    });
    ls.appendChild(h('div', 'aw-add', [icon('list-add-symbolic'), h('span', '', 'Add Page')]));
    var ed = h('div', 'aw-ed'); ed.style.left = (lx + 302) + 'px'; w.appendChild(ed);
    var tb = h('div', 'aw-ntb');
    [['Body', 92], ['Font', 86], ['11', 34]].forEach(function (d) { var s = h('span', 'aw-dd', [h('span', '', d[0]), icon('pan-down-symbolic')]); s.style.width = d[1] + 'px'; tb.appendChild(s); });
    tb.appendChild(h('i', 'aw-sep')); (nav ? ['format-text-bold', 'format-text-italic', 'format-text-underline'] : ['format-text-bold', 'format-text-italic', 'format-text-underline', 'format-text-strikethrough', 'aw-code', 'format-text-color', 'aw-hl', 'edit-clear-all']).forEach(function (n) { tb.appendChild(h('span', 'aw-tbi', [icon(n + '-symbolic')])); });
    tb.appendChild(h('span', 'aw-tbi aw-more', [icon('view-more-symbolic')])); ed.appendChild(tb);
    var pg = h('div', 'aw-page'); ed.appendChild(pg);
    var chk = function (items) { items.forEach(function (it, i) { var r = h('div', 'aw-cl' + (it[1] ? ' done' : '') + (it[2] ? ' tick' : '')); r.style.setProperty('--k', i); r.appendChild(awCheck(it[1])); r.appendChild(h('span', '', it[0])); pg.appendChild(r); }); };
    if (j === 0) {
      awAdd(pg, [h('h1', '', 'Launch plan'), h('div', 'aw-date', 'Tuesday,   6 October 2026   05:00'), h('h2', '', 'Goals'), h('p', '', ['• Ship the beta before ', h('b', '', 'October 15'), ' with two pilot customers']), h('p', '', '• Decide the pricing for the yearly plan'), h('h2', '', 'Checklist')]);
      chk([['Draft the announcement', 1, 1], ['Security review'], ['Book the launch call']]);
      awAdd(pg, [h('h2', '', 'Steps'), h('p', 'aw-ol', [h('i', '', '1.'), ' Freeze the features']), h('p', 'aw-ol', [h('i', '', '2.'), ' Run the pilots']), h('p', 'aw-ol', [h('i', '', '3.'), ' Collect feedback'])]);
    } else if (j === 1 || j === 3) {
      awAdd(pg, [h('h1', '', 'Trip to Lisbon'), h('div', 'aw-date', 'Monday,   5 October 2026   08:00'), h('h2', '', 'Things to see')]);
      chk([['Alfama'], ['Belem tower'], ['LX Factory']]); awAdd(pg, [h('h2', '', 'Food'), h('p', '', '• Pasteis de nata, obviously')]);
      if (j === 3) { var tp = h('p', 'aw-typ'); pg.appendChild(tp); w.typeLine = tp; }
    } else {
      awAdd(pg, [h('h1', '', 'Groceries'), h('div', 'aw-date', 'Sunday,   4 October 2026   18:00'), h('div', 'aw-gap')]);
      chk([['Bread'], ['Coffee'], ['Apples', 1, 1], ['Olive oil']]);
    }
    awBubs(w, [mkSeg('aw-seg', ['Home', 'Insert', 'Draw', 'View'], 0), 'search:Search Notes', 'list-add', awPinB(), 'view-more', 'user-trash', 'view-app-grid', 'window-close']);
    return { play: function () { w.querySelectorAll('.aw-cl.tick').forEach(function (r) { r.classList.remove('done'); r.querySelector('.aw-ck').classList.remove('on'); setTimeout(function () { r.classList.add('done'); r.querySelector('.aw-ck').classList.add('on'); }, 900); }); } };
  };
  var CAL_EV = { 4: [['g', '', 'Holiday']], 5: [['o', '14:00', 'Interview']], 6: [['b', '09:00', 'Team sta...']], 8: [['g', '10:00', 'Family bru...']], 9: [['b', '08:00', 'Morning run'], ['b', '09:00', 'Team stan...'], ['o', '10:00', 'Design rev...'], ['m', '', '1 more']], 10: [['o', '10:00', 'Call with R...'], ['o', '14:00', 'Release pl...'], ['g', '18:00', 'Climbing']], 11: [['b', '09:00', 'Team stan...'], ['g', '12:00', 'Lunch with...'], ['b', '19:00', 'Dinner wit...']], 12: [['o', '09:00', 'Standup'], ['p', '15:00', 'Quarterly ...'], ['g', '19:00', 'Parent me...']], 13: [['n', '', 'Book the Lisbon...'], ['n', '', 'Send the Q3 rep...'], ['n', '', 'Review the road...'], ['m', '', '5 more']], 14: [['n', '', 'Call the plumber'], ['n', '', 'Book the dentist'], ['n', '', 'Update the relea...'], ['m', '', '1 more']], 15: [['n', '', 'Plan the weeken...'], ['n', '', 'Send the Q4 bu...'], ['g', '12:00', 'Lunch at N...']], 16: [['n', '', 'Renew the pass...'], ['o', '11:00', 'Dentist']], 17: [['n', '', 'Buy a gift for No...'], ['b', '09:00', 'Team stan...']], 18: [['p', '16:00', 'Workshop:...']], 19: [['n', '', 'Plan the Lisbon ...'], ['g', '19:00', 'Dinner wit...']], 20: [['n', '', 'Prepare the acc...']], 22: [['o', '10:00', 'Release pl...']], 23: [['b', '08:00', 'Team stan...']], 24: [['g', '17:00', 'Yoga']], 25: [['n', '', 'Renew the car in...'], ['r', '08:00', 'Trip to Lis...']], 26: [['r', '', 'Lisbon']], 29: [['r', '', 'Mom birthday']] };
  var awMini = function (side) {
    var m = h('div', 'aw-mini'); m.appendChild(h('div', 'aw-mh', [icon('go-previous-symbolic'), h('b', '', 'November 2026'), h('small', '', 'Today'), icon('go-next-symbolic')]));
    var g = h('div', 'aw-mg'); 'MTWTFSS'.split('').forEach(function (d) { g.appendChild(h('span', 'hd', d)); });
    for (var i = 0; i < 6; i++) g.appendChild(h('span', '', ''));
    for (var d = 1; d <= 30; d++) g.appendChild(h('span', (d === 14 ? 'td' : '') + ([4, 5, 6, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 22, 23, 24, 25, 26, 29].indexOf(d) >= 0 ? ' ev' : ''), String(d)));
    m.appendChild(g); side.appendChild(m);
    var grp = function (t, rows) { var c = h('div', 'aw-cg'); c.appendChild(h('b', '', t)); rows.forEach(function (r, i) { var e = h('div', 'aw-cr'); e.style.setProperty('--k', i); e.appendChild(h('i', 'dot ' + r[1])); e.appendChild(h('span', '', [r[0], r[2] ? h('small', '', r[2]) : null])); e.appendChild(h('span', 'sui-switch on')); e.appendChild(icon('view-more-symbolic')); c.appendChild(e); }); side.appendChild(c); };
    grp('Calendars', [['Local', 'b', 'Default'], ['Tasks', 'n']]); grp('Sinty Cloud', [['Personal', 'b'], ['Work', 'o'], ['Family', 'g']]);
    side.appendChild(h('div', 'aw-cbtn', [h('span', '', 'New Calendar'), h('span', '', 'Import')]));
  };
  AW.calendar = function (w, j) {
    var sd = h('div', 'aw-side aw-cside'); sd.style.width = '264px'; awMini(sd); w.appendChild(sd);
    var mn = h('div', 'aw-cmain'); w.appendChild(mn);
    if (j === 0) {
      var hd = h('div', 'aw-mhd'); ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'].forEach(function (d) { hd.appendChild(h('span', '', d)); }); mn.appendChild(hd);
      var g = h('div', 'aw-month');
      for (var c = 0; c < 42; c++) {
        var d = c - 5, inM = d >= 1 && d <= 30, lab = inM ? d : d < 1 ? 26 + c : d - 30;
        var cell = h('div', 'aw-day' + (inM ? '' : ' out') + (d === 14 ? ' td' : '')); cell.appendChild(h('b', '', String(lab)));
        (inM && CAL_EV[d] || []).forEach(function (e, i) { var ev = h('div', 'aw-ev ' + e[0], [e[1] ? h('small', '', e[1]) : null, h('span', '', e[2])]); ev.style.setProperty('--k', (c * 0.15 + i).toFixed(2)); cell.appendChild(ev); });
        g.appendChild(cell);
      }
      mn.appendChild(g);
    } else if (j === 1) {
      var wh = h('div', 'aw-whd'); wh.appendChild(h('span', '', ''));
      [['Mon', 9], ['Tue', 10], ['Wed', 11], ['Thu', 12], ['Fri', 13], ['Sat', 14], ['Sun', 15]].forEach(function (d) { wh.appendChild(h('span', d[1] === 14 ? 'td' : '', [h('small', '', d[0]), h('b', '', String(d[1]))])); }); mn.appendChild(wh);
      var ad = h('div', 'aw-allday'); ad.appendChild(h('span', 'lab', 'All day'));
      var AD = { 4: ['Book the Lisbo...', 'Send the Q3 re...', 'Review the roa...', 'Buy groceries', 'Review the lau...'], 5: ['Call the plumber', 'Book the dentist', 'Update the rele...'], 6: ['Plan the weeke...', 'Send the Q4 bu...'] };
      for (var c2 = 0; c2 < 7; c2++) { var col = h('div', 'col'); (AD[c2] || []).forEach(function (t, i) { var e = h('div', 'aw-ev n', [h('span', '', t)]); e.style.setProperty('--k', c2 + i * 0.3); col.appendChild(e); }); ad.appendChild(col); }
      mn.appendChild(ad);
      var gr = h('div', 'aw-wgrid'); for (var hr = 7; hr <= 17; hr++) { var r = h('div', 'aw-hr'); r.appendChild(h('small', '', (hr < 10 ? '0' : '') + hr + ':00')); gr.appendChild(r); }
      [[0, 8, 1, 'b', '08:00 Mornin...'], [0, 9, 1, 'b', '09:00 Team st...'], [0, 10, 1, 'o', '10:00 Design r...'], [0, 14, 2, 'p', '14:00 Design r...'], [1, 10, 1, 'o', '10:00 Call with...'], [1, 14, 2, 'o', '14:00 Release...'], [2, 9, 1, 'b', '09:00 Team st...'], [2, 12, 1, 'g', '12:00 Lunch w...'], [3, 9, 1, 'o', '09:00 Standup'], [3, 15, 2, 'p', '15:00 Quarterl...'], [4, 9, 1, 'b', '09:00 Team s...'], [4, 15, 2, 'o', '15:00 Launch ...'], [5, 10, 2, 'b', '10:00 Farmers...'], [6, 12, 3, 'g', '12:00 Lunch a...']].forEach(function (e, i) {
        var b = h('div', 'aw-blk ' + e[3], e[4]); b.style.left = 'calc(' + e[0] + ' * (100% - 36px) / 7 + 38px)'; b.style.top = ((e[1] - 7) * 44 + 2) + 'px'; b.style.height = (e[2] * 44 - 4) + 'px'; b.style.setProperty('--k', i); gr.appendChild(b);
      });
      mn.appendChild(gr);
    } else {
      var L = [['Today, Saturday 14 November 2026', [['n', 'All day', 'Call the plumber'], ['n', 'All day', 'Book the dentist'], ['n', 'All day', 'Update the release notes'], ['b', '10:00', 'Farmers market']]], ['Sunday 15 November 2026', [['n', 'All day', 'Plan the weekend hike'], ['n', 'All day', 'Send the Q4 budget to Anna'], ['g', '12:00', 'Lunch at Nonna']]], ['Monday 16 November 2026', [['n', 'All day', 'Renew the passport'], ['o', '11:00', 'Dentist']]], ['Tuesday 17 November 2026', [['n', 'All day', 'Buy a gift for Nonna'], ['b', '09:00', 'Team standup']]], ['Wednesday 18 November 2026', [['p', '16:00', 'Workshop: accessibility']]], ['Thursday 19 November 2026', [['n', 'All day', 'Plan the Lisbon offsite'], ['g', '19:00', 'Dinner with Marco']]], ['Friday 20 November 2026', [['n', 'All day', 'Prepare the accessibility workshop']]]];
      var lst = h('div', 'aw-agenda'), k = 0; L.forEach(function (d) { lst.appendChild(h('b', '', d[0])); d[1].forEach(function (e) { var r = h('div', 'aw-ar', [h('i', 'dot ' + e[0]), h('small', '', e[1]), h('span', '', e[2])]); r.style.setProperty('--k', k++); lst.appendChild(r); }); }); mn.appendChild(lst);
    }
    var lbl = ['November 2026', '9 - 15 Nov 2026', 'From 14 November'][j];
    awBubs(w, ['go-previous', 'x-office-calendar', 'go-next', 'txt:' + lbl, mkSeg('aw-seg', ['Month', 'Week', 'Day', 'List'], [0, 1, 3][j]), 'system-search', 'list-add', 'view-app-grid', 'window-close']);
    return {};
  };
  var TASKS_T = [['Review the roadmap slides', 'Yesterday', 'Work', 'r'], ['Send the Q3 report to the board', 'Yesterday', 'Work', 'b'], ['Review the launch keynote', 'Yesterday', 'Work'], ['Book the Lisbon trip', 'Yesterday', 'Work'], ['Buy groceries', 'Yesterday', 'Home'], ['Call the plumber', 'Today', 'Home', 'r'], ['Book the dentist', 'Today', 'Personal'], ['Update the release notes', 'Today', 'Work']];
  var TASKS_U = [['Send the Q4 budget to Anna', 'Tomorrow', 'Work'], ['Plan the weekend hike', 'Tomorrow', 'Inbox'], ['Renew the passport', 'Monday', 'Personal'], ['Buy a gift for Nonna', 'Tuesday', 'Family'], ['Plan the Lisbon offsite', 'Thursday', 'Work'], ['Prepare the accessibility workshop', 'Friday', 'Work', 'r'], ['Renew the car insurance', '25 Nov', 'Home', 'b']];
  AW.tasks = function (w, j) {
    var sd = h('div', 'aw-side'); sd.style.width = '252px';
    awNav(sd, [{ i: 'x-office-calendar', t: 'Today', n: 8, on: j === 0 }, { i: 'alarm', t: 'Upcoming', n: 7, on: j > 0 }, 'Lists', { i: 'view-list', t: 'Inbox', n: 2 }, { i: 'view-list', t: 'Work', n: 4 }, { i: 'view-list', t: 'Home', n: 3 }, { i: 'list-add', t: 'New List' }, 'Sinty Cloud', { i: 'aw-cloud', t: 'Family', n: 1 }, { i: 'aw-cloud', t: 'Personal', n: 2 }, { i: 'aw-cloud', t: 'Work', n: 4 }]);
    sd.appendChild(h('div', 'aw-foot', [icon('user-trash-symbolic'), h('span', '', 'Trash')])); w.appendChild(sd);
    var mn = h('div', 'aw-tmain'); w.appendChild(mn); if (j === 2) mn.style.right = '427px';
    awTitle(mn, j === 0 ? 'Today' : 'Upcoming', j === 0 ? 'Saturday 14 November' : '7 tasks coming up');
    mn.appendChild(h('div', 'aw-qadd', [icon('list-add-symbolic'), h('span', '', 'Add a task, like: Call Anna tomorrow at 5pm #work !high')]));
    (j === 0 ? TASKS_T : TASKS_U).forEach(function (t, i) {
      var r = h('div', 'aw-task' + (j === 2 && i === 5 ? ' on' : '')); r.style.setProperty('--k', i); r.appendChild(awCheck(0));
      r.appendChild(h('div', '', [h('b', '', t[0]), h('small', '', [h('span', t[1] === 'Yesterday' ? 'od' : t[1] === 'Today' ? 'td' : '', t[1]), j === 2 && i === 5 ? icon('x-office-document-symbolic') : null, '  ' + t[2]])]));
      if (t[3]) { var f = icon('aw-flag-symbolic'); f.classList.add('aw-fl', t[3]); r.appendChild(f); }
      mn.appendChild(r);
    });
    awBubs(w, ['search:Search Tasks', 'list-add', 'view-app-grid', 'window-close']);
    if (j === 2) {
      var dp = h('div', 'aw-tdet'); w.appendChild(dp);
      dp.appendChild(h('div', 'aw-tdh', [awCheck(0), h('b', '', 'Prepare the accessibility worksh'), icon('window-close-symbolic')]));
      dp.appendChild(h('div', 'aw-lab', 'Notes')); var nt = h('div', 'aw-notes'); var ty = h('span', 'typed', ''); nt.appendChild(ty); dp.appendChild(nt);
      var gp = function (rows) { var g = h('div', 'aw-dg'); rows.forEach(function (r) { g.appendChild(h('div', 'aw-dr', [r[0] ? icon(r[0] + '-symbolic') : null, typeof r[1] === 'string' ? h('span', '', r[1]) : r[1], r[2]])); }); dp.appendChild(g); };
      gp([[null, 'When', null], ['x-office-calendar', 'Due', h('span', 'aw-pill', 'Friday')], [null, 'At a Set Time', h('span', 'sui-switch')], ['alarm', 'Remind Me', awDn('Never')], ['media-playlist-repeat', 'Repeat', awDn('Never')]]);
      gp([['aw-flag', 'Priority', awDn('High')], ['aw-tag', h('span', '', ['Tags, separated by commas', h('small', '', 'Tags, separated by commas')]), null], ['view-list', 'List', awDn('Work')]]);
      var txt = 'Slides, a short live demo and time for questions.';
      ty.textContent = txt;
      return { play: function () { ty.textContent = ''; var i = 0; var it = setInterval(function () { i += 2; ty.textContent = txt.slice(0, i); if (i >= txt.length) clearInterval(it); }, 45); } };
    }
    return {};
  };
  var CONTACTS = [['B', 'Tom Becker', 'Nordlicht GmbH', '#e5304a'], ['B', 'Marco Bianchi', 'Bianchi Design', '#a57a52'], ['B', 'Marco Bianchi', 'Northwind Studio', '#a57a52'], ['C', 'Giulia Conti', 'Lumen Design', '#9141ac'], ['C', 'Sara Conti', 'Northwind Studio', '#e5304a'], ['D', 'Mia Dubois', 'Atelier Lune', '#e66100'], ['E', 'Chiara Esposito', 'chiara@example.com', '#e5304a'], ['E', 'Chiara Esposito', 'Seaside Clinic', '#e5304a'], ['F', 'Luca Ferrari', 'Ferrari Legal', '#2190a4']];
  var SEARCHC = [['B', 'Marco Bianchi', 'Northwind Studio', '#a57a52'], ['C', 'Sara Conti', 'Northwind Studio', '#e5304a'], ['G', 'Davide Greco', 'Northwind Studio', '#3584e4'], ['L', 'Ada Lindqvist', 'Studio Fjord', '#e5304a'], ['R', 'Anna Ricci', 'Northwind Studio', '#e5304a'], ['R', 'Giulia Rossi', 'Northwind Studio', '#e66100']];
  var awAv = function (name, col, cls) { var a = h('span', 'aw-av' + (cls ? ' ' + cls : ''), name.split(' ').map(function (p) { return p[0]; }).join('')); a.style.background = col; return a; };
  AW.contacts = function (w, j) {
    var sd = h('div', 'aw-side'); sd.style.width = '252px';
    awNav(sd, [{ i: 'system-users', t: 'All Contacts', n: 22, on: 1 }, { i: 'starred', t: 'Favorites', n: 0 }, 'Address Books', { i: 'computer', t: 'On This Computer', n: 12 }, 'Sinty Cloud', { i: 'aw-cloud', t: 'Contacts', n: 10 }, { i: 'list-add', t: 'Add Online Account' }]); w.appendChild(sd);
    var ls = h('div', 'aw-clist'); w.appendChild(ls); var last = '', data = j === 2 ? SEARCHC : CONTACTS, sel = 3;
    data.forEach(function (c, i) { if (c[0] !== last) { ls.appendChild(h('div', 'aw-ltr', c[0])); last = c[0]; } var r = h('div', 'aw-crow' + ((j === 0 ? 0 : sel) === i ? ' on' : '')); r.style.setProperty('--k', i); r.appendChild(awAv(c[1], c[3])); r.appendChild(h('div', '', [h('b', '', c[1]), h('small', '', c[2])])); ls.appendChild(r); });
    var dt = h('div', 'aw-cdet'); w.appendChild(dt);
    if (j === 1) {
      dt.classList.add('edit'); dt.appendChild(awAv('Giulia Conti', '#9141ac', 'big'));
      var fg = function (t, rows) { var g = h('div', 'aw-fg'); g.appendChild(h('b', '', t)); rows.forEach(function (r) { g.appendChild(h('div', 'aw-fr', [h('small', '', r[0]), h('span', r[2] || '', r[1])])); }); dt.appendChild(g); };
      fg('Name', [['First Name', 'Giulia', 'sel'], ['Last Name', 'Conti'], ['Nickname', 'Nickname', 'ph']]); fg('Work', [['Company', 'Lumen Design'], ['Job Title', 'Art Director', 'caret']]); dt.appendChild(h('div', 'aw-fg cut', [h('b', '', 'Phone')]));
      awBubs(w, ['txt:Cancel', h('span', 'sui-bub aw-done', 'Done'), 'view-app-grid', 'window-close']);
      return {};
    }
    var p = j === 0 ? ['Tom Becker', 'Nordlicht GmbH', '#e5304a', '+49 555 0166', 'tom@nordlicht.example'] : ['Ada Lindqvist', 'Studio Fjord', '#e5304a', '+47 555 0133', 'ada@fjord.example'];
    dt.appendChild(awAv(p[0], p[2], 'big')); dt.appendChild(h('h2', '', p[0])); dt.appendChild(h('div', 'aw-co', p[1]));
    dt.appendChild(h('div', 'aw-acx', [h('span', '', [icon('mail-send-symbolic'), 'Email']), h('span', '', [icon('call-start-symbolic'), 'Call']), h('span', '', [icon('starred-symbolic'), 'Add to Favorites']), h('span', '', [icon('document-send-symbolic'), 'Share'])]));
    [['Phone', p[3], 'Mobile', 'call-start'], ['Email', p[4], 'Work', 'mail-send']].forEach(function (g, i) { var c = h('div', 'aw-fg'); c.style.setProperty('--k', i); c.appendChild(h('b', '', g[0])); c.appendChild(h('div', 'aw-fv', [h('div', '', [h('span', '', g[1]), h('small', '', g[2])]), icon(g[3] + '-symbolic'), icon('edit-copy-symbolic')])); dt.appendChild(c); });
    dt.appendChild(h('div', 'aw-saved', 'Saved in On This Computer'));
    awBubs(w, [j === 2 ? 'search:Search Contacts|studio' : 'search:Search Contacts', 'list-add', 'document-edit', 'view-more', 'view-app-grid', 'window-close']);
    return {};
  };
  var awSeq = 0;
  var awSvg = function (inner, vb) { var u = 'u' + (++awSeq); inner = inner.replace(/id="([^"]+)"/g, 'id="$1' + u + '"').replace(/url\(#([^)]+)\)/g, 'url(#$1' + u + ')'); var d = h('div', 'aw-th'); d.innerHTML = '<svg viewBox="' + (vb || '0 0 100 80') + '" preserveAspectRatio="xMidYMid slice">' + inner + '</svg>'; return d; };
  var AW_PICS = {
    Horizon: function () { return phPhoto(); },
    Lake: function () { return awSvg('<rect width="100" height="80" fill="#060708"/><circle cx="50" cy="38" r="5" fill="none" stroke="#d8d8d8" stroke-width="1.2"/><circle cx="50" cy="38" r="1.6" fill="#fff"/>'); },
    Perspective: function () { return awSvg('<defs><radialGradient id="awpp" cx=".45" cy=".3" r=".9"><stop offset="0" stop-color="#9a9ca2"/><stop offset=".7" stop-color="#3d4047"/><stop offset="1" stop-color="#1a1b1f"/></radialGradient></defs><rect width="100" height="80" fill="#040405"/><circle cx="50" cy="128" r="92" fill="url(#awpp)"/><circle cx="30" cy="58" r="4" fill="#55585e" opacity=".6"/><circle cx="62" cy="50" r="2.6" fill="#55585e" opacity=".6"/>'); },
    Spring: function () { return awSvg('<defs><linearGradient id="awsp" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#5bc0eb"/><stop offset="1" stop-color="#bfe8f7"/></linearGradient></defs><rect width="100" height="80" fill="url(#awsp)"/><circle cx="72" cy="22" r="9" fill="#ffd23f"/><path d="M0 70 30 36 52 58 66 46 100 72V80H0Z" fill="#3fa34d"/><path d="M0 74 40 52 70 68 100 60V80H0Z" fill="#2d7d3a"/>'); },
    aurora: function () { return mtAurora(); },
    grid: function () { return awSvg('<rect width="100" height="80" fill="#062126"/><defs><radialGradient id="awgr" cx=".5" cy=".42" r=".35"><stop offset="0" stop-color="#1e8f86" stop-opacity=".8"/><stop offset="1" stop-color="#062126" stop-opacity="0"/></radialGradient></defs><rect width="100" height="80" fill="url(#awgr)"/><path d="M0 60 100 60M0 70H100M20 80 50 50 80 80" stroke="#0f4b52" stroke-width=".6"/><circle cx="50" cy="34" r="2" fill="#bff"/>'); },
    nebula: function () { return awSvg('<defs><radialGradient id="awnb" cx=".5" cy=".45" r=".5"><stop offset="0" stop-color="#8f6bff"/><stop offset=".45" stop-color="#3b1f8f" stop-opacity=".8"/><stop offset="1" stop-color="#05030c"/></radialGradient></defs><rect width="100" height="80" fill="#05030c"/><ellipse cx="50" cy="44" rx="38" ry="26" fill="url(#awnb)"/><circle cx="50" cy="44" r="2.2" fill="#f2e9ff"/>'); },
    topology: function () { return awSvg('<rect width="100" height="80" fill="#0a1d1a"/><path d="M0 50C30 40 60 60 100 45M0 62C30 52 60 72 100 57" stroke="#1d4a3f" fill="none" stroke-width=".8"/>'); },
    void: function () { return awSvg('<rect width="100" height="80" fill="#050403"/><ellipse cx="50" cy="40" rx="26" ry="18" fill="none" stroke="#c87a1e" stroke-width="2.4"/><ellipse cx="50" cy="40" rx="20" ry="13" fill="none" stroke="#5b2f0b" stroke-width="1.4"/>'); },
    waves: function () { return awSvg('<rect width="100" height="80" fill="#0b1a33"/><circle cx="78" cy="10" r="2.4" fill="#fff"/><path d="M0 30C20 24 35 34 55 28S85 22 100 27V80H0Z" fill="#1d4b7a"/><path d="M0 44C22 38 40 48 60 41S88 37 100 42V80H0Z" fill="#21608f"/><path d="M0 58C25 52 42 62 62 55S90 51 100 56V80H0Z" fill="#2a78a6"/><path d="M0 70C25 65 45 74 66 68S92 65 100 69V80H0Z" fill="#3389b6"/>'); }
  };
  var FILES_SIDE = function (on) { return [{ i: 'document-open-recent', t: 'Recent' }, { i: 'user-home', t: 'Home' }, { i: 'folder-documents', t: 'Documents', on: on === 'd' }, { i: 'folder-download', t: 'Downloads' }, { i: 'folder-pictures', t: 'Pictures', on: on === 'p' }, { i: 'folder-music', t: 'Music' }, { i: 'folder-videos', t: 'Videos' }, '-', { i: 'user-trash', t: 'Trash' }, { i: 'network-workgroup', t: 'Network' }, { i: 'aw-tux', t: 'Linux files' }, '-', 'Devices', { i: 'drive-harddisk', t: 'Disks' }, '-', 'Online Accounts', { i: 'aw-cloud', t: 'Sinty Cloud', on: on === 'c', x: 'media-eject' }]; };
  AW.files = function (w, j) {
    var sd = h('div', 'aw-side aw-fside'); sd.style.width = '180px'; awNav(sd, FILES_SIDE(['p', 'd', 'c'][j]).map(function (r) { return r === '-' ? 'aw-hr-sep' : r; })); w.appendChild(sd);
    sd.querySelectorAll('.aw-cap').forEach(function (c) { if (c.textContent === 'aw-hr-sep') { c.className = 'aw-hsep'; c.textContent = ''; } });
    var mn = h('div', 'aw-fmain'); w.appendChild(mn);
    if (j === 1) {
      var tb = h('div', 'aw-tbl'); tb.appendChild(h('div', 'aw-trh', [h('span', '', 'Name'), h('span', '', 'Author'), h('span', 'r', 'Size'), h('span', '', 'Type'), h('span', 'r', 'Modified')]));
      [['aw-m-folder', 'Contracts', '--', 'Folder', '06:33'], ['aw-m-folder', 'Invoices', '--', 'Folder', '06:33'], ['aw-m-csv', 'Budget 2026.csv', '323 bytes', 'CSV document', '06:33'], ['aw-m-txt', 'Maxwell.tex', '296 bytes', 'TeX document', '06:33'], ['aw-m-sqlite', 'Northwind.sqlite', '12.3 kB', 'SQLite3 database', '18:47'], ['aw-m-txt', 'Order Fulfilment.drawio', '3.2 kB', 'plain text document', '06:33'], ['aw-m-docx', 'Q3 Report.docx', '37.3 kB', 'Word 2007 docum...', '15:58'], ['aw-m-pptx', 'Roadmap 2027.pptx', '31.7 kB', 'PowerPoint 2007 p...', '06:33']].forEach(function (f, i) {
        var r = h('div', 'aw-tr2'); r.style.setProperty('--k', i); r.appendChild(h('span', 'nm', [awI(f[0]), f[1]])); r.appendChild(h('span', 'au', [h('i', '', ''), 'tester'])); r.appendChild(h('span', 'r', f[2])); r.appendChild(h('span', 'dim', f[3])); r.appendChild(h('span', 'r', f[4])); tb.appendChild(r);
      });
      mn.appendChild(tb); mn.appendChild(h('div', 'aw-cnt', '8 items'));
    } else {
      var gd = h('div', 'aw-fgrid');
      var items = j === 0 ? [['Horizon', 'Horizon.png'], ['Lake', 'Lake.png'], ['Perspective', 'Perspective.png'], ['Spring', 'Spring Poster.svg'], ['aurora', 'aurora.png'], ['grid', 'grid.png'], ['nebula', 'nebula.png'], ['topology', 'topology.png'], ['void', 'void.png'], ['waves', 'waves.png']] : [['f', 'Photos'], ['f', 'Projects'], ['f', 'Shared with Anna'], ['aw-m-pdf', 'Brand Guidelines.pdf'], ['aw-m-xlsx', 'Budget 2027.xlsx'], ['aw-m-pptx', 'Keynote.pptx'], ['aw-m-docx', 'Launch Plan.docx']];
      items.forEach(function (it, i) {
        var c = h('div', 'aw-fi'); c.style.setProperty('--k', i);
        if (j === 0 && it[0] === 'Spring') { c.appendChild(h('div', 'aw-mime', [awI('aw-m-image')])); }
        else if (j === 0) { var p = h('div', 'aw-pol'); p.style.setProperty('--r', [-1.5, 1.2, -1, 0, 1.4, -1.3, 1, 1.6, -1.2, 0.8][i] + 'deg'); p.appendChild(AW_PICS[it[0]]()); c.appendChild(p); }
        else if (it[0] === 'f') { var fo = h('div', 'aw-fold'); fo.appendChild(awI('aw-m-folder')); fo.appendChild(h('i', 'aw-emb', '')); c.appendChild(fo); }
        else { c.appendChild(h('div', 'aw-mime', [awI(it[0])])); }
        c.appendChild(h('span', '', it[1])); gd.appendChild(c);
      });
      mn.appendChild(gd); mn.appendChild(h('div', 'aw-cnt', j === 0 ? '10 items' : '7 items'));
    }
    var path = j === 2 ? [icon('user-home-symbolic'), h('i', '', '/'), h('span', '', 'Cloud'), h('i', '', '/'), h('span', '', 'Sinty Cloud')] : [icon('user-home-symbolic'), h('i', '', '/'), h('span', '', j === 0 ? 'Pictures' : 'Documents')];
    awBubs(w, ['sidebar-show', 'go-previous', h('span', 'sui-bub aw-path', path), 'system-search', j === 1 ? 'view-list' : 'view-grid', j === 1 ? null : 'zoom-out', j === 1 ? null : 'zoom-in', 'view-app-grid', 'window-close'].filter(Boolean));
    return {};
  };
  var awWx = function (n) { return awI('aw-c-weather-' + n, 'aw-wx'); };
  AW.weather = function (w, j) {
    var sd = h('div', 'aw-side'); sd.style.width = '263px'; sd.appendChild(h('div', 'aw-cap', 'Places'));
    sd.appendChild(h('div', 'aw-nav' + (j < 2 ? ' on' : ''), [icon('weather-overcast-symbolic'), h('span', '', 'Lisbon  16°')]));
    if (j === 2) sd.appendChild(h('div', 'aw-nav on', [icon('weather-clear-night-symbolic'), h('span', '', 'Tromsø  -6°')]));
    w.appendChild(sd);
    var mn = h('div', 'aw-wmain'), sc = h('div', 'aw-wsc'); mn.appendChild(sc); w.appendChild(mn);
    var night = j === 2;
    var hero = h('div', 'aw-hero' + (night ? ' night' : ''));
    hero.appendChild(h('b', '', night ? 'Tromsø' : 'Lisbon')); hero.appendChild(h('small', '', night ? 'Troms, Norway' : 'Lisbon District, Portugal'));
    hero.appendChild(h('div', 'aw-big', [awWx(night ? 'clear-night' : 'overcast'), h('span', '', night ? '-6°' : '16°')]));
    hero.appendChild(h('strong', '', night ? 'Clear Night' : 'Overcast')); hero.appendChild(h('small', '', night ? 'H -5°  L -7°  Feels like -10°' : 'H 20°  L 15°  Feels like 16°'));
    sc.appendChild(hero);
    var c24 = h('div', 'aw-wc'); c24.appendChild(h('b', '', 'Next 24 Hours'));
    var hrs = night ? ['Now', '08', '09', '10', '11', '12', '13', '14', '15', '16', '17', '18', '19'] : ['Now', '07', '08', '09', '10', '11', '12', '13', '14', '15', '16', '17', '18'];
    var tmp = night ? [-6, -6, -6, -6, -6, -6, -6, -6, -7, -7, -7, -7, -7] : [16, 16, 16, 17, 18, 19, 19, 20, 20, 19, 19, 18, 17];
    var rain = night ? [] : [65, 48, 23, 4, 3, 2, 2, 2, 2, 2, 2, 2, 2];
    var ico = night ? ['clear-night', 'clear-night', 'clear-night', 'clear', 'clear', 'clear', 'clear', 'few-clouds-night', 'few-clouds-night', 'few-clouds-night', 'few-clouds-night', 'few-clouds-night', 'few-clouds-night'] : ['overcast', 'overcast', 'overcast', 'few-clouds', 'few-clouds', 'few-clouds', 'few-clouds', 'few-clouds', 'overcast', 'few-clouds', 'few-clouds', 'few-clouds', 'few-clouds-night'];
    var hr = h('div', 'aw-hrs'); hrs.forEach(function (t, i) { hr.appendChild(h('span', '', [h('small', i ? '' : 'now', t), awWx(ico[i])])); }); c24.appendChild(hr);
    var CW = 776, cx = function (i) { return CW / 26 + i * CW / 13; };
    var lo = Math.min.apply(null, tmp), hi = Math.max.apply(null, tmp), pts = tmp.map(function (v, i) { return [cx(i), 60 - (v - lo) * 8.25 - (night ? 8 : 0)]; });
    var ext = pts.concat([[CW, pts[pts.length - 1][1] + 3]]);
    var path = 'M' + ext[0][0].toFixed(1) + ' ' + ext[0][1].toFixed(1) + ext.slice(1).map(function (p, i) { var a = ext[i], m = (p[0] - a[0]) / 2; return 'C' + (a[0] + m).toFixed(1) + ' ' + a[1].toFixed(1) + ' ' + (p[0] - m).toFixed(1) + ' ' + p[1].toFixed(1) + ' ' + p[0].toFixed(1) + ' ' + p[1].toFixed(1); }).join('');
    var gr = h('div', 'aw-curve'); gr.innerHTML = '<svg viewBox="0 0 ' + CW + ' 124"><path class="ln" d="' + path + '" fill="none" stroke="#f5a623" stroke-width="2" pathLength="1"/>' + pts.map(function (p, i) { return '<circle cx="' + p[0].toFixed(1) + '" cy="' + p[1].toFixed(1) + '" r="3" fill="#f5a623"/><text x="' + p[0].toFixed(1) + '" y="' + (p[1] - 9).toFixed(1) + '">' + tmp[i] + '°</text>'; }).join('') + rain.map(function (r, i) { var bh = Math.max(1.5, r * 0.17); return '<rect class="bar" x="' + (pts[i][0] - 9).toFixed(1) + '" y="' + (102 - bh).toFixed(1) + '" width="18" height="' + bh.toFixed(1) + '" rx="2" fill="#3584e4" fill-opacity="' + (r > 10 ? 1 : 0.45) + '"/>' + (r > 10 ? '<text class="pc" x="' + pts[i][0].toFixed(1) + '" y="119">' + r + '%</text>' : ''); }).join('') + '<path d="M0 102.5H' + CW + '" stroke="currentColor" stroke-opacity=".14"/></svg>';
    c24.appendChild(gr); c24.appendChild(h('small', 'aw-note', 'Bars show the chance of rain')); sc.appendChild(c24);
    var c10 = h('div', 'aw-wc'); c10.appendChild(h('b', '', 'Next 10 Days'));
    var D10 = night ? [['Today', 'few-clouds-night', '', '-7°', '-5°', 0.15, 0.3, 1]] : [['Today', 'few-clouds', '78%', '15°', '20°', 0.42, 0.85, 1], ['Tomorrow', 'showers', '48%', '15°', '19°', 0.42, 0.78], ['Monday', 'few-clouds', '44%', '16°', '20°', 0.5, 0.86], ['Tuesday', 'showers', '75%', '18°', '21°', 0.64, 1], ['Wednesday', 'showers', '21%', '18°', '20°', 0.64, 0.92], ['Thursday', 'showers', '40%', '13°', '19°', 0.13, 0.78], ['Friday', 'few-clouds', '', '11°', '17°', 0, 0.55], ['Saturday', 'showers', '38%', '11°', '19°', 0, 0.78], ['Sunday', 'showers', '27%', '11°', '19°', 0, 0.78], ['Monday', 'few-clouds', '', '11°', '18°', 0, 0.68]];
    D10.forEach(function (d, i) { var r = h('div', 'aw-dr10'); r.style.setProperty('--k', i); r.appendChild(h('b', '', d[0])); r.appendChild(awWx(d[1])); r.appendChild(h('small', 'pc', d[2])); r.appendChild(h('small', 'lo', d[3])); var bar = h('i', 'aw-rng' + (night ? ' cold' : '')); var f = h('i', ''); f.style.left = (d[5] * 100) + '%'; f.style.right = ((1 - d[6]) * 100) + '%'; bar.appendChild(f); if (d[7]) bar.appendChild(h('em', '', '')); r.appendChild(bar); r.appendChild(h('small', 'hi', d[4])); c10.appendChild(r); });
    sc.appendChild(c10);
    if (j === 1) {
      var two = h('div', 'aw-two'); var ss = h('div', 'aw-wc'); ss.appendChild(h('b', '', 'Sunrise and Sunset')); var arc = h('div', 'aw-arc'); arc.innerHTML = '<svg viewBox="0 0 240 70"><path d="M8 66C60 -10 180 -10 232 66" fill="none" stroke="currentColor" stroke-opacity=".5" stroke-dasharray="2 3"/><circle cx="12" cy="62" r="4" fill="currentColor" fill-opacity=".6"/></svg>'; ss.appendChild(arc); two.appendChild(ss);
      var wd = h('div', 'aw-wc'); wd.appendChild(h('b', '', 'Wind')); var wr = h('div', 'aw-wind'); var dial = h('div', 'aw-dial'); dial.innerHTML = '<svg viewBox="0 0 44 44"><circle cx="22" cy="22" r="20" fill="none" stroke="currentColor" stroke-opacity=".4"/><path class="nd" d="M6 25 36 20" stroke="#3584e4" stroke-width="2.2" stroke-linecap="round"/><path class="nd" d="M36 20 30 16M36 20 31 24" stroke="#3584e4" stroke-width="2" stroke-linecap="round" fill="none"/></svg>'; wr.appendChild(dial); wr.appendChild(h('div', '', [h('strong', '', '9 km/h'), h('small', '', 'From W'), h('small', '', 'Gusts 26 km/h')])); wd.appendChild(wr); two.appendChild(wd); sc.appendChild(two);
      sc.classList.add('down');
    }
    awBubs(w, ['list-add', 'view-refresh', 'document-send', 'view-app-grid', 'window-close']);
    return {};
  };
  var FONTS = [['Century Schoolbook L', '4 styles', "'Century Schoolbook', 'C059', serif"], ['DejaVu Sans', '9 styles', "'DejaVu Sans', sans-serif"], ['DejaVu Sans Mono', '4 styles', "'DejaVu Sans Mono', monospace"], ['DejaVu Serif', '8 styles', "'DejaVu Serif', serif"], ['Dingbats', '1 style', "'Dingbats', sans-serif"], ['Inter', '18 styles', "Inter, 'Sinty Inter', sans-serif"], ['Nimbus Mono L', '4 styles', "'Nimbus Mono PS', 'Nimbus Mono L', monospace"], ['Nimbus Roman No9 L', '4 styles', "'Nimbus Roman', 'Nimbus Roman No9 L', serif"], ['Nimbus Sans L', '8 styles', "'Nimbus Sans', 'Nimbus Sans L', sans-serif"], ['Noto Color Emoji', '1 style', "'Noto Sans', sans-serif"], ['Noto Sans Math', '1 style', "'Noto Sans Math', sans-serif"], ['Noto Sans Symbols', '1 style', "'Noto Sans Symbols', sans-serif"], ['Noto Sans Symbols 2', '1 style', "'Noto Sans Symbols 2', sans-serif"], ['Standard Symbols L', '1 style', "'Standard Symbols PS', serif"], ['URW Bookman L', '4 styles', "'URW Bookman', 'URW Bookman L', serif"], ['URW Chancery L', '1 style', "'Z003', 'URW Chancery L', cursive"]];
  AW.fonts = function (w, j) {
    var sd = h('div', 'aw-side'); sd.style.width = '242px'; awNav(sd, ['Collections', { i: 'font-x-generic', t: 'All Fonts', on: 1 }, { i: 'aw-sans', t: 'Sans Serif' }, { i: 'aw-serif', t: 'Serif' }, { i: 'aw-mono', t: 'Monospace' }, { i: 'aw-pen', t: 'Display & Handwriting' }, 'Yours', { i: 'user-home', t: 'Installed by You' }]); w.appendChild(sd);
    var mn = h('div', 'aw-fomain'); if (j === 1) mn.style.right = '383px'; w.appendChild(mn); awTitle(mn, 'All Fonts', '18 families');
    var gd = h('div', 'aw-fogrid' + (j === 1 ? ' two' : '')); (j === 1 ? [2, 3, 4, 5, 6, 7, 8, 9] : FONTS.map(function (f, i) { return i; })).forEach(function (k, i) { var f = FONTS[k], c = h('div', 'aw-foc' + (j === 1 && k === 5 ? ' on' : '')); c.style.setProperty('--k', i); var aa = h('b', '', 'Aa'); aa.style.fontFamily = f[2]; if (k === 15) aa.style.fontStyle = 'italic'; c.appendChild(aa); c.appendChild(h('span', '', f[0])); c.appendChild(h('small', '', f[1])); gd.appendChild(c); }); mn.appendChild(gd);
    if (j === 1) {
      var pn = h('div', 'aw-fopan'); w.appendChild(pn); pn.appendChild(h('div', 'aw-foph', [h('b', '', 'Inter'), icon('window-close-symbolic')])); pn.appendChild(h('small', '', 'Sans Serif · 18 styles · Installed for everyone'));
      var inp = h('div', 'aw-foin'), ty = h('span', 'typed', 'Hello from Lisbon'); inp.appendChild(ty); pn.appendChild(inp);
      var samples = []; [12, 16, 22, 30, 40].forEach(function (s, i) { pn.appendChild(h('small', 'pt', s + ' pt')); var t = h('div', 'aw-fos', 'Hello from Lisbon'); t.style.fontSize = (s * 4 / 3) + 'px'; t.style.setProperty('--k', i); pn.appendChild(t); samples.push(t); });
      awBubs(w, ['search:Search Fonts', 'list-add', 'view-app-grid', 'window-close']);
      var full = 'Hello from Lisbon';
      return { play: function () { var i = 0; ty.textContent = ''; samples.forEach(function (s) { s.textContent = ''; }); var it = setInterval(function () { i++; var t = full.slice(0, i); ty.textContent = t; samples.forEach(function (s) { s.textContent = t || ' '; }); if (i >= full.length) clearInterval(it); }, 70); } };
    }
    awBubs(w, ['search:Search Fonts', 'list-add', 'view-app-grid', 'window-close']);
    return {};
  };
  var EMO = '😀 😃 😄 😁 😆 😅 🤣 😂 🙂 🙃 🫠 😉 😊 😇 🥰 😍 🤩 😘 😗 ☺️ 😚 😙 🥲 😋 😛 😜 🤪 😝 🤑 🤗 🤭 🫢 🫣 🤫 🤔 🫡 🤐 🤨 😐 😑 😶 🫥 😶‍🌫️ 😏 😒 🙄 😬 😮‍💨 🤥 🫨 😌 😔 😪 🤤 😴 😷 🤒 🤕 🤢 🤮 🤧 🥵 🥶 🥴 😵 😵‍💫 🤯 🤠 🥳 🥸 😎 🤓 🧐 😕 🫤 😟 🙁 ☹️ 😮 😯 😲 😳 🥺 🥹 😦 😧'.split(' ');
  var HEARTS = '❤️ 💕 🩷 💙 🩶 ❤️ 💚 🤎 🖤 🤍 🫶 💔 🧡 💛 💜 ❣️ 💗 💓 ❤️‍🔥 ❤️‍🩹 💖 💘 💞 💟 🩵 🫀 ♡ ♥ 💝 ❣ 💑 🖤 🥰 😻 👨‍❤️‍👨 ❦ 😍 👩‍❤️‍👨 👩‍❤️‍👩 ❧ ☙ ❥'.split(' ');
  AW.characters = function (w, j) {
    var sd = h('div', 'aw-side'); sd.style.width = '242px';
    awNav(sd, [{ i: 'document-open-recent', t: 'Recently Used' }, 'Emoji', { i: 'emoji-people', t: 'Smileys & Emotion', on: j === 0 }, { i: 'aw-thumb', t: 'People & Body' }, { i: 'emoji-nature', t: 'Animals & Nature' }, { i: 'emoji-food', t: 'Food & Drink' }, { i: 'emoji-travel', t: 'Travel & Places' }, { i: 'emoji-activities', t: 'Activities' }, { i: 'emoji-objects', t: 'Objects' }, { i: 'emoji-symbols', t: 'Symbols' }, { i: 'emoji-flags', t: 'Flags' }, 'Symbols', { i: 'aw-quote', t: 'Punctuation' }, { i: 'aw-arr', t: 'Arrows' }, { i: 'aw-math', t: 'Math' }, { i: 'aw-cur', t: 'Currency' }, { i: 'aw-letter', t: 'Letterlike' }, { i: 'view-grid', t: 'Shapes & Technical' }, 'Letters', { i: 'aw-sans', t: 'Latin' }]); w.appendChild(sd);
    var mn = h('div', 'aw-chmain'); w.appendChild(mn); awTitle(mn, j === 0 ? 'Smileys & Emotion' : 'Results', j === 0 ? '168 characters' : '42 characters');
    var gd = h('div', 'aw-emo'); (j === 0 ? EMO : HEARTS).forEach(function (e, i) { var s = h('span', '', e); s.style.setProperty('--k', i); gd.appendChild(s); }); mn.appendChild(gd);
    awBubs(w, [j === 1 ? 'search:Search Characters|heart' : 'search:Search Characters', 'view-app-grid', 'window-close']);
    return {};
  };
  AW.calculator = function (w, j) {
    w.classList.add('aw-calc'); var adv = j === 1;
    var disp = h('div', 'aw-disp'), ex = h('small', '', ''), res = h('b', '', '0'); disp.appendChild(ex); disp.appendChild(res); w.appendChild(disp);
    var keys = adv ? ['MC', 'MR', 'M+', 'M−', 'Deg', 'sin', 'cos', 'tan', 'log', 'ln', '(', ')', '^', '√', '!', 'x²', '1÷x', 'e', 'π', '%', '7', '8', '9', '÷o', 'C', '4', '5', '6', '×o', 'bk', '1', '2', '3', '−o', '±', '0', '.', '+o', '=a', 'AC'] : ['C', 'bk', '%', '÷o', '7', '8', '9', '×o', '4', '5', '6', '−o', '1', '2', '3', '+o', '0', '.', '±', '=a'];
    var pad = h('div', 'aw-pad' + (adv ? ' adv' : '')), km = {};
    keys.forEach(function (k, i) { var c = k.length > 1 && (k.slice(-1) === 'o' || k.slice(-1) === 'a') && k !== 'Deg' ? k.slice(-1) : '', t = c ? k.slice(0, -1) : k; var b = h('span', 'aw-key' + (c === 'o' ? ' op' : c === 'a' ? ' eq' : '')); if (t === 'bk') b.appendChild(icon('edit-clear-symbolic')); else b.textContent = t; b.style.setProperty('--k', i); km[t] = b; pad.appendChild(b); });
    w.appendChild(pad);
    awBubs(w, ['txt:' + (adv ? 'Advanced' : 'Basic'), 'document-open-recent', 'window-close']);
    var seq = adv ? ['2', '^', '1', '6', '='] : ['1', '2', '4', '9', '.', '9', '×', '0', '.', '2', '2', '='];
    var exprF = adv ? '2 ^ 16 =' : '1249.9 × 0.22 =', resF = adv ? '65536' : '274.978';
    ex.textContent = exprF; res.textContent = resF;
    return { play: function () {
      ex.textContent = ''; res.textContent = '0'; var cur = '', i = 0;
      var step = function () {
        if (i >= seq.length) return; var k = seq[i++], b = km[k]; if (b) { b.classList.add('press'); setTimeout(function () { b.classList.remove('press'); }, 160); }
        if (k === '=') { ex.textContent = exprF; res.textContent = resF; res.classList.remove('pop'); void res.offsetWidth; res.classList.add('pop'); return; }
        cur += (k === '×' || k === '^') ? ' ' + k + ' ' : k; res.textContent = cur; setTimeout(step, 170);
      };
      setTimeout(step, 700);
    } };
  };
  var awEsc = function (t) { return String(t).replace(/&/g, '&amp;').replace(/</g, '&lt;'); };
  var awMapSvg = function (m) {
    var ds = [], o = '<svg viewBox="0 0 ' + m.w + ' ' + m.h + '" preserveAspectRatio="xMidYMid slice"><rect class="' + m.bg + '" width="' + m.w + '" height="' + m.h + '"/>';
    m.layers.forEach(function (l, i) { var d = l.u != null ? ds[l.u] : l.d; ds[i] = d; if (d) o += '<path class="' + l.c + '" d="' + d + '"/>'; });
    (m.paths || []).forEach(function (p, i) { o += '<path id="awtp' + m.id + i + '" d="' + p.d + '" fill="none" stroke="none"/><text class="' + p.c + '"><textPath href="#awtp' + m.id + i + '" startOffset="50%">' + awEsc(p.t) + '</textPath></text>'; });
    (m.icons || []).forEach(function (p) { o += '<use href="#' + p.c + '" x="' + p.x + '" y="' + p.y + '"/>'; });
    m.labels.forEach(function (l, i) {
      var ls = String(l.t).split('\n'), y0 = l.y - (l.dot ? 7 : 0) - (ls.length - 1) * 6.5;
      if (l.dot) o += '<circle class="mdot" cx="' + l.x + '" cy="' + l.y + '" r="2.3"/>';
      o += '<text class="' + l.c + '" style="--k:' + (i % 40) + '" x="' + l.x + '" y="' + y0.toFixed(1) + '">' + ls.map(function (s, k) { return '<tspan x="' + l.x + '" dy="' + (k ? 13 : 0) + '">' + awEsc(s) + '</tspan>'; }).join('') + '</text>';
    });
    return o + '</svg>';
  };
  var awMapLoad = function (host, file, id, after) {
    var go = function (m) { m.id = id; host.innerHTML = awMapSvg(m); if (after) after(m); };
    var c = awMapLoad.cache[file];
    if (c) { c.then(go); return; }
    c = awMapLoad.cache[file] = fetch(base + file).then(function (r) { return r.json(); });
    c.then(go, function () {});
  };
  awMapLoad.cache = {};
  AW.maps = function (w, j) {
    var mp = h('div', 'aw-map'); w.appendChild(mp);
    var ov = h('div', 'aw-mov'); w.appendChild(ov);
    var file = ['map-eu.json', 'map-belem.json', 'map-lisboa.json'][j];
    awMapLoad(mp, file, j, function (m) {
      if (!m.marks) return;
      var svg = mp.querySelector('svg'); if (!svg) return;
      var ns = 'http://www.w3.org/2000/svg', g = document.createElementNS(ns, 'g'); g.setAttribute('class', 'mk'); svg.appendChild(g);
      var html = '';
      if (m.route) html += '<path class="rt-h" d="' + m.route + '"/><path class="rt" d="' + m.route + '" pathLength="1"/>';
      if (m.start) html += '<circle class="rt-s" cx="' + m.start[0] + '" cy="' + m.start[1] + '" r="6"/>';
      m.marks.forEach(function (p) { html += '<g class="pin" transform="translate(' + p[0] + ' ' + p[1] + ')"><g class="pd"><path d="M0 0C-3 -7 -11 -12 -11 -20.5A11 11 0 0 1 11 -20.5C11 -12 3 -7 0 0Z" fill="#e01b24" stroke="#fff" stroke-width="1.6"/><circle cx="0" cy="-20.5" r="4.2" fill="#fff"/></g></g>'; });
      g.innerHTML = html;
    });
    var q = j === 0 ? 'search:Search for a Place' : 'search:Search for a Place|Belem Tower';
    awBubs(w, [q, 'find-location', 'route-directions', 'starred', 'map-layers', 'view-app-grid', 'window-close']);
    ov.appendChild(h('div', 'aw-mzoom', [bub('zoom-in'), bub('zoom-out')]));
    var sc = h('div', 'aw-mscale', [h('span', '', ['200 km', '200 m', '1.0 km'][j])]); sc.style.setProperty('--sw', [66, 112, 82][j] + 'px'); ov.appendChild(sc);
    ov.appendChild(h('div', 'aw-mattr', '© OpenStreetMap contributors'));
    if (j === 1) {
      var pc = h('div', 'aw-mpop');
      pc.appendChild(h('div', 'aw-mph', [h('b', '', 'Torre de Belém'), icon('window-close-symbolic')]));
      pc.appendChild(h('small', '', 'attraction')); pc.appendChild(h('small', '', 'Avenida de Brasilia, 1400-038, Lisboa, Portugal'));
      pc.appendChild(h('div', 'aw-mco', [h('span', '', '38.69159, -9.21593'), icon('edit-copy-symbolic')]));
      var acts = h('div', 'aw-macts'); acts.appendChild(h('span', 'aw-mgo', 'Directions')); ['starred', 'singularity-share', 'image-x-generic', 'web-browser'].forEach(function (n) { acts.appendChild(bub(n)); }); pc.appendChild(acts);
      ov.appendChild(pc);
    }
    if (j === 2) {
      var dp = h('div', 'aw-mdir');
      dp.appendChild(h('div', 'aw-mph', [h('b', '', 'Directions'), icon('window-close-symbolic')]));
      var md = h('div', 'aw-mmode'); [['aw-car', 'Car'], ['aw-bike', 'Bike'], ['aw-walk', 'Walk']].forEach(function (x, i) { md.appendChild(h('span', i ? '' : 'on', [icon(x[0] + '-symbolic'), x[1]])); }); dp.appendChild(md);
      var ins = h('div', 'aw-mins'); ins.appendChild(h('div', 'aw-min f', [h('span', 'caret', 'Praça do Comércio')])); ins.appendChild(h('div', 'aw-min', 'Torre de Belém')); ins.appendChild(icon('vc-swap-symbolic')); dp.appendChild(ins);
      dp.appendChild(h('b', 'aw-msum', '10 minutes · 7.9 km'));
      [['aw-start', 'Head out on Praça do Comércio', '70 m'], ['aw-st', 'Continue on Rua do Arsenal', '360 m'], ['aw-sl', 'Turn slightly left onto Largo do Corpo Santo', '70 m'], ['aw-tr', 'Turn right onto Cais do Sodré', '190 m'], ['aw-st', 'Continue on Avenida 24 de Julho', '2.4 km'], ['aw-sl', 'Keep slightly left onto Avenida da Índia', '400 m'], ['aw-tl', 'Turn left onto Viaduto de Alcântara', '310 m'], ['aw-rb', 'At the roundabout take the first exit onto Doca de Alcântara', '80 m'], ['aw-st', 'Go straight onto Doca de Alcântara', '140 m'], ['aw-tl', 'Turn left', '40 m'], ['aw-sl', 'Turn slightly left onto Avenida de Brasília', '3.5 km']].forEach(function (s, i) { var r = h('div', 'aw-mstep', [icon(s[0] + '-symbolic'), h('span', '', s[1]), h('small', '', s[2])]); r.style.setProperty('--k', i); dp.appendChild(r); });
      ov.appendChild(dp);
    }
    return { play: function () { mp.classList.remove('in'); void mp.offsetWidth; mp.classList.add('in'); } };
  };
  var ART = {
    gate: '<defs><linearGradient id="s" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#9fb4c8"/><stop offset="1" stop-color="#dfe6ea"/></linearGradient></defs><rect width="100" height="100" fill="url(#s)"/><path d="M14 100V34h6v-6h6v6h6v-6h6v6h6v-6h12v6h6v-6h6v6h6v-6h6v6h6v66Z" fill="#8a5a44"/><path d="M38 100V66a12 12 0 0 1 24 0v34Z" fill="#e9ecee"/><path d="M42 100V70a8 8 0 0 1 16 0v30Z" fill="#7d8f6a"/><path d="M14 52h72M14 74h24M62 74h24" stroke="#6f4636" stroke-width="1.2"/><path d="M0 100V92h14v8ZM86 100V90h14v10Z" fill="#5a3a2c"/>',
    brick: '<rect width="100" height="100" fill="#6b3a2e"/><g fill="#8c4b3a" stroke="#51291f" stroke-width="1.2"><path d="M0 0h24v10H0zM26 0h24v10H26zM52 0h24v10H52zM78 0h22v10H78zM-12 12h24v10h-24zM14 12h24v10H14zM62 12h24v10H62zM88 12h24v10H88zM0 24h24v10H0zM78 24h22v10H78zM-12 36h24v10h-24zM88 36h24v10H88zM0 48h24v10H0zM78 48h22v10H78zM-12 60h24v10h-24zM88 60h24v10H88zM0 72h24v10H0zM78 72h22v10H78zM-12 84h24v10h-24zM14 84h24v10H14zM62 84h24v10H62zM88 84h24v10H88z"/></g><rect x="30" y="22" width="40" height="58" fill="#eef3f1"/><path d="M30 62C42 56 56 60 70 54V80H30Z" fill="#7fa36a"/><path d="M30 70C44 66 58 70 70 66V80H30Z" fill="#5b8250"/>',
    corridor: '<rect width="100" height="100" fill="#2b2622"/><path d="M0 0 38 34H62L100 0Z" fill="#4a3f36"/><path d="M0 100 38 66H62L100 100Z" fill="#3a322b"/><path d="M0 0 38 34V66L0 100Z" fill="#5b4c3f"/><path d="M100 0 62 34V66L100 100Z" fill="#544638"/><rect x="38" y="34" width="24" height="32" fill="#f3d9a4"/><g stroke="#2b241e" stroke-width=".8" opacity=".7"><path d="M0 20 38 44M0 40 38 52M0 60 38 58M0 80 38 62M100 20 62 44M100 40 62 52M100 60 62 58M100 80 62 62"/></g>',
    earth: '<defs><radialGradient id="e" cx=".5" cy=".2" r=".9"><stop offset="0" stop-color="#a7adb5"/><stop offset=".6" stop-color="#3c4048"/><stop offset="1" stop-color="#121316"/></radialGradient></defs><rect width="100" height="100" fill="#030304"/><circle cx="50" cy="150" r="104" fill="url(#e)"/><path d="M-54 150a104 104 0 0 1 208 0" fill="none" stroke="#dfe5ec" stroke-opacity=".5" stroke-width="1.2"/>',
    nebula: '<defs><radialGradient id="n" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#d8c8ff"/><stop offset=".25" stop-color="#7b4dff"/><stop offset=".6" stop-color="#2a1666" stop-opacity=".9"/><stop offset="1" stop-color="#06040e"/></radialGradient></defs><rect width="100" height="100" fill="#06040e"/><ellipse cx="50" cy="52" rx="46" ry="34" fill="url(#n)"/><g fill="#fff"><circle cx="18" cy="16" r=".8"/><circle cx="80" cy="22" r=".6"/><circle cx="70" cy="84" r=".7"/><circle cx="24" cy="78" r=".5"/></g>',
    aurora: '<defs><linearGradient id="a" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#2cf0b2"/><stop offset=".6" stop-color="#3ab6ff"/><stop offset="1" stop-color="#8a4dff"/></linearGradient></defs><rect width="100" height="100" fill="#070a14"/><path d="M-5 46C20 30 40 56 62 40S95 30 105 36" fill="none" stroke="url(#a)" stroke-width="7" stroke-linecap="round" opacity=".9"/><path d="M-5 60C24 46 44 70 66 54S96 46 105 52" fill="none" stroke="url(#a)" stroke-width="4" opacity=".6"/><path d="M-5 72C26 62 46 80 70 68S96 62 105 66" fill="none" stroke="#8a4dff" stroke-width="3" opacity=".5"/>',
    harbour: '<defs><linearGradient id="h" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f2b880"/><stop offset=".55" stop-color="#e78f6a"/><stop offset="1" stop-color="#3b4b6b"/></linearGradient></defs><rect width="100" height="100" fill="url(#h)"/><circle cx="66" cy="50" r="10" fill="#ffe2b0"/><path d="M0 62H100V100H0Z" fill="#2e3c58"/><path d="M8 62V40h4v-6h4v28M74 62V44h6v18" fill="#1f2a40"/><path d="M30 62h26l-4 6H34Z" fill="#1a2234"/><path d="M42 62V48l8 12Z" fill="#f5efe6"/><path d="M0 72h100M10 80h80" stroke="#ffd7a8" stroke-opacity=".35"/>',
    sky: '<rect width="100" height="100" fill="#0b1328"/><g fill="#fff"><circle cx="14" cy="18" r="1"/><circle cx="34" cy="10" r=".6"/><circle cx="62" cy="24" r="1.2"/><circle cx="84" cy="12" r=".7"/><circle cx="76" cy="40" r=".8"/><circle cx="22" cy="44" r=".6"/><circle cx="48" cy="36" r=".9"/></g><path d="M14 18 34 10 48 36 62 24 84 12" fill="none" stroke="#9fb6ff" stroke-width=".6" opacity=".7"/><path d="M0 80C20 70 40 76 60 70S90 66 100 70V100H0Z" fill="#141a2c"/>',
    lamp: '<rect width="100" height="100" fill="#1b2a1f"/><circle cx="50" cy="38" r="30" fill="#2f4a33"/><path d="M50 18v14" stroke="#c9d6b8" stroke-width="2"/><path d="M36 46h28l-6-14H42Z" fill="#e6c87a"/><path d="M30 100 50 46 70 100Z" fill="#f2dc9a" opacity=".25"/><g fill="#d8b45e"><rect x="14" y="70" width="10" height="16" rx="2"/><rect x="76" y="68" width="10" height="18" rx="2"/></g>',
    matte: '<rect width="100" height="100" fill="#3a3330"/><rect x="18" y="20" width="64" height="44" rx="3" fill="#1c1d20"/><rect x="21" y="23" width="58" height="38" fill="#55606a"/><path d="M21 52C36 44 54 56 79 46V61H21Z" fill="#7d8790"/><path d="M44 64h12l3 10H41Z" fill="#26272a"/><rect x="34" y="74" width="32" height="3" rx="1.5" fill="#26272a"/>',
    studio: '<rect width="100" height="100" fill="#d8d2c8"/><path d="M0 70H100V100H0Z" fill="#a89a88"/><rect x="12" y="34" width="34" height="26" rx="2" fill="#2d2f34"/><rect x="14" y="36" width="30" height="20" fill="#5aa6d8"/><rect x="54" y="40" width="34" height="22" rx="2" fill="#2d2f34"/><rect x="56" y="42" width="30" height="16" fill="#e8b45a"/><path d="M8 62h84" stroke="#6a5c4c" stroke-width="2"/>',
    market: '<rect width="100" height="100" fill="#0e1a2a"/><g fill="#ffcf6a"><circle cx="10" cy="30" r="2"/><circle cx="26" cy="34" r="2"/><circle cx="42" cy="36" r="2"/><circle cx="58" cy="36" r="2"/><circle cx="74" cy="34" r="2"/><circle cx="90" cy="30" r="2"/></g><path d="M0 28Q50 44 100 28" fill="none" stroke="#3a4a5e" stroke-width=".6"/><path d="M8 100V58l14-8 14 8v42M44 100V54l14-8 14 8v46M78 100V60l12-6 10 6v40" fill="#e05a48"/><path d="M8 58l14-8 14 8M44 54l14-8 14 8M78 60l12-6 10 6" fill="none" stroke="#fff" stroke-width="1.4"/><rect x="0" y="86" width="100" height="14" fill="#091220"/>'
  };
  var awArt = function (k, cls) { var d = awSvg(ART[k] || ART.nebula, '0 0 100 100'); d.className = 'aw-art' + (cls ? ' ' + cls : ''); return d; };
  var awSB = function (sd, names) { var b = h('div', 'aw-sbub'); names.forEach(function (n) { b.appendChild(bub(n)); }); sd.appendChild(b); return b; };
  var awBtn = function (t, i, cls) { return h('span', 'aw-btn' + (cls ? ' ' + cls : ''), [i ? icon(i + '-symbolic') : null, t ? h('span', '', t) : null]); };
  var awSideW = function (w, wd, rows, top) { var sd = h('div', 'aw-side aw-sd2' + (top ? ' top' : '')); sd.style.width = wd + 'px'; if (top) awSB(sd, top); awNav(sd, rows); w.appendChild(sd); return sd; };
  var awMain = function (w, left, cls) { var m = h('div', 'aw-m2' + (cls ? ' ' + cls : '')); m.style.left = left + 'px'; w.appendChild(m); return m; };
  var MU_AL = { 'Quiet Matter': ['nebula', 'Nebula Choir', 4], 'Long Exposure': ['aurora', 'Orbit Quartet', 5], 'Cliff Path': ['earth', 'Coastline', 5], 'Lighthouse Hours': ['gate', 'Ada Moretti', 6], 'Deep Work': ['brick', 'Luca Ferri', 4], 'Ferry at Midnight': ['corridor', 'The Night Market', 5], 'Harbour Lights': ['harbour', 'Sara Bianchi', 4] };
  var MU_SONGS = [['Afterglow', 'Quiet Matter', '4:12'], ['Aurora Line', 'Long Exposure', '3:48'], ['Benches', 'Cliff Path', '2:56'], ['Dust', 'Quiet Matter', '5:03'], ['Eleven Kilometres', 'Cliff Path', '3:31'], ['Event Horizon', 'Quiet Matter', '6:20'], ['First Light', 'Long Exposure', '4:05'], ['Five in the Morning', 'Lighthouse Hours', '3:17'], ['Flow State', 'Deep Work', '4:44'], ['Focus', 'Deep Work', '3:59'], ['Harbour Lights', 'Harbour Lights', '3:26']];
  var awPlayer = function (w, k, title, sub, t0, t1, frac) {
    var pb = h('div', 'aw-mubar'); pb.appendChild(awArt(k, 'sm'));
    pb.appendChild(h('div', 'aw-munow', [h('b', '', title), sub ? h('small', '', sub) : null]));
    var tr = h('div', 'aw-mutr'); ['media-skip-backward', frac != null ? 'media-playback-pause' : 'media-playback-start', 'media-skip-forward'].forEach(function (n) { tr.appendChild(icon(n + '-symbolic')); }); pb.appendChild(tr);
    var sk = h('i', 'aw-seek'), fl = h('i', 'fl'), kn = h('em', ''); fl.style.width = ((frac || 0) * 100) + '%'; sk.appendChild(fl); sk.appendChild(kn); pb.appendChild(sk);
    var tm = h('small', 'aw-mutm', t0 + ' / ' + t1); pb.appendChild(tm);
    ['media-playlist-shuffle', 'media-playlist-repeat', 'view-list'].forEach(function (n) { pb.appendChild(icon(n + '-symbolic')); });
    w.appendChild(pb); return { fill: fl, time: tm };
  };
  AW.music = function (w, j) {
    awSideW(w, 260, ['Library', { i: 'folder-music', t: 'Songs', on: j === 0 }, { i: 'media-optical', t: 'Albums', on: j === 1 }, { i: 'avatar-default', t: 'Artists' }, 'Playlists', { i: 'view-list', t: 'Morning Run' }, { i: 'view-list', t: 'Late Focus' }], ['list-add', 'system-search']);
    var mn = awMain(w, 260, 'aw-mum');
    awTitle(mn, j === 0 ? 'Songs' : 'Albums', j === 0 ? '29 songs' : '7 albums');
    mn.appendChild(h('div', 'aw-murow', [awBtn('Play', 'media-playback-start', 'acc'), awBtn('Shuffle', 'media-playlist-shuffle')]));
    var pl = null;
    if (j === 0) {
      var ls = h('div', 'aw-mulist'); MU_SONGS.forEach(function (s, i) { var a = MU_AL[s[1]], r = h('div', 'aw-musong' + (i === 7 ? ' on' : '')); r.style.setProperty('--k', i); r.appendChild(awArt(a[0], 'xs')); r.appendChild(h('div', '', [h('b', '', s[0]), h('small', '', a[1] + ', ' + s[1])])); if (i === 7) r.appendChild(h('i', 'aw-eq', [h('i', ''), h('i', ''), h('i', '')])); r.appendChild(h('small', 'd', s[2])); ls.appendChild(r); }); mn.appendChild(ls);
      pl = awPlayer(w, 'gate', 'Five in the Morning', 'Ada Moretti', '1:04', '3:17', 0.33);
    } else {
      var gd = h('div', 'aw-mugrid'); Object.keys(MU_AL).forEach(function (n, i) { var a = MU_AL[n], c = h('div', 'aw-mual'); c.style.setProperty('--k', i); c.appendChild(awArt(a[0])); c.appendChild(h('b', '', n)); c.appendChild(h('small', '', a[1] + ', ' + a[2] + ' songs')); gd.appendChild(c); }); mn.appendChild(gd);
      pl = awPlayer(w, 'nebula', 'Afterglow', 'Nebula Choir', '2:31', '4:12', 0.6);
    }
    awBubs(w, ['view-app-grid', 'window-close']);
    var tk = null;
    return { play: function () { clearInterval(tk); var s = j === 0 ? 64 : 151, tot = j === 0 ? 197 : 252; tk = setInterval(function () { s = s >= tot ? 0 : s + 1; pl.fill.style.width = (s / tot * 100) + '%'; pl.time.textContent = Math.floor(s / 60) + ':' + String(s % 60).padStart(2, '0') + ' / ' + Math.floor(tot / 60) + ':' + String(tot % 60).padStart(2, '0'); }, 1000); } };
  };
  var NEWS = [['Northwind Journal', '01:58', 'A quieter kind of laptop is winning the year', 'Fanless designs and longer batteries have changed what people expect.', 'earth', 1], ['Harbour Gazette', 'Yesterday', 'The old lighthouse reopens to visitors this spring', 'After four years of restoration the tower is open again, with a new museum.', 'gate', 1], ['Northwind Journal', 'Yesterday', 'The small studios building the next generation of open hardware', 'Three teams of fewer than ten people explain how they ship.', 'studio', 1], ['Orbit Weekly', 'Yesterday', 'A new map of the night sky, drawn by amateurs', 'Six hundred backyard telescopes combined their images.', 'sky', 0], ['Harbour Gazette', 'Yesterday', 'Night market returns to the harbour front', 'Forty stalls, two stages and a ferry that runs until midnight.', 'market', 1], ['Northwind Journal', 'Yesterday', 'Why your next monitor might be matte again', 'Reflections are back on the agenda as offices fill with daylight.', 'matte', 1]];
  AW.news = function (w, j) {
    awSideW(w, 220, [{ i: 'lt-inbox', t: 'All Articles', n: 15, on: 1 }, { i: 'lt-unread', t: 'Unread', n: j ? 13 : 15 }, { i: 'starred', t: 'Starred' }, { i: 'view-pin', t: 'Saved' }, 'Feeds', { i: 'folder', t: 'Local', n: 5 }, { i: 'aw-rss', t: 'Harbour Gazette', n: 5, sub: 1 }, { i: 'folder', t: 'Science', n: 4 }, { i: 'aw-rss', t: 'Orbit Weekly', n: 4, sub: 1 }, { i: 'folder', t: 'Technology', n: 6 }, { i: 'aw-rss', t: 'Northwind Journal', n: 6, sub: 1 }]);
    var ls = h('div', 'aw-list aw-nwl'); ls.style.left = '220px'; ls.style.width = '340px'; w.appendChild(ls);
    NEWS.forEach(function (n, i) { var r = h('div', 'aw-nwr' + (j === 0 && i === 1 ? ' on' : '') + (n[5] && !(j === 0 && i === 1) ? ' un' : '')); r.style.setProperty('--k', i); r.appendChild(h('div', 'tx', [h('small', 'src', [h('b', '', n[0]), h('span', '', n[1])]), h('b', 'tt', n[2]), h('small', 'ex', n[3])])); r.appendChild(awArt(n[4], 'nw')); ls.appendChild(r); });
    var rd = awMain(w, 560, 'aw-nwrd');
    if (j === 0) {
      var a = NEWS[1], sc = h('div', 'aw-nwart'); sc.appendChild(h('small', 'src', 'Harbour Gazette  ·  Yesterday, 18:40  ·  Ada Moretti')); sc.appendChild(h('h2', '', a[2])); sc.appendChild(awArt('gate', 'hero'));
      ['After four years of restoration, the lighthouse at the end of the north pier opens its doors again on the first Saturday of spring. The tower keeps its original iron stair, all one hundred and twelve steps of it, and the lantern room has been fitted with glass that matches the 1904 drawings.', 'The keeper\'s house at the foot of the tower is now a small museum about the harbour, its ferries and the families who kept the light burning through two wars. Entry is free for residents during the first month.'].forEach(function (p) { sc.appendChild(h('p', '', p)); });
      rd.appendChild(sc);
      awBubs(w, ['starred', 'view-pin', 'web-browser', 'singularity-share', 'view-app-grid', 'window-close']);
    } else {
      var em = h('div', 'aw-empty'); em.appendChild(awI('../appicons/news', 'aw-eic')); em.appendChild(h('h2', '', 'No Article Selected')); em.appendChild(h('p', '', 'Choose an article from the list. Press J and K to move between articles.'));
      var ac = h('div', 'aw-acx'); [['view-refresh', 'Refresh Feeds', 'Look for new articles now'], ['list-add', 'Add Feed', 'Follow a website or a feed address'], ['system-search', 'Search Articles', 'Find an article by its words']].forEach(function (x, i) { var r = h('div', 'aw-act', [icon(x[0] + '-symbolic'), h('div', '', [h('b', '', x[1]), h('small', '', x[2])]), icon('go-next-symbolic')]); r.style.setProperty('--k', i); ac.appendChild(r); }); em.appendChild(ac); rd.appendChild(em);
      awBubs(w, ['search:Search Articles', 'list-add', 'view-refresh', 'view-app-grid', 'window-close']);
    }
    return {};
  };
  var POD = [['Slow Builders', 'Ada Moretti', 'gate'], ['Night Sky Notes', 'Orbit Weekly', 'aurora'], ['Harbour Stories', 'Harbour Gazette', 'corridor'], ['Deep Work Radio', 'Luca Ferri', 'brick']];
  AW.podcasts = function (w, j) {
    awSideW(w, 220, [{ i: 'view-grid', t: 'Shows', on: j === 0 }, { i: 'lt-unread', t: 'New Episodes', n: j ? null : 8 }, { i: 'view-list', t: 'Up Next', n: 3 }, { i: 'preferences-system-time', t: 'In Progress', on: j === 1 }, { i: 'folder-download', t: 'Downloads' }, { i: 'system-search', t: 'Discover' }]);
    var mn = awMain(w, 220, j ? 'aw-mum' : '');
    if (j === 0) {
      awTitle(mn, 'Shows', '4 shows'); var gd = h('div', 'aw-mugrid four pods'); POD.forEach(function (p, i) { var c = h('div', 'aw-mual'); c.style.setProperty('--k', i); var ar = awArt(p[2]); ar.appendChild(h('i', 'aw-badge', '2')); c.appendChild(ar); c.appendChild(h('b', '', p[0])); c.appendChild(h('small', '', p[1])); gd.appendChild(c); }); mn.appendChild(gd);
      mn.appendChild(h('div', 'aw-cap aw-pdcap', 'New Episodes'));
      [['The Perseids, without a telescope', 'Night Sky Notes  ·  12 November  ·  18 min', 'aurora'], ['The keeper who stayed', 'Harbour Stories  ·  11 November  ·  31 min', 'corridor'], ['Brick by brick, a gate from 1340', 'Slow Builders  ·  10 November  ·  42 min', 'gate']].forEach(function (e, i) { var r = h('div', 'aw-musong pd'); r.style.setProperty('--k', i + 4); r.appendChild(awArt(e[2], 'xs')); r.appendChild(h('div', '', [h('b', '', e[0]), h('small', '', e[1])])); r.appendChild(icon('folder-download-symbolic')); r.appendChild(icon('media-playback-start-symbolic')); mn.appendChild(r); });
      awBubs(w, ['search:Search Shows', 'list-add', 'view-refresh', 'view-app-grid', 'window-close']);
    } else {
      var hd = h('div', 'aw-pdhd'); hd.appendChild(awArt('aurora', 'pd')); hd.appendChild(h('div', '', [h('h1', 'aw-h1', 'Night Sky Notes'), h('div', 'aw-sub', 'Orbit Weekly  ·  Science'), h('p', '', 'Ten minutes on what to look for tonight, from people who look up for a living.'), h('div', 'aw-murow', [awBtn('Play Latest', 'media-playback-start', 'acc'), awBtn('Subscribed', 'object-select')])])); mn.appendChild(hd);
      [['The Perseids, without a telescope', '12 November', '18 min', 0.42], ['Why Jupiter looks different this month', '5 November', '22 min'], ['A map of the night, drawn by amateurs', '29 October', '15 min', 1], ['Saturn\'s rings, edge on', '22 October', '19 min', 1]].forEach(function (e, i) { var r = h('div', 'aw-pdep' + (i === 0 ? ' on' : '')); r.style.setProperty('--k', i); r.appendChild(h('div', '', [h('b', '', e[0]), h('small', '', e[1] + '  ·  ' + e[2] + (e[3] === 1 ? '  ·  Played' : ''))])); if (e[3] && e[3] < 1) { var bar = h('i', 'aw-seek sm'), f = h('i', 'fl'); f.style.width = e[3] * 100 + '%'; bar.appendChild(f); r.appendChild(bar); } r.appendChild(icon((i === 0 ? 'media-playback-pause' : 'media-playback-start') + '-symbolic')); mn.appendChild(r); });
      var pl = awPlayer(w, 'aurora', 'The Perseids, without a telescope', 'Night Sky Notes', '7:34', '18:00', 0.42); w.querySelector('.aw-mubar').style.left = '220px';
      awBubs(w, ['search:Search Shows', 'list-add', 'view-refresh', 'view-app-grid', 'window-close']);
      var tk = null; return { play: function () { clearInterval(tk); var s = 454; tk = setInterval(function () { s++; pl.fill.style.width = (s / 1080 * 100) + '%'; pl.time.textContent = Math.floor(s / 60) + ':' + String(s % 60).padStart(2, '0') + ' / 18:00'; }, 1000); } };
    }
    return {};
  };
  AW.radio = function (w, j) {
    awSideW(w, 220, [{ i: 'folder-music', t: 'Library', on: 1 }, { i: 'document-open-recent', t: 'Recently Played' }, { i: 'view-list', t: 'History' }, { i: 'alarm', t: 'Alarms' }, 'Discover', { i: 'network-wireless', t: 'Popular' }, { i: 'folder-music', t: 'Genres' }, { i: 'aw-flag', t: 'Countries' }, { i: 'preferences-desktop-locale', t: 'Languages' }]);
    var mn = awMain(w, 220, 'aw-mum'); awTitle(mn, 'Library', '6 stations');
    var ls = h('div', 'aw-rdl'); [['Harbour FM', 'pop, local  ·  Portugal  ·  MP3 128 kbps', 'harbour'], ['Northwind Jazz', 'jazz, smooth jazz  ·  Netherlands  ·  MP3 192 kbps', 'lamp'], ['Classic Ninety', 'classical  ·  Austria  ·  MP3 128 kbps', 'earth'], ['Radio Lumen', 'news, talk  ·  Italy  ·  MP3 192 kbps', 'studio'], ['Deep Space Ambient', 'ambient, chillout  ·  Iceland  ·  MP3 128 kbps', 'nebula'], ['Coastline 104', 'rock, indie  ·  Ireland  ·  MP3 192 kbps', 'corridor']].forEach(function (s, i) { var r = h('div', 'aw-musong' + (i === 1 ? ' on' : '')); r.style.setProperty('--k', i); r.appendChild(awArt(s[2], 'xs')); r.appendChild(h('div', '', [h('b', '', s[0]), h('small', '', s[1])])); if (i === 1) r.appendChild(h('i', 'aw-eq', [h('i', ''), h('i', ''), h('i', '')])); var st = icon('starred-symbolic'); st.classList.add('st'); r.appendChild(st); r.appendChild(icon((i === 1 ? 'media-playback-stop' : 'media-playback-start') + '-symbolic')); ls.appendChild(r); }); mn.appendChild(ls);
    var pb = h('div', 'aw-mubar'); pb.style.left = '220px'; pb.appendChild(awArt('lamp', 'sm')); pb.appendChild(h('div', 'aw-munow wide', [h('b', '', 'Northwind Jazz'), h('small', 'aw-rdnow', 'Blue in Green  ·  Live from the Concertgebouw')])); pb.appendChild(h('span', 'aw-live', 'LIVE'));
    var vol = h('div', 'aw-vol', [icon('audio-volume-high-symbolic'), h('i', 'aw-seek', [h('i', 'fl')])]); vol.querySelector('.fl').style.width = '70%'; pb.appendChild(vol); pb.appendChild(icon('media-record-symbolic')); pb.appendChild(icon('media-playback-stop-symbolic')); w.appendChild(pb);
    awBubs(w, ['search:Search Stations', 'list-add', 'view-app-grid', 'window-close']);
    return {};
  };
  var AUTH = [['Code Hosting', 'adamoretti', '#c061cb', 627576, 'Work'], ['Harbour Bank', 'ada.moretti', '#e64980', 531041, 'Finance'], ['Northwind Mail', 'ada.moretti@northwind.example', '#e66100', 702014, 'Work'], ['Orbit Forum', 'ada_m', '#33b07a', 194771, ''], ['Photo Share', 'ada.photos', '#2ec27e', 65458, ''], ['Sinty Cloud', 'ada@sinty.example', '#3584e4', 368652, ''], ['Coast Pay', 'ada.moretti', '#9141ac', 840317, 'Finance']];
  var awCode = function (n) { var s = String(n).padStart(6, '0'); return s.slice(0, 3) + ' ' + s.slice(3); };
  AW.authenticator = function (w, j) {
    var mn = awMain(w, 0, 'aw-au'); mn.appendChild(h('div', 'aw-chips', [h('span', j ? '' : 'on', 'All'), h('span', j ? 'on' : '', 'Finance'), h('span', '', 'Work')]));
    var ls = h('div', 'aw-aul'), rings = [], codes = [];
    AUTH.filter(function (a) { return !j || a[4] === 'Finance'; }).forEach(function (a, i) { var r = h('div', 'aw-aur' + (j && i === 0 ? ' cp' : '')); r.style.setProperty('--k', i); var tl = h('i', 'aw-tile', a[0][0]); tl.style.background = a[2]; r.appendChild(tl); var c = h('b', 'otc', awCode(a[3])); codes.push([c, a[3]]); r.appendChild(h('div', '', [h('strong', '', a[0]), h('small', '', a[1]), c])); var rg = h('i', 'aw-ring'); rg.innerHTML = '<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="9" fill="none" stroke="currentColor" stroke-opacity=".2" stroke-width="2.4"/><circle class="a" cx="12" cy="12" r="9" fill="none" stroke-width="2.4" pathLength="30" stroke-dasharray="30" transform="rotate(-90 12 12)"/></svg><span></span>'; rings.push(rg); r.appendChild(rg); r.appendChild(icon('edit-copy-symbolic')); ls.appendChild(r); });
    mn.appendChild(ls);
    if (j) mn.appendChild(h('div', 'aw-toast', [icon('object-select-symbolic'), h('span', '', 'Code copied, it clears in 30 seconds')]));
    awBubs(w, ['list-add', 'search:Search Accounts', 'view-app-grid', 'window-close']);
    var tk = null, t = j ? 21 : 9;
    var paint = function () { rings.forEach(function (g) { g.querySelector('.a').style.strokeDashoffset = String(30 - t); g.querySelector('span').textContent = t; g.classList.toggle('low', t <= 5); }); };
    paint();
    return { play: function () { clearInterval(tk); tk = setInterval(function () { t--; if (t <= 0) { t = 30; codes.forEach(function (c) { c[1] = (c[1] * 7919 + 104729) % 1000000; c[0].textContent = awCode(c[1]); c[0].classList.remove('nw'); void c[0].offsetWidth; c[0].classList.add('nw'); }); } paint(); }, 1000); } };
  };
  var REC = [['Interview with the lighthouse keeper', 'Today at 03:01', '21:52'], ['Lecture: the history of maps', '13 November at 02:01', '47:55'], ['Ideas for the spring newsletter', '11 November at 01:01', '3:34'], ['Team meeting, Monday', '9 November at 00:01', '29:08'], ['Guitar riff', '6 November at 23:01', '0:47'], ['Grocery list', '4 November at 22:01', '0:33']];
  var awWave = function (n, seed, cls) { var d = h('i', 'aw-wave' + (cls ? ' ' + cls : '')); for (var i = 0; i < n; i++) { var v = Math.abs(Math.sin(i * 0.7 + seed) * 0.6 + Math.sin(i * 0.23 + seed * 2) * 0.4); var b = h('i', ''); b.style.height = (12 + v * 88) + '%'; d.appendChild(b); } return d; };
  AW.voice = function (w, j) {
    var lf = awMain(w, 0, 'aw-vcl'); lf.style.right = '420px';
    var ls = h('div', 'aw-vcr'); ls.appendChild(h('h1', 'aw-h1', 'Recordings'));
    var card = h('div', 'aw-vccard'); REC.forEach(function (r, i) { var e = h('div', 'aw-vcrow' + (j === 0 && i === 0 ? ' on' : '')); e.style.setProperty('--k', i); e.appendChild(awWave(16, i * 1.7)); e.appendChild(h('div', '', [h('b', '', r[0]), h('small', '', r[1])])); e.appendChild(h('small', 'd', r[2])); card.appendChild(e); }); ls.appendChild(card); w.appendChild(ls);
    var tk = null;
    if (j === 0) {
      lf.appendChild(h('div', 'aw-vcw', [awI('../appicons/voice', 'aw-eic'), h('h2', '', 'Recorder'), h('p', '', 'Record voice notes, lectures and meetings, then trim, export and share them.')]));
      var ac = h('div', 'aw-acx'); [['media-record', 'New Recording', 'Start recording from the selected microphone', 'Ctrl+R'], ['audio-input-microphone', 'Choose a Microphone', 'Records from System Default']].forEach(function (x, i) { var r = h('div', 'aw-act', [icon(x[0] + '-symbolic'), h('div', '', [h('b', '', x[1]), h('small', '', x[2])]), x[3] ? h('small', 'kb', x[3]) : null, icon('go-next-symbolic')]); r.style.setProperty('--k', i); ac.appendChild(r); }); lf.firstChild.appendChild(ac);
      awBubs(w, ['audio-input-microphone', 'view-app-grid', 'window-close']);
      return {};
    }
    var live = h('div', 'aw-vclive'); live.appendChild(h('small', 'aw-vcst', [h('i', 'dot', ''), 'Recording']));
    var tm = h('b', 'aw-vctm', '00:12.4'); live.appendChild(tm);
    var sc = h('div', 'aw-vcsc'), wv = awWave(120, 3.1, 'big'); sc.appendChild(wv); sc.appendChild(h('i', 'aw-vcph')); live.appendChild(sc);
    live.appendChild(h('div', 'aw-vcbt', [h('span', 'aw-rbtn', [icon('media-playback-pause-symbolic')]), h('span', 'aw-rbtn stop', [h('i', '')]), h('span', 'aw-rbtn', [icon('edit-delete-symbolic')])]));
    live.appendChild(h('small', 'aw-vcmic', 'Built-in Microphone  ·  48 kHz')); lf.appendChild(live);
    awBubs(w, ['audio-input-microphone', 'view-app-grid', 'window-close']);
    return { play: function () { clearInterval(tk); var s = 124, k = 0; tk = setInterval(function () { s++; tm.textContent = String(Math.floor(s / 600)).padStart(2, '0') + ':' + String(Math.floor(s / 10) % 60).padStart(2, '0') + '.' + (s % 10); k++; var b = wv.firstChild; wv.appendChild(b); b.style.height = (12 + Math.abs(Math.sin(k * 0.7) * 0.6 + Math.sin(k * 0.23) * 0.4) * 88) + '%'; }, 100); } };
  };
  AW.clock = function (w, j) {
    var mn = awMain(w, 0, 'aw-ck2');
    awBubs(w, [mkSeg('aw-seg', ['Alarms', 'World', 'Stopwatch', 'Timer'], j ? 3 : 0), 'list-add', 'window-close']);
    if (j === 0) {
      var card = h('div', 'aw-ckcard'); [['06:45', 'Weekdays', 'Workdays', 1], ['08:30', 'Weekends', 'Weekend', 1], ['14:00', 'Once', 'Call with Luca', 0], ['22:30', 'Every day', 'Time to read', 1], ['07:15', 'Mon, Wed, Fri', 'Gym', 0]].forEach(function (a, i) { var r = h('div', 'aw-ckal' + (a[3] ? '' : ' off')); r.style.setProperty('--k', i); r.appendChild(h('div', '', [h('b', '', a[0]), h('small', '', a[1] + '  ·  ' + a[2])])); r.appendChild(icon('document-edit-symbolic')); r.appendChild(icon('user-trash-symbolic')); r.appendChild(h('span', 'sui-switch' + (a[3] ? ' on' : ''))); card.appendChild(r); }); mn.appendChild(card);
      mn.appendChild(h('small', 'aw-cknext', 'Next alarm in 3 hours and 41 minutes'));
      return {};
    }
    var tr = h('div', 'aw-tmr'); tr.innerHTML = '<svg viewBox="0 0 200 200"><circle cx="100" cy="100" r="88" fill="none" stroke="currentColor" stroke-opacity=".12" stroke-width="8"/><circle class="a" cx="100" cy="100" r="88" fill="none" stroke-width="8" stroke-linecap="round" pathLength="1000" stroke-dasharray="1000" transform="rotate(-90 100 100)"/></svg>';
    var tt = h('b', '', '04:12'), lb = h('small', '', 'Pasta'); tr.appendChild(h('div', 'in', [lb, tt, h('small', 'end', 'Rings at 03:28')])); mn.appendChild(tr);
    mn.appendChild(h('div', 'aw-tmbt', [h('span', 'aw-rbtn', [icon('view-refresh-symbolic')]), h('span', 'aw-rbtn big', [icon('media-playback-pause-symbolic')]), h('span', 'aw-rbtn', [icon('list-add-symbolic')])]));
    mn.appendChild(h('div', 'aw-tmpre', [h('span', '', '1 min'), h('span', '', '5 min'), h('span', 'on', '8 min'), h('span', '', '15 min'), h('span', '', '30 min')]));
    var tk = null, arc = tr.querySelector('.a');
    return { play: function () { clearInterval(tk); var s = 252; arc.style.strokeDashoffset = String(1000 - s / 480 * 1000); tk = setInterval(function () { s = s <= 0 ? 480 : s - 1; tt.textContent = String(Math.floor(s / 60)).padStart(2, '0') + ':' + String(s % 60).padStart(2, '0'); arc.style.strokeDashoffset = String(1000 - s / 480 * 1000); }, 1000); } };
  };
  var awTyper = function (node, txt, ms, done) { var i = 0, t = setInterval(function () { i++; node.textContent = txt.slice(0, i); if (i >= txt.length) { clearInterval(t); if (done) done(); } }, ms); return t; };
  AW.translate = function (w, j) {
    var mn = awMain(w, 0, 'aw-tr');
    var src = j ? ['Detected: Portuguese', 'O farol abre de novo na primavera. A entrada é gratuita para os moradores durante o primeiro mês.'] : ['English', 'The old lighthouse reopens to visitors this spring. Entry is free for residents during the first month.'];
    var dst = j ? ['English', 'The lighthouse opens again in spring. Entry is free for residents during the first month.'] : ['Italian', 'Il vecchio faro riapre ai visitatori questa primavera. L\'ingresso è gratuito per i residenti durante il primo mese.'];
    var a = h('div', 'aw-trp'), b = h('div', 'aw-trp out');
    a.appendChild(h('div', 'aw-trh', [awDn(src[0])])); var at = h('div', 'aw-trt', [h('span', 'typed', src[1]), h('i', 'caret', '')]); a.appendChild(at); a.appendChild(h('div', 'aw-trf', [h('small', '', src[1].length + ' characters'), icon('audio-volume-high-symbolic'), icon('edit-clear-symbolic')]));
    b.appendChild(h('div', 'aw-trh', [awDn(dst[0])])); var bt = h('div', 'aw-trt', dst[1]); b.appendChild(bt); b.appendChild(h('div', 'aw-trf', [h('small', '', 'MyMemory'), icon('starred-symbolic'), icon('edit-copy-symbolic'), icon('singularity-share-symbolic')]));
    mn.appendChild(h('div', 'aw-trrow', [a, h('span', 'sui-bub ic aw-swap', [icon('media-playlist-repeat-symbolic')]), b]));
    awBubs(w, ['media-playlist-repeat', 'document-open-recent', 'starred', 'view-app-grid', 'window-close']);
    var tk = []; var ty = at.querySelector('.typed');
    return { play: function () { tk.forEach(clearInterval); ty.textContent = ''; bt.style.opacity = '0'; tk = [awTyper(ty, src[1], 38, function () { bt.style.transition = 'opacity .5s ease'; bt.style.opacity = '1'; })]; } };
  };
  var GIT = [['Update spring opening hours', 'c6481ea', 'Luca Ferri', '4 weeks ago', 'main'], ['Rowing club centenary', '3ac3f4e', 'Ada Moretti', '4 weeks ago'], ['Compress the photos', '47f0975', 'Ada Moretti', '4 weeks ago'], ['Merge the ferry timetable', 'a99d8b4', 'Ada Moretti', '4 weeks ago', '', 'm'], ['Night market page', '82d3e6a', 'Luca Ferri', '4 weeks ago', 'timetable', 'b'], ['Fix the ferry timetable', '3af2149', 'Ada Moretti', '4 weeks ago', '', 'b'], ['Map of the cliff path', '53fd4ff', 'Ada Moretti', '5 weeks ago'], ['Add opening hours', '0775065', 'Luca Ferri', '5 weeks ago'], ['Add the lighthouse page', '52121f8', 'Ada Moretti', '5 weeks ago'], ['Start the harbour site', '29e1fca', 'Ada Moretti', '5 weeks ago']];
  AW.git = function (w, j) {
    var sd = awSideW(w, 220, ['Repositories', { i: 'folder', t: 'harbour-site', on: 1 }, { i: 'folder', t: 'notes' }, 'Branches', { i: 'aw-branch', t: 'main', on: 0 }, { i: 'aw-branch', t: 'timetable' }, 'Remotes', { i: 'network-server', t: 'origin' }]);
    sd.appendChild(h('div', 'aw-foot', [icon('aw-branch-symbolic'), h('span', '', 'on main  ·  2 changes')]));
    var ls = h('div', 'aw-list aw-gtl'); ls.style.left = '220px'; ls.style.width = '330px'; w.appendChild(ls);
    ls.appendChild(h('div', 'aw-gtwc' + (j ? '' : ' on'), [icon('document-edit-symbolic'), h('b', '', 'Working Changes'), h('small', 'n', '2')]));
    var gr = h('div', 'aw-gtg'); GIT.forEach(function (c, i) { var r = h('div', 'aw-gtc' + (j && i === 3 ? ' on' : '') + (c[5] === 'b' ? ' br' : '')); r.style.setProperty('--k', i); r.appendChild(h('i', 'dot' + (c[5] === 'm' ? ' m' : ''))); r.appendChild(h('div', '', [h('b', '', [c[4] ? h('em', c[4], c[4]) : null, c[0]]), h('small', '', c[1] + '  ·  ' + c[2] + '  ·  ' + c[3])])); gr.appendChild(r); }); ls.appendChild(gr);
    var mn = awMain(w, 550, 'aw-gtm');
    if (j === 0) {
      var fl = h('div', 'aw-gtfiles'); [['M', 'hours.html', '+4 -2', 1], ['A', 'photos/winter.jpg', 'binary', 1]].forEach(function (f) { fl.appendChild(h('div', 'aw-gtf', [awCheck(f[3]), h('i', 'st ' + f[0], f[0]), h('span', '', f[1]), h('small', '', f[2])])); }); mn.appendChild(fl);
      var df = h('div', 'aw-diff'); [['h', '@@ -12,8 +12,10 @@ <section class="hours">'], ['', '  <h2>Opening hours</h2>'], ['', '  <table>'], ['d', '    <tr><td>Monday to Friday</td><td>9:00 to 17:00</td></tr>'], ['a', '    <tr><td>Monday to Friday</td><td>9:00 to 18:00</td></tr>'], ['d', '    <tr><td>Saturday</td><td>10:00 to 13:00</td></tr>'], ['a', '    <tr><td>Saturday</td><td>10:00 to 16:00</td></tr>'], ['a', '    <tr><td>Sunday</td><td>Closed</td></tr>'], ['a', '    <tr><td colspan="2">Free entry for residents in April</td></tr>'], ['', '  </table>'], ['', '</section>']].forEach(function (l, i) { var e = h('div', 'ln ' + l[0], [h('i', '', l[0] === 'h' ? '' : String(12 + i)), h('span', '', l[1])]); e.style.setProperty('--k', i); df.appendChild(e); }); mn.appendChild(df);
      var cm = h('div', 'aw-gtcm'); var ty = h('span', 'typed', ''); cm.appendChild(h('div', 'aw-gtin', [ty, h('i', 'caret', '')])); cm.appendChild(h('div', 'aw-murow', [awBtn('Stage All'), h('span', 'grow', ''), awBtn('Commit', null, 'acc')])); mn.appendChild(cm);
      awBubs(w, ['folder-open', 'view-refresh', 'list-add', 'go-down', 'go-up', 'view-app-grid', 'window-close']);
      var tk = null; return { play: function () { clearInterval(tk); ty.textContent = ''; tk = setTimeout(function () { tk = awTyper(ty, 'Longer hours for the spring season', 55); }, 900); } };
    }
    mn.appendChild(h('div', 'aw-gthd', [h('h1', 'aw-h1', 'Merge the ferry timetable'), h('div', 'aw-sub', 'a99d8b4  ·  Ada Moretti  ·  4 weeks ago'), h('div', 'aw-gtpar', [h('small', '', 'Parents'), h('code', '', '47f0975'), h('code', '', '82d3e6a')])]));
    var fl2 = h('div', 'aw-gtfiles'); [['M', 'ferry.html', '+38 -4'], ['A', 'market.html', '+61'], ['M', 'style.css', '+12 -1'], ['A', 'photos/market.jpg', 'binary']].forEach(function (f, i) { var r = h('div', 'aw-gtf', [h('i', 'st ' + f[0], f[0]), h('span', '', f[1]), h('small', '', f[2])]); r.style.setProperty('--k', i); fl2.appendChild(r); }); mn.appendChild(fl2);
    awBubs(w, ['folder-open', 'view-refresh', 'list-add', 'go-down', 'go-up', 'view-app-grid', 'window-close']);
    return {};
  };
  var VM_SCR = function (k) { if (k === 'sinty') { var d = h('div', 'aw-vmscr sinty'); d.appendChild(phPhoto()); d.appendChild(h('i', 'bar', '')); d.appendChild(h('i', 'dock', '')); return d; } var t = h('div', 'aw-vmscr con'); t.textContent = k; return t; };
  AW.machines = function (w, j) {
    var mn = awMain(w, 0, 'aw-vm');
    if (j === 0) {
      awTitle(mn, 'Machines', '4 machines  ·  1 running');
      var gd = h('div', 'aw-vmgrid'); [['Sinty OS 27 Test', 'Sinty OS 27  ·  4 GB  ·  2 cores', 'sinty', 'Running'], ['Debian Server', 'Debian 13  ·  2 GB  ·  2 cores', 'debian login: _', 'Off'], ['Fedora Workstation', 'Fedora 43  ·  8 GB  ·  4 cores', 'Fedora Linux 43\nKernel 6.17 on x86_64\n\nworkstation login: _', 'Off'], ['FreeBSD Lab', 'FreeBSD 15  ·  2 GB  ·  1 core', 'FreeBSD/amd64 (lab)\n\nlogin: _', 'Off']].forEach(function (m, i) { var c = h('div', 'aw-vmc'); c.style.setProperty('--k', i); var s = VM_SCR(m[2]); s.appendChild(h('small', 'st' + (m[3] === 'Running' ? ' on' : ''), m[3])); c.appendChild(s); c.appendChild(h('b', '', m[0])); c.appendChild(h('small', '', m[1])); gd.appendChild(c); }); mn.appendChild(gd);
      awBubs(w, ['list-add', 'view-app-grid', 'window-close']);
      return {};
    }
    mn.classList.add('run'); var big = VM_SCR('sinty'); big.classList.add('big'); mn.appendChild(big);
    mn.appendChild(h('div', 'aw-vmst', [h('i', 'dot', ''), h('b', '', 'Sinty OS 27 Test'), h('small', '', 'Running  ·  CPU 7%  ·  Memory 1.4 of 4 GB')]));
    awBubs(w, ['go-previous', 'media-playback-pause', 'system-shutdown', 'view-fullscreen', 'view-more', 'window-close']);
    return {};
  };
  AW.reader = function (w, j) {
    var sd = h('div', 'aw-side aw-rdsd'); sd.style.width = '200px'; sd.appendChild(h('div', 'aw-trh', [awDn('Pages')])); [0, 1, 2].forEach(function (p) { var t = h('div', 'aw-rdth' + (p === (j ? 2 : 0) ? ' on' : '')); t.appendChild(h('i', 'pg' + p, '')); t.appendChild(h('small', '', String(p + 1))); sd.appendChild(t); }); w.appendChild(sd);
    var mn = awMain(w, 200, 'aw-rdm'); var pg = h('div', 'aw-page2');
    if (j === 0) {
      pg.appendChild(awArt('gate', 'pdf')); pg.appendChild(h('small', 'kick', 'HARBOUR SOCIETY GUIDE')); pg.appendChild(h('h1', '', 'The Lighthouse Walk')); pg.appendChild(h('p', 'lead', 'Seven kilometres of coast, one tower and a slow road back by ferry.'));
      pg.appendChild(h('h3', '', 'Before you set out')); var p1 = h('p', '', ['The cliff path starts behind the harbour gate. ', h('mark', 'hl', 'Wear proper shoes: after rain the stones near the tower are slippery'), ', and the last ferry back leaves at 18:40.']); pg.appendChild(p1);
      mn.appendChild(pg);
      awBubs(w, ['sidebar-show', 'zoom-out', 'zoom-in', 'singularity-markup-highlighter', 'document-edit', h('span', 'sui-bub aw-tb', '1 / 3'), 'view-app-grid', 'window-close']);
      return { play: function () { var m = pg.querySelector('mark'); m.classList.remove('on'); setTimeout(function () { m.classList.add('on'); }, 800); } };
    }
    pg.classList.add('sig'); pg.appendChild(h('h3', '', 'Volunteer agreement')); pg.appendChild(h('p', '', 'I agree to guide one walk a month from April to October, to follow the safety notes of the Harbour Society and to cancel the walk when the coastguard closes the cliff path.'));
    pg.appendChild(h('div', 'aw-sigrow', [h('div', '', [h('small', '', 'Name'), h('b', '', 'Ada Moretti')]), h('div', '', [h('small', '', 'Date'), h('b', '', '15 November 2026')])]));
    var box = h('div', 'aw-sigbox'); box.innerHTML = '<svg viewBox="0 0 300 90"><path class="sg" pathLength="1" d="M18 62C30 20 44 14 48 40S40 78 34 64 60 30 72 46 80 60 92 44 104 34 108 50 122 58 130 40 146 26 150 52 158 60 172 40 188 30 194 52 208 58 226 36C238 24 250 40 262 46 274 50 284 38 290 34" fill="none" stroke="#1c3d8c" stroke-width="3" stroke-linecap="round"/></svg>'; box.appendChild(h('small', '', 'Signature')); pg.appendChild(box); mn.appendChild(pg);
    mn.appendChild(h('div', 'aw-sigbar', [icon('document-edit-symbolic'), h('span', '', 'Draw your signature, then place it on the page'), awBtn('Clear'), awBtn('Place', null, 'acc')]));
    awBubs(w, ['sidebar-show', 'zoom-out', 'zoom-in', 'singularity-markup-highlighter', 'document-edit', h('span', 'sui-bub aw-tb', '3 / 3'), 'view-app-grid', 'window-close']);
    return { play: function () { var p = box.querySelector('.sg'); p.classList.remove('on'); void p.getBoundingClientRect(); p.classList.add('on'); } };
  };
  var PW = [['Code Hosting', 'adamoretti', '#2ec27e', 'code.example'], ['Harbour Bank', 'ada.moretti', '#e64980', 'harbourbank.example'], ['Harbour Cafe Wi-Fi', 'Wi-Fi network', '#f6a700', ''], ['Northwind Mail', 'ada.moretti@northwind.example', '#9141ac', 'mail.northwind.example'], ['Orbit Forum', 'ada_m', '#e66100', 'orbit-forum.example'], ['Photo Share', 'ada.photos', '#3584e4', 'photoshare.example'], ['Sinty Cloud', 'ada@sinty.example', '#e5a50a', 'cloud.sinty.example']];
  AW.passwords = function (w, j) {
    awSideW(w, 220, ['Passwords', { i: 'view-list', t: 'All Items', n: 19, on: j === 0 }, { i: 'web-browser', t: 'Websites', n: 7, on: j === 1 }, { i: 'network-wireless', t: 'Apps and Networks', n: 12 }, 'Keyrings', { i: 'mt-key', t: 'Login' }, { i: 'list-add', t: 'New Keyring' }]);
    var ls = h('div', 'aw-list aw-pwl'); ls.style.left = '220px'; ls.style.width = '320px'; w.appendChild(ls); awTitle(ls, j ? 'Websites' : 'All Items', j ? '7 items' : 'Login  ·  19 items');
    PW.filter(function (p) { return !j || p[3]; }).forEach(function (p, i) { var r = h('div', 'aw-pwr' + (i === 1 ? ' on' : '')); r.style.setProperty('--k', i); var av = h('i', 'aw-tile r', p[0][0]); av.style.background = p[2]; r.appendChild(av); r.appendChild(h('div', '', [h('b', '', p[0]), h('small', '', p[1])])); r.appendChild(icon('edit-copy-symbolic')); ls.appendChild(r); });
    var mn = awMain(w, 540, 'aw-pwd');
    var av = h('i', 'aw-tile big', 'H'); av.style.background = '#e64980'; mn.appendChild(h('div', 'aw-pwhd', [av, h('div', '', [h('h1', 'aw-h1', 'Harbour Bank'), h('div', 'aw-sub', 'harbourbank.example')])]));
    var pass = h('span', 'pw', '••••••••••••••'), card = h('div', 'aw-pwcard');
    [['Username', h('span', '', 'ada.moretti'), 'edit-copy'], ['Password', pass, 'view-reveal'], ['Website', h('span', 'lk', 'https://harbourbank.example'), 'web-browser'], ['One-Time Code', h('span', 'otp', '531 041'), 'edit-copy']].forEach(function (f, i) { var r = h('div', 'aw-pwf'); r.style.setProperty('--k', i); r.appendChild(h('div', '', [h('small', '', f[0]), f[1]])); r.appendChild(icon(f[2] + '-symbolic')); card.appendChild(r); }); mn.appendChild(card);
    mn.appendChild(h('div', 'aw-pwmeta', [h('div', 'aw-strength', [h('i', 'on', ''), h('i', 'on', ''), h('i', 'on', ''), h('i', 'on', '')]), h('small', '', 'Strong password  ·  Changed 3 weeks ago  ·  Not found in known leaks')]));
    awBubs(w, ['search:Search Passwords', 'list-add', 'kf-lock', 'view-app-grid', 'window-close']);
    return { play: function () { pass.textContent = '••••••••••••••'; pass.classList.remove('rv'); setTimeout(function () { pass.textContent = 'tide-Gate-4417-anchor'; pass.classList.add('rv'); }, 1400); } };
  };
  var MSG = { luca: [['in', 'Are you still up for the lighthouse walk on Saturday?', '18:02'], ['out', 'Yes! Meeting at the harbour gate at 9?', '18:04'], ['in', 'Perfect. Bring a jacket, the wind on the cliff path is no joke', '18:05'], ['in', 'And the last ferry back is 18:40', '18:05']], club: [['in', 'Training moved to 7:30 tomorrow, the river is high', '09:12', 'Sara Bianchi'], ['in', 'Who can bring the spare oars?', '09:20', 'Marco Rossi'], ['out', 'I can, they are in my car', '09:24'], ['in', 'Thanks Ada!', '09:25', 'Sara Bianchi']] };
  AW.messages = function (w, j) {
    var ls = h('div', 'aw-list aw-mgl'); ls.style.left = '0'; ls.style.width = '320px'; ls.style.background = 'var(--sd-bg)'; w.appendChild(ls); awTitle(ls, 'Messages', 'Pixel 8 via Nearby');
    [['Luca Ferri', 'And the last ferry back is 18:40', '18:05', '#3584e4', 'luca'], ['Rowing Club', 'Sara: Thanks Ada!', '09:25', '#2ec27e', 'club'], ['Sara Bianchi', 'See you at the market tonight', 'Yesterday', '#e66100'], ['Marco Rossi', 'The photos came out great', 'Yesterday', '#9141ac'], ['Harbour Bakery', 'Your order is ready to collect', 'Monday', '#c64600']].forEach(function (c, i) { var on = (j === 0 && i === 0) || (j === 1 && i === 1), r = h('div', 'aw-pwr mg' + (on ? ' on' : '')); r.style.setProperty('--k', i); var av = h('i', 'aw-tile r', c[0][0]); av.style.background = c[3]; r.appendChild(av); r.appendChild(h('div', '', [h('b', '', c[0]), h('small', '', c[1])])); r.appendChild(h('small', 't', c[2])); ls.appendChild(r); });
    var mn = awMain(w, 320, 'aw-mgm'); var who = j ? 'Rowing Club' : 'Luca Ferri';
    mn.appendChild(h('div', 'aw-mghd', [h('b', '', who), h('small', '', j ? '6 people  ·  SMS group' : '+39 333 010 4471  ·  SMS')]));
    var th = h('div', 'aw-mgth'); th.appendChild(h('small', 'day', 'Today')); (j ? MSG.club : MSG.luca).forEach(function (m, i) { var b = h('div', 'aw-bub2 ' + m[0]); b.style.setProperty('--k', i); if (m[3]) b.appendChild(h('small', 'from', m[3])); b.appendChild(h('span', '', m[1])); b.appendChild(h('small', 'tm', m[2])); th.appendChild(b); });
    var tp = null; if (!j) { tp = h('div', 'aw-bub2 in typing', [h('i', ''), h('i', ''), h('i', '')]); th.appendChild(tp); } mn.appendChild(th);
    var ty = h('span', 'typed', ''); mn.appendChild(h('div', 'aw-mgin', [icon('lt-attach-symbolic'), h('div', 'f', [ty, h('i', 'caret', ''), h('small', 'ph', 'Text Message')]), h('span', 'aw-send', [icon('mail-send-symbolic')])]));
    awBubs(w, ['call-start', 'view-more', 'view-app-grid', 'window-close']);
    var tk = null; return { play: function () { clearInterval(tk); ty.textContent = ''; if (j) return; tk = setTimeout(function () { tk = awTyper(ty, 'Got it, I will bring the thermos too', 60); }, 1200); } };
  };
  var awWelcome = function (mn, ic, title, sub, acts) { var wl = h('div', 'aw-empty wl'); wl.appendChild(awI('../appicons/' + ic, 'aw-eic')); wl.appendChild(h('h2', '', title)); wl.appendChild(h('p', '', sub)); var ac = h('div', 'aw-acx'); acts.forEach(function (x, i) { var r = h('div', 'aw-act', [icon(x[0] + '-symbolic'), h('div', '', [h('b', '', x[1]), h('small', '', x[2])]), icon('go-next-symbolic')]); r.style.setProperty('--k', i); ac.appendChild(r); }); wl.appendChild(ac); mn.appendChild(wl); return wl; };
  var awProg = function (p) { var b = h('i', 'aw-prog'), f = h('i', 'fl'); f.style.width = p * 100 + '%'; b.appendChild(f); return b; };
  AW.camera = function (w, j) {
    var mn = awMain(w, 0, 'aw-cam'); var vf = h('div', 'aw-vf'); var vmed = null; if (j) { vmed = h('video', 'aw-vfm'); vmed.muted = true; vmed.loop = true; vmed.playsInline = true; vmed.preload = 'none'; vmed.poster = base + '../cam/call-poster.webp'; vmed.src = base + '../cam/call.webm'; vf.appendChild(vmed); } else { var vph = h('img', 'aw-vfm'); vph.alt = ''; vph.decoding = 'async'; vph.loading = 'lazy'; vph.src = base + '../cam/photo.webp'; vf.appendChild(vph); } [0, 1, 2, 3].forEach(function (k) { vf.appendChild(h('i', 'gd g' + k)); }); mn.appendChild(vf);
    if (j) { vf.appendChild(h('div', 'aw-rec', [h('i', 'dot', ''), h('b', '', '00:00:14')])); }
    else vf.appendChild(h('i', 'aw-focus'));
    var bar = h('div', 'aw-cambar'); var lst = h('img', 'aw-camlast'); lst.alt = ''; lst.loading = 'lazy'; lst.src = base + '../cam/photo-thumb.webp'; bar.appendChild(lst); bar.appendChild(mkSeg('aw-seg', ['Photo', 'Video'], j ? 1 : 0)); bar.appendChild(h('span', 'aw-shut' + (j ? ' rec' : ''), [h('i', '')])); bar.appendChild(h('span', 'aw-camopt', [icon('preferences-system-time-symbolic'), h('small', '', j ? '1080p' : '3 s')])); bar.appendChild(icon('camera-photo-symbolic')); mn.appendChild(bar);
    awBubs(w, ['view-more', 'view-app-grid', 'window-close']);
    if (vmed && window.IntersectionObserver) new IntersectionObserver(function (es) { if (es[0].isIntersecting) { var pr = vmed.play(); if (pr && pr.catch) pr.catch(function () {}); } else vmed.pause(); }, { threshold: 0.1 }).observe(vf);
    var tk = null; return { play: function () { clearInterval(tk); if (!j) { vf.classList.remove('flash'); setTimeout(function () { vf.classList.add('flash'); }, 2200); return; } var s = 14, t = vf.querySelector('.aw-rec b'); tk = setInterval(function () { s++; t.textContent = '00:00:' + String(s % 60).padStart(2, '0'); }, 1000); } };
  };
  AW.backups = function (w, j) {
    var mn = awMain(w, 0, 'aw-bk');
    if (j === 0) { awWelcome(mn, 'backups', 'Backups', 'Keep automatic copies of your files, then go back in time to recover anything you lose or change by mistake.', [['drive-harddisk', 'Back Up to a Disk', 'An external drive that you connect from time to time'], ['folder', 'Back Up to a Folder', 'A folder on another internal disk or partition'], ['network-workgroup', 'Back Up to a Network Share', 'A shared folder on your network, once connected'], ['aw-cloud', 'Back Up to an Online Account', 'The files of an account in Settings, Online Accounts']]); awBubs(w, ['view-app-grid', 'window-close']); return {}; }
    var hd = h('div', 'aw-bkhd'); hd.appendChild(awI('../appicons/backups', 'aw-bkic')); var st = h('small', '', 'Copying Pictures  ·  1.2 GB of 3.4 GB'); var pr = awProg(0.36); hd.appendChild(h('div', '', [h('b', '', 'Backing up to Travel Disk'), st, pr])); hd.appendChild(awBtn('Stop')); mn.appendChild(hd);
    mn.appendChild(h('div', 'aw-cap aw-bkcap', 'Snapshots'));
    var card = h('div', 'aw-ckcard aw-bkl'); [['Today, 09:12', '4,812 files  ·  12.4 GB', 'Travel Disk'], ['Yesterday, 21:40', '4,790 files  ·  12.3 GB', 'Travel Disk'], ['13 November, 20:05', '4,766 files  ·  12.1 GB', 'Sinty Cloud'], ['9 November, 19:58', '4,701 files  ·  11.9 GB', 'Travel Disk'], ['2 November, 18:30', '4,655 files  ·  11.6 GB', 'Sinty Cloud']].forEach(function (s, i) { var r = h('div', 'aw-pdep', [icon('document-open-recent-symbolic'), h('div', '', [h('b', '', s[0]), h('small', '', s[1] + '  ·  ' + s[2])]), awBtn('Browse')]); r.style.setProperty('--k', i); card.appendChild(r); }); mn.appendChild(card);
    awBubs(w, ['list-add', 'view-app-grid', 'window-close']);
    var tk = null; return { play: function () { clearInterval(tk); var g = 1.2; tk = setInterval(function () { g = g >= 3.4 ? 1.2 : g + 0.05; pr.firstChild.style.width = (g / 3.4 * 100) + '%'; st.textContent = 'Copying Pictures  ·  ' + g.toFixed(1) + ' GB of 3.4 GB'; }, 250); } };
  };
  AW.drivewriter = function (w, j) {
    var mn = awMain(w, 0, 'aw-dw');
    if (j === 0) { awWelcome(mn, 'drivewriter', 'Drive Writer', 'Write a disk image to a USB drive or memory card, ready to start a computer from it.', [['media-optical', 'Choose Image', 'An .iso, .img or compressed image, or drop it here'], ['media-eject', 'Restore a Drive', 'Erase a drive that holds an image and make it usable for files again']]); awBubs(w, ['view-app-grid', 'window-close']); return {}; }
    var row = h('div', 'aw-dwrow'); row.appendChild(h('div', 'aw-dwc', [awI('../appicons/drivewriter', 'aw-bkic'), h('b', '', 'sinty-os-27-x86_64.img'), h('small', '', 'Disk image  ·  4.1 GB')])); row.appendChild(icon('go-next-symbolic')); row.appendChild(h('div', 'aw-dwc', [awI('drive-harddisk-symbolic', 'aw-bkic sym'), h('b', '', 'USB Drive'), h('small', '', '32 GB  ·  /dev/sdb')])); mn.appendChild(row);
    var st = h('b', '', 'Writing  ·  38%'), sp = h('small', '', '1.6 GB of 4.1 GB  ·  92 MB/s  ·  about 30 seconds left'), pr = awProg(0.38); mn.appendChild(h('div', 'aw-dwst', [st, pr, sp]));
    mn.appendChild(h('div', 'aw-dwsteps', [h('span', 'done', [icon('object-select-symbolic'), 'Unmount']), h('span', 'on', [h('i', 'sp', ''), 'Write']), h('span', '', [h('i', 'n', '3'), 'Verify'])]));
    mn.appendChild(h('div', 'aw-murow c', [awBtn('Cancel')]));
    awBubs(w, ['view-app-grid', 'window-close']);
    var tk = null; return { play: function () { clearInterval(tk); var p = 38; tk = setInterval(function () { p = p >= 100 ? 38 : p + 1; pr.firstChild.style.width = p + '%'; st.textContent = 'Writing  ·  ' + p + '%'; sp.textContent = (4.1 * p / 100).toFixed(1) + ' GB of 4.1 GB  ·  92 MB/s  ·  about ' + Math.max(1, Math.round((100 - p) * 0.48)) + ' seconds left'; }, 180); } };
  };
  AW.scanner = function (w, j) {
    var sd = h('div', 'aw-side aw-scsd'); sd.style.width = '250px'; sd.appendChild(h('div', 'aw-cap', 'Scanner'));
    [['Device', 'Office Scanner'], ['Source', 'Flatbed'], ['Mode', 'Color'], ['Resolution', '300 dpi'], ['Paper', 'A4']].forEach(function (o) { sd.appendChild(h('div', 'aw-scopt', [h('small', '', o[0]), awDn(o[1])])); });
    sd.appendChild(h('div', 'aw-cap', 'Pages')); sd.appendChild(h('div', 'aw-scth', [h('i', 'p1', ''), h('i', 'p2' + (j ? '' : ' wait'), '')])); w.appendChild(sd);
    var mn = awMain(w, 250, 'aw-rdm'); var pg = h('div', 'aw-page2 scan'); pg.appendChild(h('small', 'kick', 'HARBOUR SOCIETY')); pg.appendChild(h('h1', '', 'Receipt')); [['Lighthouse tour, 2 adults', '12.00'], ['Ferry return, 2 adults', '7.60'], ['Guide booklet', '4.50'], ['Total', '24.10']].forEach(function (r, i) { pg.appendChild(h('div', 'aw-scln' + (i === 3 ? ' t' : ''), [h('span', '', r[0]), h('b', '', r[1])])); }); pg.appendChild(h('p', '', 'Thank you for supporting the restoration of the north pier lighthouse. Keep this receipt for the free return visit in April.'));
    var beam = h('i', 'aw-beam'); if (!j) pg.appendChild(beam); mn.appendChild(pg);
    mn.appendChild(h('div', 'aw-sigbar', j ? [icon('object-select-symbolic'), h('span', '', '2 pages ready'), awBtn('Scan Again'), awBtn('Save as PDF', null, 'acc')] : [h('i', 'sp', ''), h('span', 'scst', 'Scanning page 2  ·  300 dpi'), awBtn('Cancel')]));
    awBubs(w, ['media-playback-start', 'object-rotate-right', 'zoom-fit-best', 'view-app-grid', 'window-close']);
    return { play: function () { if (j) return; beam.classList.remove('on'); void beam.offsetWidth; beam.classList.add('on'); } };
  };
  var CP_HIST = ['#e66100', '#3584e4', '#2ec27e', '#f6d32d', '#9141ac', '#c64600', '#1c71d8', '#26a269', '#e01b24', '#613583', '#865e3c', '#77767b'];
  AW.colorpicker = function (w, j) {
    var mn = awMain(w, 0, 'aw-cp');
    if (j === 0) {
      var sw = h('div', 'aw-cpsw'); sw.style.background = '#e66100'; sw.appendChild(h('b', '', '#E66100')); sw.appendChild(h('small', '', 'Orange 4')); mn.appendChild(sw);
      var fm = h('div', 'aw-ckcard aw-cpfm'); [['Hex', '#E66100'], ['RGB', 'rgb(230, 97, 0)'], ['HSL', 'hsl(25, 100%, 45%)'], ['OKLCH', 'oklch(64.6% 0.188 46.2)'], ['CSS Name', 'darkorange (closest)']].forEach(function (f, i) { var r = h('div', 'aw-pwf', [h('div', '', [h('small', '', f[0]), h('span', 'mono', f[1])]), icon('edit-copy-symbolic')]); r.style.setProperty('--k', i); fm.appendChild(r); }); mn.appendChild(fm);
      var hi = h('div', 'aw-cphi'); CP_HIST.forEach(function (c, i) { var s = h('i', i === 0 ? 'on' : ''); s.style.background = c; s.style.setProperty('--k', i); hi.appendChild(s); }); mn.appendChild(h('div', 'aw-cap aw-cpcap', 'History')); mn.appendChild(hi);
      awBubs(w, ['color-select', 'view-app-grid', 'window-close']);
      return {};
    }
    var img = h('img', 'aw-cpimg'); img.alt = ''; img.loading = 'lazy'; img.decoding = 'async'; img.src = base + '../wall/gate.webp'; mn.appendChild(img); var pal = h('div', 'aw-cppal'); [['#B6C5D5', 'Sky'], ['#2A2322', 'Ironwork'], ['#464241', 'Shadow'], ['#61534C', 'Brick'], ['#C7D4E2', 'Cloud'], ['#969AA0', 'Stone']].forEach(function (c, i) { var e = h('div', 'aw-cpc'); e.style.setProperty('--k', i); var s = h('i', ''); s.style.background = c[0]; e.appendChild(s); e.appendChild(h('b', '', c[0])); e.appendChild(h('small', '', c[1])); pal.appendChild(e); }); mn.appendChild(pal);
    mn.appendChild(h('div', 'aw-murow c', [awBtn('Copy as CSS', 'edit-copy'), awBtn('Export Palette', 'document-save-as', 'acc')]));
    awBubs(w, ['color-select', 'view-app-grid', 'window-close']);
    return {};
  };
  var awQR = function (seed) { var n = 25, s = '', r = seed; var fin = function (x, y) { return '<path d="M' + x + ' ' + y + 'h7v7h-7zM' + (x + 1) + ' ' + (y + 1) + 'v5h5v-5z" fill-rule="evenodd"/><rect x="' + (x + 2) + '" y="' + (y + 2) + '" width="3" height="3"/>'; }; for (var y = 0; y < n; y++) for (var x = 0; x < n; x++) { if ((x < 8 && y < 8) || (x > 16 && y < 8) || (x < 8 && y > 16)) continue; r = (r * 1103515245 + 12345) % 2147483648; if ((r >> 16) % 2) s += 'M' + x + ' ' + y + 'h1v1h-1z'; } var d = h('div', 'aw-qr'); d.innerHTML = '<svg viewBox="-2 -2 29 29" shape-rendering="crispEdges"><rect x="-2" y="-2" width="29" height="29" fill="#fff"/><g fill="#111">' + fin(0, 0) + fin(18, 0) + fin(0, 18) + '<path d="' + s + '"/></g></svg>'; return d; };
  AW.qrcodes = function (w, j) {
    var mn = awMain(w, 0, 'aw-qrm');
    if (j === 0) {
      var lf = h('div', 'aw-qrl'); lf.appendChild(h('h1', 'aw-h1', 'Create a Code')); lf.appendChild(mkSeg('aw-seg', ['Text', 'Link', 'Wi-Fi', 'Contact'], 1)); var ty = h('span', 'typed', 'https://harbour.example/lighthouse'); lf.appendChild(h('div', 'aw-qrin', [h('small', '', 'Address'), h('div', 'f', [ty, h('i', 'caret', '')])])); lf.appendChild(h('div', 'aw-qrin', [h('small', '', 'Error Correction'), awDn('Medium')])); lf.appendChild(h('div', 'aw-qrin', [h('small', '', 'Format'), awDn('QR Code')])); mn.appendChild(lf);
      var rt = h('div', 'aw-qrr'); var q = awQR(7); rt.appendChild(q); rt.appendChild(h('div', 'aw-murow c', [awBtn('Copy', 'edit-copy'), awBtn('Save', 'document-save-as', 'acc')])); mn.appendChild(rt);
      awBubs(w, ['camera-photo', 'image-x-generic', 'view-app-grid', 'window-close']);
      var tk = null; return { play: function () { clearInterval(tk); var full = 'https://harbour.example/lighthouse', k = 19; ty.textContent = full.slice(0, k); tk = setInterval(function () { k++; ty.textContent = full.slice(0, k); var nq = awQR(k); q.innerHTML = nq.innerHTML; if (k >= full.length) clearInterval(tk); }, 90); } };
    }
    var sc = h('div', 'aw-qrscan'); sc.appendChild(awArt('harbour', 'qrbg')); var tag = h('div', 'aw-qrtag'); tag.appendChild(awQR(42)); sc.appendChild(tag); sc.appendChild(h('i', 'aw-qrbox')); mn.appendChild(sc);
    var res = h('div', 'aw-qrres'); res.appendChild(h('small', 'aw-cap', 'Found 1 code')); res.appendChild(h('div', 'aw-pwhd', [h('i', 'aw-tile', [icon('network-wireless-symbolic')]), h('div', '', [h('b', '', 'Harbour Cafe Wi-Fi'), h('small', '', 'Wi-Fi network  ·  WPA2')])]));
    var card = h('div', 'aw-pwcard'); [['Network', 'Harbour Cafe'], ['Password', 'espresso-by-the-sea']].forEach(function (f) { card.appendChild(h('div', 'aw-pwf', [h('div', '', [h('small', '', f[0]), h('span', '', f[1])]), icon('edit-copy-symbolic')])); }); res.appendChild(card); res.appendChild(h('div', 'aw-murow', [awBtn('Connect', 'network-wireless', 'acc'), awBtn('Copy All', 'edit-copy')])); mn.appendChild(res);
    awBubs(w, ['camera-photo', 'image-x-generic', 'view-app-grid', 'window-close']);
    return {};
  };
  var LOGS = [['06:41:02', 'kernel', 'Linux version 7.1.3-sinty (builder@sinty) #1 SMP PREEMPT', ''], ['06:41:02', 'kernel', 'Command line: root=PARTLABEL=root ro quiet splash', ''], ['06:41:03', 'kernel', 'ACPI: 12 ACPI AML tables successfully acquired and loaded', ''], ['06:41:03', 'kernel', 'thermal LNXTHERM:00: registered as thermal_zone0', ''], ['06:41:04', 'kernel', 'nvme nvme0: 8/0/0 default/read/poll queues', ''], ['06:41:04', 'kernel', 'EXT4-fs (nvme0n1p3): mounted filesystem with ordered data mode', ''], ['06:41:05', 'kernel', 'i915 0000:00:02.0: [drm] GuC firmware load skipped', 'w'], ['06:41:05', 'kernel', 'iwlwifi 0000:00:14.3: loaded firmware version 89.202a2f7b.0', ''], ['06:41:06', 'kernel', 'Bluetooth: hci0: Firmware timestamp 2026.12 buildtype 1', ''], ['06:41:07', 'kernel', 'usb 3-2: device descriptor read/64, error -71', 'e'], ['06:41:07', 'kernel', 'usb 3-2: new full-speed USB device number 4 using xhci_hcd', ''], ['06:41:09', 'kernel', 'wlan0: associated with Harbour Home', ''], ['06:41:12', 'kernel', 'audit: type=1400 apparmor="STATUS" profile_load', ''], ['06:52:30', 'kernel', 'thermal thermal_zone0: critical temperature reached, fan to full', 'w']];
  AW.logs = function (w, j) {
    awSideW(w, 230, ['System', { i: 'mt-key', t: 'Kernel', on: j === 0 }, { i: 'system-shutdown', t: 'Startup and Updates', on: j === 1 }, 'Log Files', { i: 'text-x-generic', t: 'boot-splash.log' }, { i: 'text-x-generic', t: 'labwc.log' }, { i: 'text-x-generic', t: 'session-common.log' }, { i: 'text-x-generic', t: 'sinty-recoverd.log' }]);
    var mn = awMain(w, 230, 'aw-lg'); awTitle(mn, j ? 'Startup and Updates' : 'Kernel', j ? null : '1,284 messages since 06:41');
    if (j === 0) { var tb = h('div', 'aw-lgt'); LOGS.forEach(function (l, i) { var r = h('div', 'aw-lgr ' + l[3]); r.style.setProperty('--k', i); r.appendChild(h('small', 't', l[0])); r.appendChild(h('i', 'lv', l[3] === 'e' ? 'Error' : l[3] === 'w' ? 'Warning' : 'Info')); r.appendChild(h('span', '', l[2])); tb.appendChild(r); }); mn.appendChild(tb); }
    else { var lk = h('div', 'aw-empty lock'); lk.appendChild(h('div', 'aw-lkic', [icon('kf-lock-symbolic')])); lk.appendChild(h('h2', '', 'Confirm It Is You')); lk.appendChild(h('p', '', 'Crash dumps and the startup log can hold private data. Enter your password to see them.')); lk.appendChild(h('div', 'aw-lkin', [h('span', 'dots', '••••••'), h('i', 'caret', '')])); lk.appendChild(awBtn('Unlock', null, 'acc')); mn.appendChild(lk); }
    awBubs(w, ['search:Search Logs', 'db-filter', 'folder-download', 'view-app-grid', 'window-close']);
    return {};
  };
  var PROCS = [['labwc', 778, '4.7%', '267.0 MB', '3%', 'greeter'], ['Edit', 4120, '3.1%', '412.6 MB', '', 'ada'], ['Browser', 3981, '2.8%', '1.2 GB', '1%', 'ada'], ['singularity-monitor', 3227, '1.9%', '225.6 MB', '', 'ada'], ['Music', 4511, '0.9%', '98.4 MB', '', 'ada'], ['pipewire', 1102, '0.6%', '18.2 MB', '', 'ada'], ['NetworkManager', 640, '0.2%', '21.0 MB', '', 'root'], ['sinit', 1, '0.1%', '9.4 MB', '', 'root'], ['singularity-sha', 1415, '0.0%', '24.4 MB', '', 'ada'], ['sinty-powerd', 412, '0.0%', '8.9 MB', '', 'root'], ['dbus-daemon', 508, '0.0%', '9.9 MB', '', 'messagebus'], ['kworker/2:0H', 35, '0.0%', '0 KB', '', 'root'], ['rcu_preempt', 15, '0.0%', '0 KB', '', 'root']];
  var awSpark = function (pts, col, h0) { var d = h('div', 'aw-spark'); var W = 200, H = h0 || 48, p = pts.map(function (v, i) { return (i * W / (pts.length - 1)).toFixed(1) + ' ' + (H - v * H).toFixed(1); }); d.innerHTML = '<svg viewBox="0 0 ' + W + ' ' + H + '" preserveAspectRatio="none"><path class="ar" d="M0 ' + H + 'L' + p.join('L') + 'L' + W + ' ' + H + 'Z" fill="' + col + '" fill-opacity=".35"/><path class="ln" d="M' + p.join('L') + '" fill="none" stroke="' + col + '" stroke-width="1.6" vector-effect="non-scaling-stroke"/></svg>'; return d; };
  var awSeries = function (n, s, base, amp) { var a = []; for (var i = 0; i < n; i++) a.push(Math.max(0.02, Math.min(0.98, base + amp * (Math.sin(i * 0.5 + s) * 0.6 + Math.sin(i * 1.7 + s * 3) * 0.4)))); return a; };
  var MN_UP = String.fromCharCode(8593) + ' ', MN_DN = String.fromCharCode(8595) + ' ';
  var MN_PROCS = [
    ['Browser', 'browser', 9, '-', '8.4%', '2.6 GB', '2.9%', '1.2 MB/s', 'ada', [['Browser', 3981, '3.9%', '1.1 GB', '2.9%', '1.2 MB/s'], ['Browser Web Content', 4022, '2.6%', '612.4 MB', '', ''], ['Browser Web Content', 4057, '1.1%', '388.0 MB', '', ''], ['Browser GPU', 3994, '0.8%', '301.7 MB', '', '']]],
    ['Edit', 'edit', 3, '-', '3.1%', '412.6 MB', '', '', 'ada'],
    ['Photos', 'photos', 2, '-', '1.4%', '320.2 MB', '0.6%', '', 'ada'],
    ['singularity-monitor', 'monitor', 0, 3227, '1.3%', '85.6 MB', '', '', 'ada'],
    ['Music', 'music', 0, 4511, '0.9%', '98.4 MB', '', '24 KB/s', 'ada'],
    ['labwc', '', 0, 778, '0.5%', '137.0 MB', '1.8%', '', 'greeter'],
    ['pipewire', '', 0, 1102, '0.4%', '18.2 MB', '', '', 'ada'],
    ['Messages', 'messages', 0, 6774, '0.2%', '65.5 MB', '', '4 KB/s', 'ada'],
    ['NetworkManager', '', 0, 812, '0.1%', '14.3 MB', '', '2 KB/s', 'root'],
    ['sinty-powerd', '', 0, 709, '0.1%', '9.8 MB', '', '', 'root'],
    ['kworker/u8:2-i915', '', 0, 176, '0.1%', '0 KB', '', '', 'root'],
    ['sinty-logind', '', 0, 769, '0.0%', '11.3 MB', '', '', 'root'],
    ['dbus-daemon', '', 0, 640, '0.0%', '4.1 MB', '', '', 'ada'],
    ['sinit', '', 0, 1, '0.0%', '11.6 MB', '', '', 'root'],
    ['irq/9-acpi', '', 0, 172, '0.0%', '0 KB', '', '', 'root']
  ];
  var mnWave = function (n, s, base, amp) { var a = []; for (var i = 0; i < n; i++) { var x = i + s; a.push(Math.max(0.01, Math.min(0.97, base + amp * (Math.sin(x * 0.13) * 0.55 + Math.sin(x * 0.31 + 1.3) * 0.3 + Math.sin(x * 0.07 + 2.1) * 0.15)))); } return a; };
  var mnArea = function (sets) {
    var W = 400, H = 60, s = '<svg viewBox="0 0 ' + W + ' ' + H + '" preserveAspectRatio="none">';
    sets.forEach(function (st) { var p = st[0].map(function (v, i) { return (i * W / (st[0].length - 1)).toFixed(1) + ' ' + (H - v * H).toFixed(1); }); s += '<path d="M0 ' + H + 'L' + p.join('L') + 'L' + W + ' ' + H + 'Z" fill="' + st[1] + '" fill-opacity="' + (st[2] || 0.9) + '"/>'; });
    return s + '</svg>';
  };
  AW.monitor = function (w, j) {
    var sd = h('div', 'aw-side aw-mnsd'); sd.style.width = '460px'; var col = h('div', 'aw-mncol'); sd.appendChild(col); w.appendChild(sd);
    var charts = [], bars = [];
    var card = function (ic, title, val, sub, sets, k) {
      var c = h('div', 'aw-mnc'); c.style.setProperty('--k', k);
      c.appendChild(h('div', 'hd', [icon(ic + '-symbolic'), h('small', '', title), h('b', '', val)]));
      c.appendChild(h('small', 'sub', sub));
      var ch = h('div', 'aw-mnch'); ch.innerHTML = mnArea(sets.map(function (s) { return [mnWave(60, s[0], s[1], s[2]), s[3], s[4]]; })); c.appendChild(ch);
      charts.push([ch, sets]); col.appendChild(c); return c;
    };
    var cpu = card('computer', 'CPU', '14%', '13th Gen Intel(R) Core(TM) i7-1370P', [[0, 0.16, 0.06, '#3584e4']], 0);
    var cb = h('div', 'aw-mnbars'); for (var b = 0; b < 16; b++) { var bi = h('i', ''), bf = h('b', ''); bi.appendChild(bf); cb.appendChild(bi); bars.push(bf); } cpu.appendChild(cb);
    card('video-display', 'GPU', '3%', 'Intel Iris Xe Graphics  (GPU memory 412.0 MB)', [[9, 0.05, 0.04, '#f39c12']], 1);
    card('drive-multidisk', 'Memory', '41%', '6.4 GB / 15.6 GB  (cached 5.1 GB)', [[17, 0.41, 0.015, '#9b59b6']], 2);
    card('drive-harddisk', 'Disk I/O', MN_UP + '2.9 MB/s', MN_DN + '9.1 MB/s read', [[23, 0.22, 0.14, '#2ecc71', 0.75], [31, 0.1, 0.07, '#e74c3c', 0.75]], 3);
    card('network-wired', 'Network', MN_DN + '2.3 MB/s', MN_UP + '96 KB/s sent', [[41, 0.3, 0.16, '#f39c12', 0.75], [47, 0.06, 0.04, '#1abc9c', 0.75]], 4);
    card('drive-harddisk', 'Disk Priority', '1.4 ms', 'reads 0.6 ms   background limit 40%   misses 0   background 3', [[53, 0.12, 0.05, '#2980b9']], 5);
    card('drive-multidisk', 'Memory Tiering', '12%', 'compressed   cold 1.9 GB / 16.0 GB', [[61, 0.12, 0.03, '#16a085']], 6);
    if (j === 1) col.classList.add('down');
    var mn = awMain(w, 460, 'aw-mnm');
    var tb = h('div', 'aw-mnt2'); tb.appendChild(h('div', 'aw-mnh', [h('span', 'p', 'Process'), h('span', 'r', 'PID'), h('span', 'r', 'CPU %'), h('span', 'r', 'Memory'), h('span', 'r', 'GPU'), h('span', 'r', 'Network'), h('span', 'u', 'User')]));
    var row = function (p, k, child, open) {
      var r = h('div', 'aw-mnr' + (child ? ' ch' : '')); r.style.setProperty('--k', k);
      var nm = h('span', 'p'); var ex = p[2] ? icon((open ? 'go-down' : 'go-next') + '-symbolic') : h('span', 'nx', ''); ex.classList.add('ex'); nm.appendChild(ex);
      nm.appendChild(p[1] && !child ? awI('../appicons/' + p[1], 'aw-mnic') : icon('emblem-system-symbolic')); nm.appendChild(h('b', '', p[0])); if (p[2]) nm.appendChild(h('em', '', String(p[2]))); r.appendChild(nm);
      [p[3], p[4], p[5], p[6], p[7]].forEach(function (v, i) { r.appendChild(h('span', 'r' + (i === 0 ? ' dim' : ''), String(v))); });
      r.appendChild(h('span', 'u dim', p[8] || '')); tb.appendChild(r); return r;
    };
    var k = 0;
    MN_PROCS.forEach(function (p) {
      var open = j === 1 && p[9];
      row(p, k++, false, open);
      if (open) p[9].forEach(function (c, ci) { var r = row([c[0], '', 0, c[1], c[2], c[3], c[4], c[5], 'ada'], k++, true); if (ci === 1) r.classList.add('on'); });
    });
    mn.appendChild(tb);
    if (j === 1) {
      var menu = h('div', 'aw-mnmenu'); var it = function (ic, t) { menu.appendChild(h('div', 'it', [icon(ic + '-symbolic'), h('span', '', t)])); }, sep = function () { menu.appendChild(h('i', 'sep', '')); };
      it('process-stop', 'End Process…'); it('edit-delete', 'Force Kill…'); sep(); it('media-playback-pause', 'Suspend'); it('media-playback-start', 'Resume'); it('media-playback-pause', 'Pause App'); sep(); it('document-properties', 'Properties'); it('emblem-system', 'Memory Maps'); it('folder-open', 'Open Files'); sep(); it('edit-copy', 'Copy Name'); it('edit-copy', 'Copy PID');
      mn.appendChild(menu);
    }
    awBubs(w, ['search:Filter processes…', 'view-app-grid', 'window-close']);
    var tk = null, t = 0;
    var tick = function () { t++; charts.forEach(function (c) { c[0].innerHTML = mnArea(c[1].map(function (s) { return [mnWave(60, s[0] + t, s[1], s[2]), s[3], s[4]]; })); }); bars.forEach(function (bf, i) { var v = 0.06 + 0.3 * Math.abs(Math.sin(i * 1.7 + t * 0.6)) * (i % 3 === 0 ? 1 : 0.5); bf.style.height = (v * 100).toFixed(0) + '%'; }); };
    tick();
    return { play: function () { clearInterval(tk); tk = setInterval(tick, 1000); } };
  };
  AW.help = function (w, j) {
    awSideW(w, 240, ['Guides', { i: 'computer', t: 'Singularity Desktop', on: j === 0 }, { i: 'emblem-system', t: 'Sinty OS' }, { i: 'view-app-grid', t: 'Apps' }, 'Recent', { i: 'document-open-recent', t: 'Screenshots', on: j === 1 }]);
    var mn = awMain(w, 240, 'aw-hp');
    if (j === 0) { mn.appendChild(h('h1', 'aw-hph', 'Singularity Desktop')); mn.appendChild(h('p', 'aw-hpl', 'Everything you need to find your way around the desktop.')); var card = h('div', 'aw-ckcard aw-hpc'); [['Getting Started', 'The top bar, the dock and the launcher'], ['Windows', 'Snap, arrange and close windows'], ['Workspaces and Gestures', 'Spread your work over several desktops'], ['Screenshots', 'Capture the screen, a window or a region'], ['Wi-Fi and Networks', 'Connect, and fix a connection that does not work'], ['Installing Apps', 'Find and install new apps with Store'], ['Keyboard Shortcuts', 'The complete list'], ['Settings', 'Change how the desktop looks and works']].forEach(function (g, i) { var r = h('div', 'aw-act', [h('div', '', [h('b', '', g[0]), h('small', '', g[1])]), icon('go-next-symbolic')]); r.style.setProperty('--k', i); card.appendChild(r); }); mn.appendChild(card); }
    else { var ar = h('div', 'aw-hpa'); ar.appendChild(h('small', 'crumb', 'Singularity Desktop  /  Screenshots')); ar.appendChild(h('h1', 'aw-hph', 'Screenshots')); ar.appendChild(h('p', '', 'Capture the whole screen, one window or just the part you need. Every capture is copied to the clipboard and saved in Pictures, Screenshots.'));
      var kc = h('div', 'aw-ckcard aw-hpk'); [['Print', 'Choose what to capture'], ['Shift + Print', 'The whole screen'], ['Alt + Print', 'The window you are using'], ['Ctrl + Shift + R', 'Record the screen']].forEach(function (k, i) { var r = h('div', 'aw-hpkr'); r.style.setProperty('--k', i); r.appendChild(h('span', 'keys', k[0].split(' + ').map(function (x) { return h('kbd', '', x); }))); r.appendChild(h('span', '', k[1])); kc.appendChild(r); }); ar.appendChild(kc);
      ar.appendChild(h('h3', '', 'Mark up a capture')); ar.appendChild(h('p', '', 'Click the preview that appears in the corner to crop it, highlight a detail or draw an arrow before you share it.')); mn.appendChild(ar); }
    awBubs(w, ['go-previous', 'go-next', 'search:Search Help', 'view-app-grid', 'window-close']);
    return {};
  };
  var AW_SIZE = { calculator: [[420, 709.5], [420.5, 770]], authenticator: [[560, 760], [560, 760]], clock: [[520, 700], [520, 700]] };
  SintyUI.appWin = function (host, id, j, flex) {
    if (!AW[id]) return null;
    var sz = flex ? [host.clientWidth || 600, host.clientHeight || 600] : (AW_SIZE[id] || [])[j] || [1160, id === 'calendar' ? 787 : id === 'tasks' ? 712 : 712.5];
    var st = h('div', 'aw-stage'); st.style.width = sz[0] + 'px'; st.style.height = sz[1] + 'px';
    var w = h('div', 'sui sui-win sui-app wr-win sl-win aw-win aw-' + id + ' aw-j' + j); st.appendChild(w); host.appendChild(st); themed(w);
    var ivs = [], track = function (fn) { var si = window.setInterval; window.setInterval = function () { var k = si.apply(window, arguments); ivs.push(k); return k; }; try { return fn(); } finally { window.setInterval = si; } };
    var api = track(function () { return AW[id](w, j) || {}; });
    var halt = function () { ivs.forEach(clearInterval); ivs = []; };
    var segs = function () { w.querySelectorAll('.sui-sseg').forEach(function (g) { var ss = g.querySelectorAll('span'), on = 0; ss.forEach(function (x, i) { if (x.classList.contains('on')) on = i; }); segInd(g, on); }); };
    var fit = function () { if (flex) { if (host.clientWidth) { st.style.width = host.clientWidth + 'px'; st.style.height = host.clientHeight + 'px'; } zfit(st, 1); segs(); return; } var k = host.clientWidth / sz[0]; if (k > 0) zfit(st, k); segs(); };
    fit(); requestAnimationFrame(segs); if (document.fonts) document.fonts.ready.then(segs); FITS.push(fit); if (window.ResizeObserver) new ResizeObserver(fit).observe(host);
    var trio = host.closest('.rc-trio');
    if (!trio) { w.classList.add('aw-go'); if (api.play) track(api.play); }
    else { var was = false, sync = function () { var on = trio.classList.contains('on'); w.classList.toggle('aw-go', on); if (on && !was && api.play) track(api.play); if (!on && was) halt(); was = on; }; sync(); new MutationObserver(sync).observe(trio, { attributes: true, attributeFilter: ['class'] }); }
    return api;
  };
  var AG_K = { earthquake: ['M 5.8, 12 km from you', 'Strong shaking is possible.', 'Drop, cover and hold on. Stay away from windows.'], tsunami: ['Tsunami warning for your coast', 'A tsunami is possible after a strong earthquake at sea.', 'Move to high ground now. Do not wait for the first wave.'], flood: ['Flood warning in your area', 'Rivers are rising quickly.', 'Leave basements and low ground. Do not drive through water.'], fire: ['Wildfire near you', 'A fire is spreading with the wind.', 'Be ready to leave. Close windows and follow the authorities.'], storm: ['Severe thunderstorm warning', 'Heavy rain, hail and lightning are expected.', 'Stay indoors and away from trees.'], wind: ['Violent wind warning', 'Gusts strong enough to bring down trees and power lines.', 'Stay inside and away from windows.'], snow: ['Blizzard warning', 'Heavy snow and ice will make roads impassable.', 'Do not travel. Keep warm and keep your phone charged.'], heat: ['Extreme heat warning', 'Dangerous temperatures are expected in the afternoon.', 'Stay in the shade, drink water and check on older neighbours.'], cold: ['Extreme cold warning', 'Temperatures will fall far below freezing tonight.', 'Stay indoors and protect water pipes.'], volcano: ['Volcanic eruption warning', 'Ash fall is expected downwind of the volcano.', 'Stay indoors, close windows and wear a mask outside.'], landslide: ['Landslide warning', 'The ground on steep slopes is unstable after the rain.', 'Leave houses below steep slopes and stay off mountain roads.'], health: ['Public health alert', 'Tap water in your area may be unsafe to drink.', 'Boil water before drinking it until further notice.'], security: ['Public safety alert', 'The police ask everyone in the area to stay inside.', 'Lock doors, stay away from windows and wait for the all clear.'], national: ['National alert', 'A message from your national authority.', 'Follow the instructions of the authorities.'], other: ['Emergency alert', 'An authority issued an alert for your area.', 'Follow the instructions of the authorities.'] };
  var AG_WX = ['storm', 'wind', 'snow', 'heat', 'cold', 'flood'];
  var agCard = function () {
    var c = h('div', 'ag-card'), pg = h('div', 'ag-page ag-alert'), sp = h('div', 'ag-page ag-sos');
    var lt = function () { c.classList.toggle('lt', document.documentElement.dataset.shots === 'light'); }; lt(); document.addEventListener('rc-theme', lt);
    var ic = el('img', 'ag-ic'); ic.alt = ''; pg.appendChild(ic);
    var hd = h('h3', ''), mt = h('div', 'ag-meta', 'Test  ·  Sinty Aegis  ·  06:24'), ins = h('div', 'ag-ins'), ds = h('p', 'ag-desc');
    awAdd(pg, [hd, mt, ins, ds]);
    var row = h('div', 'ag-row'), sos = h('span', 'ag-pill red', 'Emergency Call'), wx = h('span', 'ag-pill', 'Open Weather'), dis = h('span', 'ag-pill dis', 'Dismiss in 4:56'), keep = h('span', 'ag-pill blue', 'Continue Working');
    awAdd(row, [sos, wx, dis, keep]); pg.appendChild(row);
    var ph = icon('call-start-symbolic'); ph.classList.add('ag-ph'); sp.appendChild(ph);
    sp.appendChild(h('h3', '', 'Emergency Call')); sp.appendChild(h('p', 'ag-desc', 'This computer has no phone line. Call one of these numbers from a phone.'));
    var nums = h('div', 'ag-nums'); ['112', '113', '115', '118'].forEach(function (n, i) { var b = h('b', '', n); b.style.setProperty('--k', i); nums.appendChild(b); }); sp.appendChild(nums);
    sp.appendChild(h('p', 'ag-line', 'Your position: 41.9000, 12.5000')); sp.appendChild(h('p', 'ag-line', 'Anna Rossi  ·  +39 333 010 2030'));
    sp.appendChild(h('div', 'ag-med', [h('span', '', 'Name: Luca Bianchi'), h('span', '', 'Blood Type: A+'), h('span', '', 'Allergies: Penicillin')]));
    var back = h('span', 'ag-pill back', 'Back'); sp.appendChild(back);
    c.appendChild(pg); c.appendChild(sp);
    var left = 296, tk = null;
    var api = { el: c, sos: sos, keep: keep, back: back, dis: dis,
      kind: function (k) { var s = AG_K[k] || AG_K.national; ic.src = base + '../aegis/icons/aegis-' + k + '.svg'; hd.textContent = s[0]; ins.textContent = s[2]; ds.textContent = s[1] + ' This is a test of Sinty Aegis.'; wx.style.display = AG_WX.indexOf(k) >= 0 ? '' : 'none'; c.classList.remove('swap'); void c.offsetWidth; c.classList.add('swap'); },
      page: function (p) { c.classList.toggle('on-sos', p === 'sos'); },
      count: function (on) { clearInterval(tk); left = 296; dis.textContent = 'Dismiss in 4:56'; if (on) tk = setInterval(function () { left--; dis.textContent = 'Dismiss in ' + Math.floor(left / 60) + ':' + String(left % 60).padStart(2, '0'); }, 1000); }
    };
    api.kind('earthquake');
    return api;
  };
  SintyUI.aegisCard = function (host, page) {
    var wrap = h('div', 'ag-cstage'), cd = agCard(); wrap.appendChild(cd.el); host.appendChild(wrap); themed(wrap);
    var fit = function () { var k = host.clientWidth / 700; if (k > 0) zfit(wrap, k); }; fit(); FITS.push(fit); if (window.ResizeObserver) new ResizeObserver(fit).observe(host);
    if (page === 'sos') cd.page('sos');
    onSeen(host, function () { cd.el.classList.remove('in'); void cd.el.offsetWidth; cd.el.classList.add('in'); cd.count(true); }, 0.4);
    return cd;
  };
  SintyUI.aegisScene = function (host) {
    var tm = [], lv = 'danger', seen = false;
    var api = SintyUI.desk(host, { width: 1280, height: 800, gutter: 0, cursor: true, menu: ['Notes', 'File', 'Edit', 'Insert', 'View', 'Sync', 'Help', 'Window'], status: ['network-wired-symbolic', 'audio-volume-high-symbolic', 'gap', 'notifications-disabled-symbolic'], dock: ['workspaces', 'files', 'store', 'calendar', 'edit', 'leafs', 'calculator', 'notes'] });
    var desk = api.desk, bar = desk.querySelector('.sui-topbar'), dock = desk.querySelector('.sui-dock'); desk.classList.add('ag-desk');
    dock.querySelectorAll('img').forEach(function (im) { if (/\/notes\.svg$/.test(im.src)) im.classList.add('run'); });
    var w = h('div', 'sui sui-win sui-app wr-win sl-win aw-win aw-notes aw-j3 ag-win'); desk.insertBefore(w, dock); themed(w);
    AW.notes(w, 3); w.classList.add('aw-go');
    var al = h('span', 'ag-al'), alI = h('i', 'sui-ic'), alT = h('span', ''); al.appendChild(alI); al.appendChild(alT); bar.insertBefore(al, bar.querySelector('.sui-stat'));
    var dim = h('div', 'ag-dim'); desk.appendChild(dim);
    var cd = agCard(); cd.el.classList.add('ag-float'); desk.appendChild(cd.el);
    var setAl = function (k, t) { alI.style.setProperty('--i', 'url("' + base + '../aegis/icons/aegis-' + k + '-symbolic.svg")'); if (alT.textContent !== t) { al.classList.remove('pop'); void al.offsetWidth; al.classList.add('pop'); } alT.textContent = t; };
    var typed = w.typeLine, typeTo = function (txt, from, ms) { for (var i = from; i <= txt.length; i++) (function (k) { tm.push(setTimeout(function () { typed.textContent = txt.slice(0, k); }, (k - from) * ms)); })(i); };
    var state = function (s) {
      bar.classList.toggle('ag-red', s !== 'quiet');
      setAl(s === 'quiet' ? 'storm' : 'earthquake', s === 'quiet' ? 'Orange Thunderstorm Warning for Italy - Lazio' : 'M 5.8, 12 km from you');
      desk.classList.toggle('ag-open', s === 'danger'); cd.page('alert'); cd.count(s === 'danger');
    };
    var clear = function () { tm.forEach(clearTimeout); tm = []; };
    var at = function (t, f) { tm.push(setTimeout(f, t)); };
    var flow = function () {
      clear(); var cur = api.cursor(); if (cur) cur.style.opacity = 0;
      state('quiet'); typed.textContent = '• Book the tram to B'; typed.classList.add('caret');
      typeTo('• Book the tram to Belem', 20, 110);
      SintyUI.liftNode(desk, al, 300);
      at(1650, function () { SintyUI.liftNode(desk, null); });
      at(1700, function () { state('danger'); typed.classList.remove('caret'); });
      at(3400, function () { api.point(cd.sos); SintyUI.liftNode(desk, cd.sos, 0); });
      at(4300, function () { SintyUI.liftNode(desk, null); api.press(cd.sos); cd.page('sos'); });
      at(6600, function () { api.point(cd.back); });
      at(7400, function () { api.press(cd.back); cd.page('alert'); });
      at(8600, function () { api.point(cd.keep); SintyUI.liftNode(desk, cd.keep, 0); });
      at(9400, function () { SintyUI.liftNode(desk, null); api.press(cd.keep); desk.classList.remove('ag-open'); cd.count(false); });
      at(10000, function () { if (cur) cur.style.opacity = 0; typed.classList.add('caret'); typeTo('• Book the tram to Belem at 10', 23, 120); });
      at(13600, function () { if (seen && lv === 'danger') flow(); });
    };
    var still = function (s) { clear(); SintyUI.liftNode(desk, s === 'quiet' || s === 'bar' ? al : null, 500); typed.textContent = s === 'bar' ? '• Book the tram to Belem at 10' : ''; typed.classList.remove('caret'); var cur = api.cursor(); if (cur) cur.style.opacity = 0; state(s); };
    api.level = function (s) { lv = s; if (s === 'danger' && seen && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) flow(); else still(s); };
    new IntersectionObserver(function (es) { var was = seen; seen = es[0].isIntersecting; if (seen && !was) api.level(lv); if (!seen) clear(); }, { threshold: 0.35 }).observe(host);
    still('danger');
    return api;
  };
  var ccRow = function (ic, title, sub, end) {
    var r = h('div', 'sui-row'); if (ic) r.appendChild(typeof ic === 'string' ? icon(ic) : ic);
    var tx = h('div', 'sui-rtext'); tx.appendChild(h('b', '', title)); if (sub) tx.appendChild(h('small', '', sub)); r.appendChild(tx);
    (end || []).forEach(function (e) { if (e) r.appendChild(e); }); return r;
  };
  var ccGrp = function (title, desc, rows, cls) {
    var g = h('div', 'sui-group' + (cls ? ' ' + cls : '')), gh = h('div', 'sui-ghead'); gh.appendChild(h('strong', '', title)); if (desc) gh.appendChild(h('span', '', desc)); g.appendChild(gh);
    rows.forEach(function (r) { g.appendChild(r); }); return g;
  };
  var ccNav = function (v) { var s = h('span', 'sui-val nav'); if (v) s.appendChild(document.createTextNode(v)); s.appendChild(icon('go-next-symbolic')); return s; };
  var ccSw = function (on) { return h('span', 'sui-switch' + (on ? ' on' : '')); };
  var ccSl = function (ic, v) {
    var r = h('div', 'sui-row cc-sl'); r.appendChild(icon(ic)); var tr = h('span', 'cc-tr'); tr.appendChild(h('i', 'cc-fi')); tr.appendChild(h('i', 'cc-kn')); r.appendChild(tr); var n = h('span', 'cc-sv', String(v)); r.appendChild(n);
    r.set = function (x) { r.style.setProperty('--v', x); n.textContent = String(Math.round(x)); }; r.set(v); return r;
  };
  var ccPage = function (title) { var p = h('div', 'cc-pg'), hd = h('div', 'sui-head'); hd.appendChild(icon('go-previous-symbolic')); hd.appendChild(h('h4', '', title)); p.appendChild(hd); var sw = h('div', 'cc-scw'), sc = h('div', 'cc-sc'); sw.appendChild(sc); p.appendChild(sw); p.sc = sc; return p; };
  var CC_DAY = [[48, 'Sun'], [28, 'Mon'], [64, 'Tue'], [56, 'Wed'], [54, 'Thu'], [47, 'Fri'], [43, 'Sat']];
  var CC_WEEK = [[48, 'Sun'], [30, 'Mon'], [66, 'Tue'], [58, 'Wed'], [55, 'Thu'], [48, 'Fri'], [43, 'Sat']];
  var CC_USE = [[['write', 'Write', '1 h 23 min', 100], ['browser', 'Browser', '1 h 13 min', 88], ['files', 'Files', '25 min', 30], ['music', 'Music', '21 min', 25], [null, 'Other Apps', '9 min', 11]], [['write', 'Write', '9 h 33 min', 100], ['browser', 'Browser', '8 h 58 min', 94], ['music', 'Music', '1 h 56 min', 20], ['files', 'Files', '1 h 40 min', 17], [null, 'Other Apps', '5 h 44 min', 60]]];
  SintyUI.careScene = function (host) {
    var api = SintyUI.desk(host, { width: 800, height: 720, gutter: 0, fit: false, cursor: true, status: ['phone-charging-symbolic', 'network-wired-symbolic', 'audio-volume-high-symbolic', 'audio-headphones-hearing-risk-symbolic', 'gap', 'notifications-disabled-symbolic'] });
    var desk = api.desk, st = api.el; desk.classList.add('cc-desk');
    st.style.position = 'absolute'; st.style.left = st.style.top = '0'; st.style.transformOrigin = '0 0';
    var fit = function () { var k = host.clientWidth / 800; if (k > 0) zfit(st, k); }; fit(); FITS.push(fit); if (window.ResizeObserver) new ResizeObserver(fit).observe(host);
    var tb = desk.querySelectorAll('.sui-stat > .sui-ic'), tbPh = tb[0], tbHp = tb[3]; tbPh.classList.add('cc-tb'); tbHp.classList.add('cc-tb');
    var osd = h('div', 'cc-osd'); osd.appendChild(icon('audio-headphones-hearing-risk-symbolic')); var ot = h('div', 'cc-ot'); ot.appendChild(h('span', '', 'High volume can damage your hearing')); var ob = h('i', 'cc-ob'); ob.appendChild(h('i', '')); ot.appendChild(ob); osd.appendChild(ot); desk.appendChild(osd);
    var pop = h('div', 'sui-panel cc-pop'), pgs = h('div', 'cc-pgs'); pop.appendChild(pgs); desk.appendChild(pop);
    var sound = ccPage('Sound'), vol = ccSl('audio-volume-high-symbolic', 75), risk = ccRow('audio-headphones-hearing-risk-symbolic', 'High Volume', 'Listening this loud on headphones for a long time can damage your hearing.'), eqRow = ccRow('singularity-equalizer-symbolic', 'Equalizer', 'Off', [ccNav()]);
    risk.classList.add('cc-risk');
    sound.sc.appendChild(ccGrp('Output', null, [vol, risk, eqRow, ccRow('audio-card-symbolic', 'Headphones', null, [icon('object-select-symbolic')])]));
    sound.sc.appendChild(ccGrp('Input', null, [ccSl('audio-input-microphone-symbolic', 65), ccRow('audio-input-microphone-symbolic', 'Microphone', null, [icon('object-select-symbolic')])]));
    var empty = h('div', 'cc-empty', 'No applications playing audio'); sound.sc.appendChild(ccGrp('Applications', null, [empty]));
    sound.sc.appendChild(ccGrp('Media', null, [ccRow(null, 'One Player at a Time', 'Pause other media when something starts playing', [ccSw(true)])]));
    var prof = ccPage('Profiles');
    prof.sc.appendChild(ccGrp('Now', null, [ccRow(h('i', 'cc-radio'), 'No Profile', 'Your settings are as you left them')]));
    prof.sc.appendChild(ccGrp('Profiles', 'A profile changes only what you pick. Everything set to Don’t Change stays as you left it, and is put back when the profile ends.', [['focus-work', 'Work', 'Changes 1 setting'], ['weather-clear-night', 'Evening', 'Changes 3 settings'], ['input-gaming', 'Game', 'Changes 2 settings, While a game is running'], ['x-office-presentation', 'Presentation', 'Changes 2 settings, While presenting or sharing the screen'], ['focus-sleep', 'Sleep', 'Changes 3 settings'], ['list-add', 'Add Profile...', 'Starts with everything set to Don’t Change']].map(function (r) { return ccRow(r[0] + '-symbolic', r[1], r[2], [ccNav()]); })));
    var work = ccPage('Work'), rule = ccSw(false);
    work.sc.appendChild(ccGrp('Status', null, [ccRow(null, 'Turn On Now', 'Stays on until you turn it off or pick another profile', [ccSw(false)]), ccRow(null, 'Tell Me When It Changes', 'A notification says which profile turned on and why', [ccSw(true)]), ccRow(null, 'Keyboard Shortcut', '<Super><Alt>1')]));
    work.sc.appendChild(ccGrp('Who Can Disturb', null, [ccRow('preferences-system-notifications-symbolic', 'People, Apps and Calls', 'Silenced, with exceptions you choose', [ccNav()])]));
    work.sc.appendChild(ccGrp('Turn On Automatically', 'When more than one profile could turn on, the one with the most specific rule wins.', [ccRow('preferences-system-time-symbolic', 'From 09:00 to 18:00, on weekdays', null, [rule, ccNav()]), ccRow('list-add-symbolic', 'Add Rule...', 'Time, Wi-Fi, screens, devices, games, Sinty Key or battery', [ccNav()])]));
    work.sc.appendChild(ccGrp('Apps and Windows', null, [ccRow('view-app-grid-symbolic', 'Open Apps', 'Don’t Change', [ccNav()]), ccRow('window-close-symbolic', 'Close Apps', 'Don’t Change', [ccNav()])]));
    var wb = ccPage('Wellbeing'), seg = h('div', 'cc-seg'), segI = h('i', 'cc-segi'), sDay = h('span', 'on', 'Day'), sWeek = h('span', '', 'Week'); seg.appendChild(segI); seg.appendChild(sDay); seg.appendChild(sWeek); wb.sc.appendChild(seg);
    var tot = h('div', 'cc-tot'), totT = h('strong', ''), totS = h('span', ''), chart = h('div', 'cc-chart'); tot.appendChild(totT); tot.appendChild(totS);
    var bars = CC_DAY.map(function () { var c = h('div', 'cc-col'), b = h('i', ''), l = h('span', ''); c.appendChild(b); c.appendChild(l); chart.appendChild(c); return c; });
    var todayG = ccGrp('Today', null, [tot, chart], 'cc-today'); wb.sc.appendChild(todayG);
    var useG = ccGrp('Most Used', null, []); wb.sc.appendChild(useG);
    var useRows = CC_USE[0].map(function () { var r = h('div', 'sui-row cc-use'), im = el('img', ''); im.alt = ''; var dots = h('i', 'cc-dots'); r.appendChild(im); r.appendChild(dots); var tx = h('div', 'cc-ut'), t1 = h('b', ''), t2 = h('span', ''), bar = h('i', 'cc-ub'); bar.appendChild(h('i', '')); var top = h('div', 'cc-uh'); top.appendChild(t1); top.appendChild(t2); tx.appendChild(top); tx.appendChild(bar); r.appendChild(tx); useG.appendChild(r); return { r: r, im: im, t1: t1, t2: t2 }; });
    var remind = ccSw(false), step = h('span', 'cc-step'); step.appendChild(h('b', '', '60')); step.appendChild(icon('list-remove-symbolic')); step.appendChild(icon('list-add-symbolic'));
    wb.sc.appendChild(ccGrp('Breaks', null, [ccRow(null, 'Remind Me to Take Breaks', 'A five-minute pause starts a new period of use', [remind]), ccRow(null, 'Remind After', 'Minutes of continuous use', [step])]));
    wb.sc.appendChild(ccGrp('Recording', null, [ccRow(null, 'Record Screen Time', 'Only on this computer, never sent anywhere', [ccSw(true)]), ccRow('user-trash-symbolic', 'Clear History', 'Delete the recorded screen time of this account')]));
    var eq = ccPage('Equalizer'), preset = h('span', 'sui-val cc-pre'), preT = document.createTextNode('Flat'); preset.appendChild(preT); preset.appendChild(icon('pan-down-symbolic'));
    eq.sc.appendChild(ccGrp('Output', 'Each output device keeps its own settings.', [ccRow(null, 'Headphones', 'Use the equalizer on this output', [ccSw(true)])]));
    eq.sc.appendChild(ccGrp('Tone', null, [ccRow(null, 'Preset', null, [preset])]));
    var bands = h('div', 'cc-bands'), bandEls = ['31', '62', '125', '250', '500', '1k', '2k', '4k', '8k', '16k'].map(function (f) { var b = h('div', 'cc-band'), v = h('span', 'cc-bv', '0'), tr = h('span', 'cc-vt'); tr.appendChild(h('i', 'cc-vf')); tr.appendChild(h('i', 'cc-vk')); b.appendChild(v); b.appendChild(tr); b.appendChild(h('span', 'cc-bf', f)); bands.appendChild(b); return { b: b, v: v }; });
    eq.sc.appendChild(ccGrp('Bands', 'Drag a slider up to boost a range, down to soften it.', [bands]));
    [sound, prof, work, wb, eq].forEach(function (p) { pgs.appendChild(p); });
    var tm = [], cur = null, order = [sound, prof, work, wb, eq];
    var at = function (t, f) { tm.push(setTimeout(f, t)); };
    var show = function (p) { if (cur === p) return; var back = cur && order.indexOf(p) < order.indexOf(cur); if (cur) cur.classList.remove('on'); p.classList.toggle('back', !!back); p.classList.add('on'); cur = p; };
    var segTo = function (i) { var t = i ? sWeek : sDay; sDay.classList.toggle('on', !i); sWeek.classList.toggle('on', !!i); segI.style.left = t.offsetLeft + 'px'; segI.style.width = t.offsetWidth + 'px'; };
    var wbFill = function (i, grow) {
      var d = i ? CC_WEEK : CC_DAY; todayG.querySelector('strong').textContent = i ? 'Last 7 Days' : 'Today';
      totT.textContent = i ? '27 h 51 min' : '3 h 31 min'; totS.textContent = i ? 'Daily average 3 h 59 min' : '28 min below the daily average';
      bars.forEach(function (c, j) { c.querySelector('span').textContent = d[j][1]; c.style.setProperty('--hb', d[j][0]); c.style.setProperty('--k', j); c.classList.toggle('now', !i && j === 6); });
      CC_USE[i].forEach(function (u, j) { var r = useRows[j]; r.r.classList.toggle('oth', !u[0]); if (u[0]) r.im.src = base + '../appicons/' + u[0] + '.svg'; r.t1.textContent = u[1]; r.t2.textContent = u[2]; r.r.style.setProperty('--u', u[3]); r.r.style.setProperty('--k', j); });
      if (grow) { wb.classList.remove('grow'); void wb.offsetWidth; wb.classList.add('grow'); }
    };
    var eqSet = function (vals) { bandEls.forEach(function (b, j) { var v = vals[j]; b.b.style.setProperty('--db', v); b.b.style.setProperty('--k', j); b.v.textContent = v > 0 ? '+' + v : String(v); }); };
    var hideCur = function () { var c = api.cursor(); if (c) c.style.opacity = 0; };
    var frame = function (k) {
      tm.forEach(clearTimeout); tm = []; hideCur();
      SintyUI.liftNode(desk, null);
      var lf = { 3: [[risk], 700], 6: [[rowOf(rule)], 1700], 8: [[seg], 1500], 9: [[rowOf(remind)], 2000], 10: [[eqRow], 1400], 12: [[rowOf(preset), bands], 1400] }[k];
      if (lf) SintyUI.liftNode(desk, lf[0], lf[1]);
      desk.classList.toggle('cc-z', k === 1);
      tbPh.classList.toggle('on', k >= 1 && k <= 9); tbHp.classList.toggle('on', k === 3);
      desk.classList.toggle('cc-open', k >= 2);
      osd.classList.toggle('on', k === 3);
      risk.classList.toggle('on', k === 3); eqRow.classList.remove('hot');
      wb.sc.style.transform = '';
      if (k <= 3) { show(sound); vol.set(75); if (k === 3) at(80, function () { vol.set(85); }); }
      if (k === 4) show(prof);
      if (k === 5 || k === 6) { show(work); rule.classList.remove('on'); if (k === 6) { at(500, function () { api.point(rule); }); at(1300, function () { api.press(rule); rule.classList.add('on'); }); } }
      if (k >= 7 && k <= 9) {
        show(wb); remind.classList.remove('on');
        if (k === 7) { wbFill(0, true); requestAnimationFrame(function () { segTo(0); }); }
        if (k === 8) { wbFill(0, false); requestAnimationFrame(function () { segTo(0); }); at(350, function () { api.point(sWeek); }); at(1000, function () { api.press(sWeek); segTo(1); wbFill(1, true); }); }
        if (k === 9) { wbFill(0, false); requestAnimationFrame(function () { segTo(0); }); wb.sc.style.transform = 'translateY(' + (-(useG.offsetTop + 30)) + 'px)'; at(900, function () { api.point(remind); }); at(1600, function () { api.press(remind); remind.classList.add('on'); }); }
      }
      if (k === 10) { show(sound); vol.set(75); at(400, function () { api.point(eqRow); }); at(1000, function () { eqRow.classList.add('hot'); api.press(eqRow); }); }
      if (k >= 11) { show(eq); preT.textContent = 'Flat'; eqSet([0, 0, 0, 0, 0, 0, 0, 0, 0, 0]); if (k === 12) { at(300, function () { api.point(preset); }); at(900, function () { api.press(preset); preT.textContent = 'Bass Boost'; eqSet([6, 5, 4, 2, 0, 0, 0, 0, 0, 0]); }); } }
    };
    wbFill(0, false); eqSet([0, 0, 0, 0, 0, 0, 0, 0, 0, 0]);
    api.frame = frame;
    return api;
  };
  SintyUI.film = function (host) {
    var NS = 'http://www.w3.org/2000/svg', W = 1200, H = 510, D = 22, seq = ++awSeq;
    var mk = function (tag, at, par) { var e = document.createElementNS(NS, tag); Object.keys(at || {}).forEach(function (k) { e.setAttribute(k, at[k]); }); if (par) par.appendChild(e); return e; };
    var svg = mk('svg', { viewBox: '0 0 ' + W + ' ' + H, preserveAspectRatio: 'xMidYMid slice', class: 'fm-svg' }), defs = mk('defs', {}, svg);
    var gid = function (n) { return 'fm' + seq + n; };
    var sky = mk('linearGradient', { id: gid('s'), x1: 0, y1: 0, x2: 0, y2: 1 }, defs), sk = [mk('stop', { offset: 0 }, sky), mk('stop', { offset: 0.55 }, sky), mk('stop', { offset: 1 }, sky)];
    var sea = mk('linearGradient', { id: gid('w'), x1: 0, y1: 0, x2: 0, y2: 1 }, defs); mk('stop', { offset: 0, 'stop-color': '#3a3f63' }, sea); mk('stop', { offset: 1, 'stop-color': '#0d1226' }, sea);
    var glow = mk('radialGradient', { id: gid('g') }, defs); mk('stop', { offset: 0, 'stop-color': '#ffd9a0', 'stop-opacity': 0.9 }, glow); mk('stop', { offset: 0.35, 'stop-color': '#ffb070', 'stop-opacity': 0.35 }, glow); mk('stop', { offset: 1, 'stop-color': '#ff9050', 'stop-opacity': 0 }, glow);
    var beam = mk('linearGradient', { id: gid('b'), x1: 1, y1: 0, x2: 0, y2: 0 }, defs); mk('stop', { offset: 0, 'stop-color': '#fff6d8', 'stop-opacity': 0.75 }, beam); mk('stop', { offset: 1, 'stop-color': '#fff6d8', 'stop-opacity': 0 }, beam);
    mk('rect', { width: W, height: H, fill: 'url(#' + gid('s') + ')' }, svg);
    var rnd = (function (s) { return function () { s = (s * 16807) % 2147483647; return s / 2147483647; }; })(7);
    var stars = [], i; for (i = 0; i < 46; i++) stars.push([mk('circle', { cx: (rnd() * W).toFixed(1), cy: (rnd() * 230).toFixed(1), r: (0.6 + rnd() * 1.3).toFixed(2), fill: '#fff' }, svg), rnd() * 6.28, 0.6 + rnd() * 1.6]);
    var sunG = mk('circle', { r: 150, fill: 'url(#' + gid('g') + ')' }, svg), sun = mk('circle', { r: 30, fill: '#ffe2b0' }, svg);
    var ridge = function (y0, amp, seed, f) { var d = 'M0 ' + H; for (var x = 0; x <= W * 2; x += 20) { var y = y0 - amp * (0.55 * Math.sin(x * f + seed) + 0.3 * Math.sin(x * f * 2.3 + seed * 2) + 0.15 * Math.sin(x * f * 5.1 + seed * 3)); d += 'L' + x + ' ' + y.toFixed(1); } return d + 'L' + (W * 2) + ' ' + H + 'Z'; };
    var m1 = mk('path', { d: ridge(330, 70, 1.3, Math.PI * 2 / W * 3), fill: '#4a4a72', opacity: 0.85 }, svg), m2 = mk('path', { d: ridge(362, 48, 4.1, Math.PI * 2 / W * 4), fill: '#33355a' }, svg);
    var clouds = [[80, 90, 0.9, 7], [520, 60, 1.1, 5], [900, 120, 0.8, 9], [1250, 70, 1, 6]].map(function (c) { var g = mk('g', { opacity: 0.55 }, svg); [[0, 0, 70, 16], [38, -12, 46, 18], [-34, -6, 40, 13], [74, 2, 36, 11]].forEach(function (e) { mk('ellipse', { cx: e[0] * c[2], cy: e[1] * c[2], rx: e[2] * c[2], ry: e[3] * c[2], fill: '#f3c7b0' }, g); }); return { g: g, x: c[0], y: c[1], v: c[3] }; });
    mk('rect', { y: 380, width: W, height: H - 380, fill: 'url(#' + gid('w') + ')' }, svg);
    var refl = mk('g', { opacity: 0.7 }, svg), rl = []; for (i = 0; i < 7; i++) rl.push(mk('rect', { height: 2.2, rx: 1.1, fill: '#ffd1a0' }, refl));
    var waves = [0, 1, 2, 3].map(function (k) { return mk('path', { fill: 'none', stroke: k % 2 ? '#5b6190' : '#4b5182', 'stroke-width': 1.6, 'stroke-linecap': 'round', opacity: 0.8 - k * 0.12 }, svg); });
    var boat = mk('g', {}, svg); mk('path', { d: 'M-34 0 L34 0 L24 12 L-24 12 Z', fill: '#1a1d33' }, boat); mk('path', { d: 'M-2 -2 L-2 -62 L30 -6 Z', fill: '#f4e6d4' }, boat); mk('path', { d: 'M-6 -4 L-6 -48 L-28 -6 Z', fill: '#e8b98f' }, boat); mk('rect', { x: -3.5, y: -64, width: 3, height: 64, fill: '#1a1d33' }, boat);
    mk('path', { d: 'M1200 510 L1200 300 L1150 296 L1118 318 L1080 330 L1040 362 L1000 384 L960 410 L930 450 L900 510 Z', fill: '#141829' }, svg);
    var bm = mk('path', { fill: 'url(#' + gid('b') + ')' }, svg);
    var lh = mk('g', { transform: 'translate(1120 300)' }, svg); mk('path', { d: 'M-14 0 L-9 -96 L9 -96 L14 0 Z', fill: '#efe8dc' }, lh); mk('path', { d: 'M-12.5 -30 L12.5 -30 L11.6 -46 L-11.6 -46 Z M-10.6 -66 L10.6 -66 L9.8 -80 L-9.8 -80 Z', fill: '#c4433a' }, lh); mk('rect', { x: -12, y: -110, width: 24, height: 14, rx: 2, fill: '#2a2c40' }, lh); var lamp = mk('rect', { x: -8, y: -108, width: 16, height: 10, rx: 2, fill: '#ffe9b0' }, lh); mk('path', { d: 'M-14 -110 L0 -124 L14 -110 Z', fill: '#c4433a' }, lh);
    var birds = [0, 1, 2].map(function () { return mk('path', { fill: 'none', stroke: '#1d2038', 'stroke-width': 2.2, 'stroke-linecap': 'round', 'stroke-linejoin': 'round' }, svg); });
    host.appendChild(svg);
    var mix = function (a, b, k) { var p = function (c) { return [parseInt(c.substr(1, 2), 16), parseInt(c.substr(3, 2), 16), parseInt(c.substr(5, 2), 16)]; }, x = p(a), y = p(b); return 'rgb(' + x.map(function (v, j) { return Math.round(v + (y[j] - v) * k); }).join(',') + ')'; };
    var draw = function (t) {
      var c = 0.5 - 0.5 * Math.cos(t / D * Math.PI * 2), sx = 330, sy = 318 - 26 * c;
      sk[0].setAttribute('stop-color', mix('#151a3a', '#2b2f5c', c)); sk[1].setAttribute('stop-color', mix('#7a4d74', '#a5607a', c)); sk[2].setAttribute('stop-color', mix('#f09a5c', '#ffc07a', c));
      stars.forEach(function (s) { s[0].setAttribute('opacity', ((0.55 - 0.35 * c) * (0.6 + 0.4 * Math.sin(t * s[2] + s[1]))).toFixed(2)); });
      sun.setAttribute('cx', sx); sun.setAttribute('cy', sy.toFixed(1)); sunG.setAttribute('cx', sx); sunG.setAttribute('cy', sy.toFixed(1)); sunG.setAttribute('r', (140 + 20 * c).toFixed(1));
      m1.setAttribute('transform', 'translate(' + (-((t / D) * W) % W).toFixed(1) + ' 0)'); m2.setAttribute('transform', 'translate(' + (-((t / D) * W * 2) % W).toFixed(1) + ' 0)');
      clouds.forEach(function (o) { var x = ((o.x + t * o.v) % 1500) - 150; o.g.setAttribute('transform', 'translate(' + x.toFixed(1) + ' ' + o.y + ')'); });
      rl.forEach(function (r, j) { var w = 70 - j * 8 + 10 * Math.sin(t * 2.2 + j); r.setAttribute('x', (sx - w / 2 + 6 * Math.sin(t * 1.7 + j * 2)).toFixed(1)); r.setAttribute('y', 390 + j * 13); r.setAttribute('width', w.toFixed(1)); });
      waves.forEach(function (p, k) { var y0 = 400 + k * 26, d = ''; for (var x = -150; x < W + 150; x += 150) { var o = (t * (24 + k * 10) + k * 60) % 150; d += 'M' + (x + o).toFixed(1) + ' ' + y0 + 'q 20 -6 40 0'; } p.setAttribute('d', d); });
      var bx = -80 + (t / D) * (W + 160), by = 404 + 3 * Math.sin(t * 2); boat.setAttribute('transform', 'translate(' + bx.toFixed(1) + ' ' + by.toFixed(1) + ') rotate(' + (2.5 * Math.sin(t * 1.6)).toFixed(2) + ')');
      var a = Math.sin(t * 0.9) * 0.55 + Math.PI, L = 900, ax = 1120, ay = 197, a1 = a - 0.09, a2 = a + 0.09;
      bm.setAttribute('d', 'M' + ax + ' ' + ay + 'L' + (ax + L * Math.cos(a1)).toFixed(1) + ' ' + (ay + L * Math.sin(a1)).toFixed(1) + 'L' + (ax + L * Math.cos(a2)).toFixed(1) + ' ' + (ay + L * Math.sin(a2)).toFixed(1) + 'Z'); bm.setAttribute('opacity', (0.5 - 0.25 * c).toFixed(2));
      lamp.setAttribute('opacity', (0.75 + 0.25 * Math.sin(t * 6)).toFixed(2));
      birds.forEach(function (b, j) { var x = ((t * (38 + j * 7) + j * 90) % 1500) - 150, y = 150 + j * 22 + 10 * Math.sin(t * 0.8 + j), f = 6 * Math.sin(t * 9 + j * 2); b.setAttribute('d', 'M' + (x - 9).toFixed(1) + ' ' + (y - f).toFixed(1) + 'Q' + (x - 4).toFixed(1) + ' ' + (y - 2).toFixed(1) + ' ' + x.toFixed(1) + ' ' + y.toFixed(1) + 'Q' + (x + 4).toFixed(1) + ' ' + (y - 2).toFixed(1) + ' ' + (x + 9).toFixed(1) + ' ' + (y - f).toFixed(1)); });
    };
    var fm = document.createElement('i'), raf = 0, last = 0, tick = 0;
    fm.duration = D; fm.currentTime = 0; fm.paused = true;
    var loop = function (now) { if (fm.paused) return; var dt = Math.min(0.1, (now - last) / 1000); last = now; fm.currentTime = (fm.currentTime + dt) % D; draw(fm.currentTime); if (now - tick > 240) { tick = now; fm.dispatchEvent(new Event('timeupdate')); } raf = requestAnimationFrame(loop); };
    fm.play = function () { if (fm.paused) { fm.paused = false; last = performance.now(); raf = requestAnimationFrame(loop); } return Promise.resolve(); };
    fm.pause = function () { fm.paused = true; cancelAnimationFrame(raf); };
    draw(0);
    return fm;
  };
  SintyUI.recovery = function (host) {
    var st = h('div', 'rv-st'), tx = function (cls, t, x, y) { var e = h('div', 'rv-t ' + cls, t); e.style.left = x + 'px'; e.style.top = y + 'px'; st.appendChild(e); return e; };
    tx('rv-h1 c', 'Sinty Recovery', 720, 84); tx('rv-h2 c', 'The data partition needs attention', 720, 150);
    var card = h('div', 'rv-card'), cT = h('div', 'rv-ct'), cTx = h('span', ''), dots = h('span', 'rv-dots', '...'), cL = [h('div', 'rv-cl'), h('div', 'rv-cl')];
    cT.appendChild(cTx); cT.appendChild(dots); card.appendChild(cT); cL.forEach(function (l) { card.appendChild(l); }); st.appendChild(card);
    var hl = h('div', 'rv-hl'); st.appendChild(hl);
    ['Repair the data partition', 'Check again', 'Save a report', 'Start Sinty OS', 'More recovery options'].forEach(function (t, i) { var b = h('div', 'rv-it', t); b.style.top = (386 + i * 64) + 'px'; st.appendChild(b); });
    var toast = tx('rv-toast c', 'Sinty OS will start at the next boot. Press F12 to restart.', 720, 846); tx('rv-slot c', 'slotA@a1b2c3', 720, 874);
    host.appendChild(st);
    var fit = function () { var k = host.clientWidth / 1440; if (k > 0) zfit(st, k); }; fit(); FITS.push(fit); if (window.ResizeObserver) new ResizeObserver(fit).observe(host);
    var tm = [], seen = false;
    var sel = function (i) { hl.style.transform = 'translateY(' + (i * 64) + 'px)'; };
    var set = function (fixed) {
      card.classList.toggle('ok', fixed); dots.style.display = fixed ? 'none' : '';
      cTx.textContent = fixed ? 'The data partition was repaired.' : 'Checking the data partition';
      cL[0].textContent = fixed ? 'Choose Start Sinty OS to boot normally.' : 'The check only reads the disk. Nothing is written.';
      cL[1].textContent = fixed ? 'Save a report to keep a record of the repair.' : 'It can take a while on a large disk.';
      toast.classList.toggle('on', fixed); sel(fixed ? 3 : 0);
    };
    var run = function () {
      tm.forEach(clearTimeout); tm = []; set(false);
      tm.push(setTimeout(function () { hl.classList.add('press'); }, 2600));
      tm.push(setTimeout(function () { hl.classList.remove('press'); card.classList.add('swap'); }, 2800));
      tm.push(setTimeout(function () { set(true); card.classList.remove('swap'); }, 3050));
      tm.push(setTimeout(function () { SintyUI.liftNode(host, card, 0); }, 3350));
      tm.push(setTimeout(function () { SintyUI.liftNode(host, null); }, 6000));
      tm.push(setTimeout(function () { if (seen) run(); }, 7600));
    };
    set(false);
    if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) new IntersectionObserver(function (es) { var was = seen; seen = es[0].isIntersecting; if (seen && !was) run(); if (!seen) tm.forEach(clearTimeout); }, { threshold: 0.4 }).observe(host);
    else set(true);
    return { set: set };
  };
  SintyUI.office = function (host, id) { return OFFICE[id] ? OFFICE[id](host) : null; };
  var DV = { W: 2432, H: 1010, AX: 40, AY: 40, LX: 1470, LY: 354, LK: 0.72 };
  var dvDual = function (host, o) {
    var sc = el('div', 'sui dv-scene'); sc.style.width = DV.W + 'px'; sc.style.height = DV.H + 'px';
    var mon = el('div', 'dv-mon'), lap = el('div', 'dv-lap'), monIn = el('div', 'dv-in'), lapIn = el('div', 'dv-in');
    mon.appendChild(monIn); mon.appendChild(el('i', 'dv-stand')); lap.appendChild(lapIn); lap.appendChild(el('i', 'dv-base'));
    sc.appendChild(mon); sc.appendChild(lap);
    var A = SintyUI.desk(monIn, { width: 1280, height: 800, fit: false, gutter: 0, menu: o.menuA, clock: ['', ''], dock: o.dockA || ['notes', 'files', 'browser', 'calendar', 'machines', 'store'] });
    var B = SintyUI.desk(lapIn, { width: 1280, height: 800, fit: false, gutter: 0, menu: o.menuB, clock: ['', ''], dock: o.dockB || ['notes', 'files', 'browser', 'calendar', 'music', 'store'] });
    var cur = el('img', 'dv-cur'); cur.alt = ''; cur.src = base + '../cursors/sing-default.png'; sc.appendChild(cur);
    host.appendChild(sc);
    sc.style.position = 'absolute'; sc.style.left = sc.style.top = '0'; sc.style.transformOrigin = '0 0';
    var fit = function () { zfit(sc, host.clientWidth / DV.W); };
    if (window.ResizeObserver) new ResizeObserver(fit).observe(host); FITS.push(fit); fit();
    var k = function () { var r = sc.getBoundingClientRect(); return r.width / DV.W || 1; };
    var where = function (node) {
      var r = node.getBoundingClientRect(), s = sc.getBoundingClientRect(), q = k();
      return [(r.left - s.left) / q, (r.top - s.top) / q, r.width / q, r.height / q];
    };
    var textEnd = function (node) {
      var rg = document.createRange(); rg.selectNodeContents(node); var rs = rg.getClientRects(), r = rs.length ? rs[rs.length - 1] : node.getBoundingClientRect(), s = sc.getBoundingClientRect(), q = k();
      return [(r.right - s.left) / q + 2, (r.top - s.top) / q + r.height / q / 2];
    };
    var api = { el: sc, A: A, B: B, deskA: A.desk, deskB: B.desk, where: where, textEnd: textEnd };
    api.toA = function (x, y) { return [DV.AX + x, DV.AY + y]; };
    api.toB = function (x, y) { return [DV.LX + x * DV.LK, DV.LY + y * DV.LK]; };
    api.cursor = function (p, ms, small) {
      cur.style.transition = ms ? 'transform ' + ms + 'ms cubic-bezier(0.45, 0, 0.2, 1), opacity 0.2s ease' : 'opacity 0.2s ease';
      cur.style.opacity = 1;
      cur.style.transform = 'translate(' + (p[0] - 3).toFixed(1) + 'px,' + (p[1] - 1).toFixed(1) + 'px) scale(' + (small ? DV.LK : 1) + ')';
    };
    api.hide = function () { cur.style.opacity = 0; };
    api.press = function () { cur.classList.remove('dn'); void cur.offsetWidth; cur.classList.add('dn'); };
    api.win = function (desk, id, j, cls) {
      var w = h('div', 'sui sui-win sui-app wr-win sl-win aw-win aw-' + id + ' aw-j' + j + ' dv-win' + (cls ? ' ' + cls : ''));
      desk.insertBefore(w, desk.querySelector('.sui-dock')); themed(w);
      var r = AW[id](w, j) || {}; w.classList.add('aw-go'); w.api = r;
      return w;
    };
    return api;
  };
  var dvType = function (tm, node, txt, from, ms) {
    for (var i = from; i <= txt.length; i++) (function (q) { tm.push(setTimeout(function () { node.textContent = txt.slice(0, q); }, (q - from) * ms)); })(i);
    return (txt.length - from) * ms;
  };
  var dvCard = function (desk) {
    var c = h('div', 'dv-card'), pic = h('div', 'dv-pic'), t = h('b', ''), s = h('small', '');
    c.appendChild(pic); c.appendChild(t); c.appendChild(s); desk.appendChild(c);
    var glow = h('i', 'dv-glow'); desk.appendChild(glow);
    return {
      show: function (w, head, sub) {
        pic.innerHTML = ''; var cl = w.cloneNode(true); cl.classList.remove('dv-drag'); cl.style.transform = 'scale(' + (240 / 1120).toFixed(4) + ')'; cl.style.transition = 'none'; pic.appendChild(cl);
        t.textContent = head; s.textContent = sub; c.classList.add('on'); glow.classList.add('on');
      },
      hide: function () { c.classList.remove('on'); glow.classList.remove('on'); }
    };
  };
  SintyUI.devicesScene = function (host) {
    var d = dvDual(host, { menuA: ['Notes', 'File', 'Edit', 'Insert', 'View', 'Help', 'Window'], menuB: ['Notes', 'File', 'Edit', 'Insert', 'View', 'Help', 'Window'] });
    var A = d.deskA, B = d.deskB, tm = [], mode = 'pointer', seen = false;
    var at = function (t, f) { tm.push(setTimeout(function tick() { if (held()) { tm.push(setTimeout(tick, 300)); return; } f(); }, t)); };
    var clear = function () { tm.forEach(clearTimeout); tm = []; };
    var cal = d.win(A, 'calendar', 0, 'dv-a');
    var noteA = d.win(A, 'notes', 3, 'dv-a'), noteB = d.win(B, 'notes', 3, 'dv-b');
    var vmA = d.win(A, 'machines', 1, 'dv-a'), vmB = d.win(B, 'machines', 1, 'dv-b');
    var card = dvCard(A);
    var LINE = '• Book the tram to Belem';
    var show = function (list) { [cal, noteA, noteB, vmA, vmB].forEach(function (w) { w.classList.toggle('dv-off', list.indexOf(w) < 0); w.classList.remove('dv-drag', 'dv-gone', 'dv-come', 'dv-back'); w.style.transform = ''; }); };
    var caret = function (w, on) { w.typeLine.classList.toggle('caret', !!on); };
    var grab = function (w) { var r = d.where(w); return [r[0] + r[2] * 0.42, r[1] + 26]; };
    var drag = function (w, ms, dx) { w.classList.add('dv-drag'); w.style.transition = 'transform ' + ms + 'ms cubic-bezier(0.45, 0, 0.2, 1)'; w.style.transform = 'translateX(' + dx + 'px)'; };
    var arrive = function (w) { w.classList.remove('dv-off'); w.classList.add('dv-come'); void w.offsetWidth; w.classList.remove('dv-come'); };
    var still = function (m) {
      clear(); card.hide(); d.hide();
      d.A.setMenu(m === 'pointer' ? ['Calendar', 'File', 'Edit', 'View', 'Go', 'Help', 'Window'] : m === 'move' ? ['Notes', 'File', 'Edit', 'Insert', 'View', 'Help', 'Window'] : ['Machines', 'File', 'Edit', 'View', 'Machine', 'Help', 'Window']);
      d.B.setMenu(m === 'use' ? ['Machines', 'File', 'Edit', 'View', 'Machine', 'Help', 'Window'] : ['Notes', 'File', 'Edit', 'Insert', 'View', 'Help', 'Window']);
      if (m === 'pointer') { show([cal, noteB]); noteB.typeLine.textContent = ''; caret(noteB, false); }
      if (m === 'move') { show([noteA]); noteA.typeLine.textContent = LINE; noteB.typeLine.textContent = LINE; caret(noteA, true); caret(noteB, false); }
      if (m === 'use') { show([vmA]); }
    };
    var flows = {
      pointer: function () {
        still('pointer');
        d.cursor(d.toA(560, 430), 0);
        at(500, function () { d.cursor(d.toA(980, 300), 900); });
        at(1500, function () { d.cursor(d.toA(1276, 380), 800); });
        at(2300, function () { d.hide(); });
        at(2500, function () { d.cursor(d.toB(6, 380), 0, true); });
        at(2600, function () { var r = d.where(noteB.typeLine); d.cursor([r[0] + 8, r[1] + r[3] / 2], 900, true); });
        at(3600, function () { d.press(); caret(noteB, true); });
        at(3900, function () { var t = dvType(tm, noteB.typeLine, LINE, 0, 95); at(t + 2600, function () { if (seen && mode === 'pointer') flows.pointer(); }); });
      },
      move: function () {
        still('move');
        d.cursor(d.toA(700, 560), 0);
        at(400, function () { d.cursor(grab(noteA), 800); });
        at(1300, function () { d.press(); caret(noteA, false); });
        at(1500, function () { drag(noteA, 1300, 330); d.cursor(d.toA(1250, 66), 1300); });
        at(2500, function () { card.show(noteA, 'Let Go to Move Notes to Laptop', 'It continues there exactly as it is now, and closes here.'); });
        at(4200, function () { card.hide(); d.hide(); noteA.style.transition = 'transform 0.6s cubic-bezier(0.5, 0, 0.8, 0.4)'; noteA.style.transform = 'translateX(1450px)'; });
        at(4500, function () { arrive(noteB); });
        at(5400, function () { d.cursor(d.textEnd(noteB.typeLine), 0, true); caret(noteB, true); });
        at(5800, function () { var t = dvType(tm, noteB.typeLine, LINE + ' at 10', LINE.length, 140); at(t + 2600, function () { if (seen && mode === 'move') flows.move(); }); });
      },
      use: function () {
        still('use');
        d.cursor(d.toA(700, 560), 0);
        at(400, function () { d.cursor(grab(vmA), 800); });
        at(1300, function () { d.press(); });
        at(1500, function () { drag(vmA, 1300, 330); d.cursor(d.toA(1250, 66), 1300); });
        at(2500, function () { card.show(vmA, 'Let Go to Use Machines on Laptop', 'It keeps running here and shows there, where you can use it.'); });
        at(4200, function () { card.hide(); d.hide(); vmA.classList.add('dv-back'); vmA.style.transition = 'transform 0.6s cubic-bezier(0.3, 0, 0.2, 1)'; vmA.style.transform = ''; });
        at(4500, function () { arrive(vmB); });
        at(5600, function () { var r = d.where(vmB); d.cursor([r[0] + r[2] * 0.5, r[1] + r[3] * 0.55], 900, true); });
        at(6600, function () { d.press(); });
        at(9000, function () { if (seen && mode === 'use') flows.use(); });
      }
    };
    var api = { el: d.el, mode: function (m) { mode = m; if (seen && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) flows[m](); else still(m); } };
    new IntersectionObserver(function (es) { var was = seen; seen = es[es.length - 1].isIntersecting; if (seen && !was) api.mode(mode); if (!seen) clear(); }, { threshold: 0.35 }).observe(host);
    still('pointer');
    return api;
  };
  var itRow = function (ic, title, sub, end) {
    var r = h('div', 'sui-row'); if (ic) r.appendChild(icon(ic));
    var tx = h('div', 'sui-rtext'); tx.appendChild(h('b', '', title)); var sm = h('small', '', sub || ''); if (sub) tx.appendChild(sm); r.appendChild(tx); r.sub = sm;
    (end || []).forEach(function (e) { if (e) r.appendChild(e); }); return r;
  };
  var itGrp = function (title, desc, rows) {
    var g = h('div', 'sui-group'); if (title || desc) { var gh = h('div', 'sui-ghead'); if (title) gh.appendChild(h('strong', '', title)); if (desc) gh.appendChild(h('span', '', desc)); g.appendChild(gh); }
    rows.forEach(function (r) { g.appendChild(r); }); return g;
  };
  var itBtn = function (t, cls) { return h('span', 'it-btn' + (cls ? ' ' + cls : ''), t); };
  var itDim = function (t) { return h('span', 'it-dim', t); };
  var itGo = function () { var i = icon('go-next-symbolic'); i.classList.add('it-go'); return i; };
  var itWin = function (desk, who) {
    var w = h('div', 'sui sui-win sui-app wr-win sl-win aw-win dv-win it-win'); desk.insertBefore(w, desk.querySelector('.sui-dock')); themed(w);
    var sd = h('div', 'aw-side'); sd.style.width = '220px'; w.appendChild(sd);
    awNav(sd, ['Organization', { i: 'computer', t: 'Devices', on: true }, { i: 'dialog-warning', t: 'Requests' }, { i: 'document-open-recent', t: 'Activity' }]);
    var navs = sd.querySelectorAll('.aw-nav');
    var mn = h('div', 'it-main'); w.appendChild(mn);
    awBubs(w, ['view-refresh', 'window-close']);
    var toast = h('div', 'of-toast it-toast'); w.appendChild(toast);
    var pages = {}, page = function (id) { var p = h('div', 'it-page'); p.dataset.p = id; mn.appendChild(p); pages[id] = p; return p; };
    var dv = page('devices'), one = page('device'), rq = page('requests'), ac = page('activity');
    var lab = itRow('dialog-warning-symbolic', 'Lab-07', 'Firewall off', [itDim('2 minutes ago'), itGo()]);
    dv.appendChild(itGrp('Need Attention', null, [lab, itRow('dialog-warning-symbolic', 'Reception', 'Not seen for a week', [itDim('8 days ago'), itGo()])]));
    dv.appendChild(itGrp('Other Devices', null, [
      itRow('computer-symbolic', 'Anna’s Laptop', 'Framework Laptop 13 · Sinty OS 27 · stable', [itDim('Just now'), itGo()]),
      itRow('computer-symbolic', 'Studio', 'Sinty OS 27 · stable', [itDim('5 minutes ago'), itGo()]),
      itRow('computer-symbolic', 'Lab-01', 'ThinkCentre M70q · Sinty OS 27 · stable', [itDim('1 minute ago'), itGo()]),
      itRow('computer-symbolic', 'Lab-02', 'ThinkCentre M70q · Sinty OS 27 · stable', [itDim('Just now'), itGo()]),
      itRow('computer-symbolic', 'Front Desk', 'Sinty OS 27 · stable', [itDim('3 minutes ago'), itGo()])
    ]));
    one.appendChild(itGrp('Lab-07', 'ThinkCentre M70q · Sinty OS 27 · stable', [
      itRow('network-transmit-receive-symbolic', 'Last Seen', 'Just now'), itRow('avatar-default-symbolic', 'Last Signed In', 'luca'),
      itRow('folder-symbolic', 'Group', 'Lab'), itRow('drive-harddisk-symbolic', 'Free Space', '212.4 GB')
    ]));
    var fw = itRow('dialog-warning-symbolic', 'Firewall', 'Off');
    one.appendChild(itGrp('Protection', null, [itRow('emblem-ok-symbolic', 'Disk Encryption', 'On'), itRow('emblem-ok-symbolic', 'Keys Sealed to This Hardware', 'Yes'), fw, itRow('software-update-available-symbolic', 'Updates', 'Up to date')]));
    var send = {};
    one.appendChild(itGrp('Actions', 'The device carries these out the next time it checks in.', [['lock', 'Lock Screens', 'system-lock-screen'], ['logout', 'Sign Everyone Out', 'system-log-out'], ['reboot', 'Restart', 'system-reboot'], ['update', 'Install Updates', 'software-update-available'], ['policy', 'Apply Policy', 'emblem-synchronizing']].map(function (a) { var b = itBtn('Send'); send[a[0]] = b; return itRow(a[2] + '-symbolic', a[1], null, [b]); })));
    var erase = itBtn('Erase…', 'red');
    one.appendChild(itGrp('Erase and Remove', 'Erasing needs a second administrator to approve it.', [itRow('edit-delete-symbolic', 'Erase', 'Deletes everything on the device and resets it', [erase]), itRow('list-remove-symbolic', 'Stop Managing', 'The device leaves the organization; pending actions are canceled', [itBtn('Remove…', 'red')])]));
    var hist = itGrp('Recent Actions', null, []); one.appendChild(hist);
    var empty = h('div', 'it-empty', [icon('emblem-ok-symbolic'), h('b', '', 'Nothing to Approve'), h('span', '', 'Erasing a device needs a second administrator. Those requests appear here.')]);
    rq.appendChild(empty);
    var approve = itBtn('Approve…', 'blue'), req = itGrp('Waiting for Approval', null, [itRow('dialog-warning-symbolic', 'Erase on Lab-07', 'Asked by anna, Just now', [approve])]);
    rq.appendChild(req);
    ac.appendChild(itGrp(null, 'Signed record of every change, newest first.', [itRow(null, 'anna: asked Lab-07 to lock screens', 'Thu 26 Nov 2026 10:41'), itRow(null, 'luca: joined the Lab group', 'Thu 26 Nov 2026 09:02')]));
    var dlg = h('div', 'it-dlg'), dT = h('b', ''), dS = h('span', ''), dNo = itBtn('Cancel'), dGo = itBtn('Erase', 'red');
    awAdd(dlg, [dT, dS, h('div', 'it-dlg-b', [dNo, dGo])]); w.appendChild(dlg);
    var api = { el: w, lab: lab, send: send, erase: erase, approve: approve, dGo: dGo, fw: fw,
      show: function (id) { Object.keys(pages).forEach(function (k) { pages[k].classList.toggle('on', k === id); }); navs.forEach(function (n, i) { n.classList.toggle('on', ['devices', 'requests', 'activity'][i] === (id === 'device' ? 'devices' : id)); }); mn.scrollTop = 0; },
      scroll: function (y, snap) { mn.classList.toggle('snap', !!snap); mn.style.setProperty('--y', -y + 'px'); if (snap) { void mn.offsetWidth; mn.classList.remove('snap'); } },
      toast: function (t) { toast.textContent = t; toast.classList.remove('on'); void toast.offsetWidth; toast.classList.add('on'); setTimeout(function () { toast.classList.remove('on'); }, 2600); },
      dialog: function (title, sub, go, cls) { if (!title) { dlg.classList.remove('on'); return; } dT.textContent = title; dS.textContent = sub; dGo.textContent = go; dGo.className = 'it-btn ' + cls; dlg.classList.add('on'); },
      history: function (rows) { hist.querySelectorAll('.sui-row').forEach(function (r) { r.remove(); }); hist.style.display = rows.length ? '' : 'none'; rows.forEach(function (r) { hist.appendChild(itRow(r[0], r[1], r[2])); }); },
      waiting: function (on) { empty.style.display = on ? 'none' : ''; req.style.display = on ? '' : 'none'; }
    };
    return api;
  };
  SintyUI.itScene = function (host) {
    var d = dvDual(host, { menuA: ['Sinty IT', 'Edit', 'View', 'Help', 'Window'], menuB: ['Sinty IT', 'Edit', 'View', 'Help', 'Window'], dockA: ['files', 'browser', 'it', 'calendar', 'notes', 'store'], dockB: ['files', 'browser', 'it', 'messages', 'notes', 'store'] });
    var a = itWin(d.deskA, 'anna'), b = itWin(d.deskB, 'luca'), tm = [], mode = 'fleet', seen = false;
    var at = function (t, f) { tm.push(setTimeout(function tick() { if (held()) { tm.push(setTimeout(tick, 300)); return; } f(); }, t)); };
    var clear = function () { tm.forEach(clearTimeout); tm = []; };
    var mid = function (n) { var r = d.where(n); return [r[0] + r[2] / 2, r[1] + r[3] / 2]; };
    var still = function (m) {
      clear(); d.hide(); a.dialog(null); b.dialog(null); a.scroll(0, true); b.scroll(0, true);
      a.history([]); b.show('requests'); b.waiting(false);
      a.show(m === 'fleet' ? 'devices' : 'device');
      if (m === 'erase') a.scroll(600, true);
    };
    var flows = {
      fleet: function () {
        still('fleet'); d.cursor(d.toA(700, 600), 0);
        at(600, function () { d.cursor(mid(a.lab), 900); });
        at(1500, function () { a.lab.classList.add('hot'); });
        at(1800, function () { d.press(); a.lab.classList.remove('hot'); a.show('device'); });
        at(2600, function () { d.cursor(mid(a.fw), 800); a.fw.classList.add('hot'); });
        at(5200, function () { a.fw.classList.remove('hot'); });
        at(7000, function () { if (seen && mode === 'fleet') flows.fleet(); });
      },
      act: function () {
        still('act'); a.scroll(290, true); d.cursor(d.toA(700, 600), 0);
        at(500, function () { d.cursor(mid(a.send.lock), 900); });
        at(1500, function () { d.press(); a.send.lock.classList.add('press'); a.toast('Lock Screens sent to Lab-07'); a.history([['system-lock-screen-symbolic', 'Lock Screens', 'Queued · Just now · anna']]); });
        at(1700, function () { a.send.lock.classList.remove('press'); });
        at(3600, function () { a.history([['system-lock-screen-symbolic', 'Lock Screens', 'Done · Just now · anna']]); });
        at(4300, function () { d.cursor(mid(a.send.update), 900); });
        at(5300, function () { d.press(); a.toast('Install Updates sent to Lab-07'); a.history([['software-update-available-symbolic', 'Install Updates', 'Queued · Just now · anna'], ['system-lock-screen-symbolic', 'Lock Screens', 'Done · Just now · anna']]); });
        at(8200, function () { if (seen && mode === 'act') flows.act(); });
      },
      erase: function () {
        still('erase'); d.cursor(d.toA(700, 600), 0);
        at(500, function () { d.cursor(mid(a.erase), 900); });
        at(1500, function () { d.press(); a.dialog('Erase Lab-07?', 'Everything on Lab-07 is deleted once another administrator approves.', 'Erase', 'red'); });
        at(2300, function () { d.cursor(mid(a.dGo), 700); });
        at(3100, function () { d.press(); a.dialog(null); a.toast('Erasing Lab-07 waits for a second administrator'); a.history([['edit-delete-symbolic', 'Erase', 'Waiting for approval · Just now · anna']]); });
        at(3900, function () { b.waiting(true); d.hide(); });
        at(4500, function () { var p = mid(b.approve); d.cursor([p[0] - 140, p[1] + 90], 0, true); });
        at(4600, function () { d.cursor(mid(b.approve), 800, true); });
        at(5500, function () { d.press(); b.dialog('Approve: Erase on Lab-07?', 'anna asked for this. Once approved, Lab-07 carries it out at its next check-in.', 'Approve', 'blue'); });
        at(6300, function () { d.cursor(mid(b.dGo), 600, true); });
        at(7000, function () { d.press(); b.dialog(null); b.waiting(false); b.toast('Approved'); });
        at(7600, function () { a.history([['edit-delete-symbolic', 'Erase', 'Queued · Just now · anna']]); });
        at(10400, function () { if (seen && mode === 'erase') flows.erase(); });
      }
    };
    var api = { el: d.el, mode: function (m) { mode = m; if (seen && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) flows[m](); else still(m); } };
    new IntersectionObserver(function (es) { var was = seen; seen = es[es.length - 1].isIntersecting; if (seen && !was) api.mode(mode); if (!seen) clear(); }, { threshold: 0.35 }).observe(host);
    still('fleet');
    return api;
  };
  var idBrowser = function (desk) {
    var w = h('div', 'sui sui-win sui-app bw-win dv-win id-bw'); desk.insertBefore(w, desk.querySelector('.sui-dock')); themed(w);
    var hd = bwHead(false); w.appendChild(hd.el); var u = hd.el.querySelector('.u'); u.textContent = 'id.acme.example';
    var tabs = bwTabs('Sign in'); w.appendChild(tabs); var tabT = tabs.querySelector('.bw-tab span');
    var view = h('div', 'bw-view id-view'); w.appendChild(view);
    var pg = h('div', 'id-page'), who = h('div', 'id-who'), wait = h('div', 'id-wait'), done = h('div', 'id-done');
    var user = h('span', 'id-entry', ''), pw = h('span', 'id-entry', ''), otp = h('span', 'id-entry', '');
    var bPw = itBtn('Sign in with password'), bDev = itBtn('Confirm on my device', 'blue');
    awAdd(who, [h('label', 'id-field', [h('span', '', 'User name'), user]), h('label', 'id-field', [h('span', '', 'Password'), pw]), h('label', 'id-field', [h('span', '', 'Code from your authenticator, if you use one'), otp]), h('div', 'id-acts', [bPw, bDev])]);
    var num = h('p', 'id-num', '47');
    awAdd(wait, [h('p', '', 'Open the request on your Sinty device or Sinty Key and enter this number:'), num, h('p', 'id-lead', 'The request expires in two minutes.')]);
    awAdd(done, [h('div', 'id-spin'), h('p', 'id-lead', 'cloud.acme.example')]);
    awAdd(pg, [h('h1', '', 'Sign in'), h('p', 'id-lead', 'to Sinty Cloud'), who, wait, done]); view.appendChild(pg);
    return { el: w, user: user, dev: bDev, num: num,
      state: function (s) { pg.dataset.s = s; if (s === 'done') { u.textContent = 'cloud.acme.example'; tabT.textContent = 'Sinty Cloud'; } else { u.textContent = 'id.acme.example'; tabT.textContent = 'Sign in'; } } };
  };
  var idDialog = function (desk) {
    var c = h('div', 'id-dlg'); var im = el('img', 'id-ic'); im.alt = ''; im.src = base + '../icons/dialog-password.svg'; c.appendChild(im);
    var t = h('b', ''), m = h('p', ''), en = itRow(null, 'Number on the Sign-in Page', ''), val = h('span', 'id-val', ''); en.classList.add('entry'); en.querySelector('.sui-rtext').appendChild(val);
    var no = itBtn('Deny'), go = itBtn('Allow', 'blue');
    var box = h('div', 'sui-group id-en'); box.appendChild(en);
    awAdd(c, [t, m, box, h('div', 'id-btns', [no, go])]);
    var dim = h('div', 'id-dim'); desk.appendChild(dim); desk.appendChild(c);
    return { el: c, go: go, no: no, val: val, box: box,
      open: function (title, msg, entry, yes, nay) { t.textContent = title; m.textContent = msg; box.style.display = entry ? '' : 'none'; go.textContent = yes; no.textContent = nay; val.textContent = ''; go.classList.toggle('off', !!entry); c.classList.add('on'); dim.classList.add('on'); },
      close: function () { c.classList.remove('on'); dim.classList.remove('on'); },
      type: function (v) { val.textContent = v; go.classList.toggle('off', v.length < 2); } };
  };
  SintyUI.identityScene = function (host) {
    var d = dvDual(host, { menuA: ['Browser', 'File', 'Edit', 'View', 'History', 'Bookmarks', 'Help', 'Window'], menuB: ['Notes', 'File', 'Edit', 'Insert', 'View', 'Help', 'Window'] });
    var bw = idBrowser(d.deskA), note = d.win(d.deskB, 'notes', 1, 'dv-b'), dlgB = idDialog(d.deskB), dlgA = idDialog(d.deskA), tm = [], mode = 'sign', seen = false;
    var at = function (t, f) { tm.push(setTimeout(function tick() { if (held()) { tm.push(setTimeout(tick, 300)); return; } f(); }, t)); };
    var clear = function () { tm.forEach(clearTimeout); tm = []; };
    var mid = function (n) { var r = d.where(n); return [r[0] + r[2] / 2, r[1] + r[3] / 2]; };
    var still = function (m) { clear(); d.hide(); dlgA.close(); dlgB.close(); bw.state(m === 'sign' ? 'who' : 'who'); bw.user.textContent = ''; bw.el.classList.toggle('dv-off', m !== 'sign'); };
    var flows = {
      sign: function () {
        still('sign'); d.cursor(d.toA(640, 600), 0);
        at(400, function () { d.cursor(mid(bw.user), 700); });
        at(1100, function () { d.press(); bw.user.classList.add('caret'); dvType(tm, bw.user, 'anna', 0, 120); });
        at(1900, function () { bw.user.classList.remove('caret'); d.cursor(mid(bw.dev), 800); });
        at(2800, function () { d.press(); bw.state('wait'); });
        at(3300, function () { dlgB.open('Sign In to Sinty Cloud?', 'Someone is signing in as you at Acme, from 192.168.1.20. If it is you, type the number shown on the sign-in page.', true, 'Allow', 'Deny'); d.hide(); });
        at(4400, function () { dlgB.type('4'); });
        at(4650, function () { dlgB.type('47'); });
        at(5100, function () { d.cursor(mid(dlgB.go), 0, true); });
        at(5200, function () { d.cursor(mid(dlgB.go), 0, true); });
        at(5700, function () { d.press(); dlgB.close(); bw.state('done'); });
        at(9000, function () { if (seen && mode === 'sign') flows.sign(); });
      },
      trust: function () {
        still('trust'); d.cursor(d.toA(640, 600), 0); d.hide();
        at(600, function () { dlgA.open('Confirm This Device', 'Approve Studio from a device you already use to sign in at Acme. If this is your first device, sign in again to confirm it.', false, 'Sign In Again', 'Not Now'); });
        at(1800, function () { dlgB.open('Trust Studio?', 'A new device wants to confirm your sign-ins at Acme. Allow it only if you are setting it up now.', false, 'Allow', 'Deny'); });
        at(2600, function () { var p = mid(dlgB.go); d.cursor([p[0] - 120, p[1] + 80], 0, true); });
        at(2700, function () { d.cursor(mid(dlgB.go), 800, true); });
        at(3700, function () { d.press(); dlgB.close(); });
        at(4100, function () { dlgA.close(); });
        at(7000, function () { if (seen && mode === 'trust') flows.trust(); });
      }
    };
    var api = { el: d.el, mode: function (m) { mode = m; if (seen && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) flows[m](); else still(m); } };
    new IntersectionObserver(function (es) { var was = seen; seen = es[es.length - 1].isIntersecting; if (seen && !was) api.mode(mode); if (!seen) clear(); }, { threshold: 0.35 }).observe(host);
    still('sign');
    return api;
  };
  window.SintyUI = SintyUI;
  document.dispatchEvent(new Event('sintyui-ready'));
})();
