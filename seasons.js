/* Four-season closing landscape.
   The page ships with a static <img>; this script swaps in the same SVG inline, so that CSS can cross-fade it
   between seasons (vegetation, soil moisture, groundwater table, river stage, ice, rain, snow).
   It opens on the current season in Warsaw, then moves on through the year while it is on screen.
   Without JavaScript, or if loading fails, the static image simply stays in place. */
(function () {
    'use strict';
    var host = document.querySelector('.landscape');
    var img = host && host.querySelector('img');
    var bar = document.getElementById('seasonSwitch');
    if (!img || !bar || !window.fetch || !window.IntersectionObserver) return;

    var ORDER = ['spring', 'summer', 'autumn', 'winter'];
    var HOLD = 9000;          // ms per season while cycling
    var HOLD_CHOSEN = 20000;  // ms on a season the visitor picked
    var FADE = 2800;          // ms, matches the longest CSS transition

    var buttons = Array.prototype.slice.call(bar.querySelectorAll('[data-season]'));
    var toggle = bar.querySelector('.season-switch__toggle');
    var svg, season, timer, leaving;
    // Reduced motion: the seasons still cross-fade, but rain, snow and the rest hold still until the visitor presses play
    var calm = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    var paused = false;
    var visible = false;

    function currentSeason() {                       // meteorological seasons: March–May is spring, and so on
        return ORDER[Math.floor(((new Date().getMonth() + 10) % 12) / 3)];
    }

    function show(next) {
        if (season && season !== next) {
            svg.setAttribute('data-leaving', season);  // keeps e.g. snow falling while it fades out
            clearTimeout(leaving);
            leaving = setTimeout(function () { svg.removeAttribute('data-leaving'); }, FADE);
        }
        season = next;
        svg.setAttribute('data-season', season);
        buttons.forEach(function (b) {
            b.setAttribute('aria-pressed', String(b.getAttribute('data-season') === season));
        });
    }

    function schedule(ms) {
        clearTimeout(timer);
        if (paused || !visible) return;
        timer = setTimeout(function () {
            show(ORDER[(ORDER.indexOf(season) + 1) % ORDER.length]);
            schedule(HOLD);
        }, ms);
    }

    function refresh() {
        var still = paused || calm;
        svg.classList.toggle('is-idle', still || !visible);
        toggle.querySelector('[data-i18n="season.pause"]').hidden = still;
        toggle.querySelector('[data-i18n="season.play"]').hidden = !still;
        toggle.querySelector('i').className = 'fas ' + (still ? 'fa-play' : 'fa-pause');
    }

    function start(source) {
        var root = new DOMParser().parseFromString(source, 'image/svg+xml').documentElement;
        if (root.nodeName !== 'svg') return;
        svg = document.importNode(root, true);
        show(currentSeason());
        refresh();
        host.replaceChild(svg, img);
        bar.hidden = false;

        buttons.forEach(function (b) {
            b.addEventListener('click', function () { show(b.getAttribute('data-season')); schedule(HOLD_CHOSEN); });
        });
        toggle.addEventListener('click', function () {
            if (calm) calm = false; else paused = !paused;
            refresh();
            schedule(HOLD);
        });

        new IntersectionObserver(function (entries) {
            visible = entries[entries.length - 1].isIntersecting;
            refresh();
            schedule(HOLD);
        }, { threshold: 0.15 }).observe(host);
    }

    // Load shortly before the visitor gets there
    var loader = new IntersectionObserver(function (entries) {
        if (!entries.some(function (e) { return e.isIntersecting; })) return;
        loader.disconnect();
        fetch(img.getAttribute('src'))
            .then(function (r) { if (!r.ok) throw new Error(r.status); return r.text(); })
            .then(start)
            .catch(function () { /* keep the static image */ });
    }, { rootMargin: '1200px 0px' });
    loader.observe(host);
})();
