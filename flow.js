/* Scroll-driven river: a meandering stream runs down the page between the sidebar and the content.
   It fills with water as you scroll, gains a tributary (and gets wider) at every section, and lights a
   gauging station at each confluence. Background motifs drift at their own speed (parallax).
   The river only moves when the visitor scrolls, so it stays on with prefers-reduced-motion; the parallax
   drift is halved and the pulsing drop (motion the visitor does not control) is switched off in that case. */
(function () {
    'use strict';
    var NS = 'http://www.w3.org/2000/svg';
    var layout = document.querySelector('.layout');
    var main = document.querySelector('main.content');
    var aside = document.querySelector('.profile-card');
    if (!layout || !main) return;

    var reduce = window.matchMedia('(prefers-reduced-motion: reduce)');
    var host = document.createElement('div');
    host.className = 'flow';
    host.setAttribute('aria-hidden', 'true');
    layout.insertBefore(host, layout.firstChild);

    var svg, segs = [], tribs = [], stations = [], drop, halo, yEnd = 0;

    function el(name, attrs, parent) {
        var n = document.createElementNS(NS, name);
        for (var k in attrs) n.setAttribute(k, attrs[k]);
        if (parent) parent.appendChild(n);
        return n;
    }

    function geometry() {
        var L = layout.getBoundingClientRect();
        var M = main.getBoundingClientRect();
        var A = aside ? aside.getBoundingClientRect() : null;
        var rtl = document.documentElement.dir === 'rtl';
        var side = A && (A.right <= M.left + 1 || A.left >= M.right - 1);   // sidebar beside content (desktop); sticky, so compare horizontally
        var a, b;                                      // free band [a, b] in layout coordinates
        if (side) {
            a = rtl ? M.right : A.right;
            b = rtl ? A.left : M.left;
        } else {                                       // single column: use the page margin
            a = rtl ? M.right : 0;
            b = rtl ? document.documentElement.clientWidth : M.left;   // clientWidth excludes the scrollbar
        }
        return { L: L, M: M, cx: (a + b) / 2 - L.left, half: (b - a) / 2, rtl: rtl };
    }

    function build() {
        host.innerHTML = '';
        segs = []; tribs = []; stations = [];
        var g = geometry();
        if (g.half < 7) { svg = null; return; }
        var amp = Math.min(17, g.half - 5);
        yEnd = g.M.bottom - g.L.top - 8;

        svg = el('svg', { class: 'flow__svg', width: '100%', height: yEnd + 20 }, host);
        var gBed = el('g', { class: 'flow__bed' }, svg);
        var gTrib = el('g', { class: 'flow__tribs' }, svg);
        var gWater = el('g', { class: 'flow__water' }, svg);
        var gSt = el('g', { class: 'flow__stations' }, svg);

        var xAt = function (y) {
            return g.cx + amp * (0.55 * Math.sin(y / 130 + 0.6) + 0.3 * Math.sin(y / 53 + 2.1) + 0.15 * Math.sin(y / 23));
        };

        // Confluences: one per section after the first, at the section's eyebrow
        var cuts = [];
        var secs = main.querySelectorAll(':scope > section');
        for (var i = 1; i < secs.length; i++) {
            cuts.push(secs[i].getBoundingClientRect().top - g.L.top + 22);
        }
        var bounds = [0].concat(cuts, [yEnd]);

        for (var s = 0; s < bounds.length - 1; s++) {
            var y0 = bounds[s], y1 = bounds[s + 1], pts = [], d = '', acc = [0];
            for (var y = y0; y < y1; y += 6) pts.push([xAt(y), y]);
            pts.push([xAt(y1), y1]);
            for (var p = 0; p < pts.length; p++) {
                d += (p ? 'L' : 'M') + pts[p][0].toFixed(1) + ' ' + pts[p][1].toFixed(1);
                if (p) acc.push(acc[p - 1] + Math.hypot(pts[p][0] - pts[p - 1][0], pts[p][1] - pts[p - 1][1]));
            }
            var w = 1.3 + s * 0.28;
            el('path', { d: d, 'stroke-width': w + 4 }, gBed);
            var water = el('path', { d: d, 'stroke-width': w }, gWater);
            var len = acc[acc.length - 1];
            water.style.strokeDasharray = len + ' ' + len;
            water.style.strokeDashoffset = len;
            segs.push({ el: water, pts: pts, acc: acc, len: len, y0: y0, y1: y1 });
        }

        // Tributaries enter alternately from the content side and the sidebar side
        cuts.forEach(function (cy, i) {
            var x = xAt(cy);
            var dir = (i % 2 === 0) ? 1 : -1;
            if (g.rtl) dir = -dir;
            var sx = g.cx + dir * (g.half - 3), sy = cy - 58;
            var d = 'M' + sx.toFixed(1) + ' ' + sy.toFixed(1) +
                'C' + (sx - dir * 4).toFixed(1) + ' ' + (sy + 26).toFixed(1) + ' ' +
                (x + dir * 12).toFixed(1) + ' ' + (cy - 14).toFixed(1) + ' ' + x.toFixed(1) + ' ' + cy.toFixed(1);
            el('path', { d: d, class: 'bed', 'stroke-width': 4.5 }, gTrib);
            var t = el('path', { d: d, class: 'water', 'stroke-width': 1.2 }, gTrib);
            var tl = t.getTotalLength();
            t.style.strokeDasharray = tl + ' ' + tl;
            t.style.strokeDashoffset = tl;
            tribs.push({ el: t, y: sy });
            stations.push({ el: el('circle', { cx: x.toFixed(1), cy: cy.toFixed(1), r: 3.4 }, gSt), y: cy });
        });

        // Spring at the source and outlet at the end
        el('circle', { class: 'flow__spring', cx: xAt(0).toFixed(1), cy: 0, r: 3 }, svg);
        halo = el('circle', { class: 'flow__halo', r: 9, cx: xAt(0), cy: 0 }, svg);
        drop = el('circle', { class: 'flow__drop', r: 3.6, cx: xAt(0), cy: 0 }, svg);
        update();
    }

    function lengthAt(seg, y) {
        if (y <= seg.y0) return 0;
        if (y >= seg.y1) return seg.len;
        var pts = seg.pts, i = Math.min(pts.length - 2, Math.floor((y - seg.y0) / 6));
        var f = (y - pts[i][1]) / ((pts[i + 1][1] - pts[i][1]) || 1);
        return seg.acc[i] + f * (seg.acc[i + 1] - seg.acc[i]);
    }

    function update() {
        if (!svg) return;
        var top = layout.getBoundingClientRect().top;
        var vh = window.innerHeight;
        var maxScroll = Math.max(1, document.documentElement.scrollHeight - vh);
        var t = Math.min(1, window.scrollY / maxScroll);
        var linear = vh * 0.6 - top;
        var atMax = vh * 0.6 - (top + window.scrollY - maxScroll);   // where the linear front stops at the page bottom
        var front = Math.max(0, Math.min(yEnd, linear + Math.max(0, yEnd - atMax) * t * t * t));
        for (var i = 0; i < segs.length; i++) {
            var s = segs[i];
            s.el.style.strokeDashoffset = s.len - lengthAt(s, front);
            if (front > s.y0 && front <= s.y1) {
                var j = Math.min(s.pts.length - 2, Math.floor((front - s.y0) / 6));
                var f = (front - s.pts[j][1]) / ((s.pts[j + 1][1] - s.pts[j][1]) || 1);
                var x = s.pts[j][0] + f * (s.pts[j + 1][0] - s.pts[j][0]);
                drop.setAttribute('cx', x); drop.setAttribute('cy', front);
                halo.setAttribute('cx', x); halo.setAttribute('cy', front);
            }
        }
        tribs.forEach(function (t) { t.el.classList.toggle('on', front >= t.y); });
        stations.forEach(function (st) { st.el.classList.toggle('on', front >= st.y); });
        var hide = front >= yEnd;
        drop.style.opacity = halo.style.opacity = hide ? 0 : '';
    }

    // ---- Parallax drift for background motifs ----
    var drifters = Array.prototype.slice.call(document.querySelectorAll('[data-drift]'));
    function drift() {
        var vh = window.innerHeight, k = reduce.matches ? 0.5 : 1;   // gentler drift when reduced motion is requested
        drifters.forEach(function (d) {
            var r = d.parentElement.getBoundingClientRect();
            var off = (r.top + r.height / 2 - vh / 2) * parseFloat(d.getAttribute('data-drift')) * k;
            d.style.transform = 'translate3d(0,' + off.toFixed(1) + 'px,0)';
        });
    }

    var ticking = false;
    function onScroll() {
        if (ticking) return;
        ticking = true;
        requestAnimationFrame(function () { ticking = false; update(); drift(); });
    }

    var rebuildTimer;
    function scheduleBuild() { clearTimeout(rebuildTimer); rebuildTimer = setTimeout(function () { build(); drift(); }, 120); }

    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', scheduleBuild);
    if ('ResizeObserver' in window) new ResizeObserver(scheduleBuild).observe(main);
    new MutationObserver(scheduleBuild).observe(document.documentElement, { attributes: true, attributeFilter: ['dir', 'lang'] });
    if (reduce.addEventListener) reduce.addEventListener('change', function () { update(); drift(); });
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(scheduleBuild);
    build(); drift();
})();
