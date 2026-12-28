/* Publication list: year chart, topic pills, search and BibTeX copy.
   The list itself is plain HTML, so it still reads normally when this script does not run. */
(function () {
    'use strict';
    var list = document.getElementById('pubList'), tools = document.getElementById('pubTools');
    if (!list || !tools) return;

    var items = Array.prototype.slice.call(list.children);
    var years = document.getElementById('pubYears'), search = document.getElementById('pubSearch');
    var topics = Array.prototype.slice.call(document.querySelectorAll('#pubTopics button'));
    var count = document.getElementById('pubCount'), reset = document.getElementById('pubReset');
    var state = { year: '', topic: '', q: '', place: '' }, bib = null;

    function t(key, fallback) { return (window.siteText && window.siteText(key)) || fallback; }
    function digits(n) { return document.documentElement.lang === 'fa' ? Number(n).toLocaleString('fa-IR', { useGrouping: false }) : String(n); }
    function plain(s) { return s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/ł/g, 'l').replace(/\s+/g, ' ').trim(); }

    var text = items.map(function (li) { return plain(li.textContent); });

    // Year chart
    var per = {};
    items.forEach(function (li) { per[li.dataset.year] = (per[li.dataset.year] || 0) + 1; });
    var ys = Object.keys(per).map(Number), max = Math.max.apply(null, Object.values(per)), bars = [];
    for (var y = Math.min.apply(null, ys); y <= Math.max.apply(null, ys); y++) {
        if (!per[y]) continue;
        var b = document.createElement('button');
        b.type = 'button';
        b.dataset.year = y;
        b.innerHTML = '<span class="n"></span><span class="bar" style="height:' + Math.round(per[y] / max * 56) + 'px"></span><span class="y"></span>';
        years.appendChild(b);
        bars.push(b);
    }

    // BibTeX button per paper
    items.forEach(function (li) {
        var b = document.createElement('button');
        b.type = 'button';
        b.className = 'bib-btn';
        b.addEventListener('click', function () { copyBib(li.dataset.key, b); });
        li.appendChild(b);
    });

    function flash(b, key, fallback) {
        b.textContent = t(key, fallback);
        setTimeout(function () { b.textContent = t('pt.copy', 'Copy BibTeX'); }, 1800);
    }
    function copyBib(key, b) {
        bib = bib || fetch('publications.bib').then(function (r) { if (!r.ok) throw new Error(r.status); return r.text(); });
        bib.then(function (all) {
            var entry = all.split(/\n\n(?=@)/).filter(function (e) { return e.indexOf('{' + key + ',') !== -1; })[0];
            return navigator.clipboard.writeText(entry.trim());
        }).then(function () { flash(b, 'pt.copied', 'Copied'); }, function () { bib = null; flash(b, 'pt.failed', 'Copy failed'); });
    }

    function render() {
        var words = plain(state.q).split(' ').filter(Boolean), n = 0;
        items.forEach(function (li, i) {
            var ok = (!state.year || li.dataset.year === state.year) &&
                (!state.topic || li.dataset.topics.split(' ').indexOf(state.topic) !== -1) &&
                (!state.place || li.dataset.place === state.place) &&
                words.every(function (w) { return text[i].indexOf(w) !== -1; });
            li.hidden = !ok;
            if (ok) n++;
        });
        bars.forEach(function (b) {
            b.setAttribute('aria-pressed', String(b.dataset.year === state.year));
            b.querySelector('.n').textContent = digits(per[b.dataset.year]);
            b.querySelector('.y').textContent = digits(b.dataset.year);
        });
        topics.forEach(function (b) { b.setAttribute('aria-pressed', String(b.dataset.topic === state.topic)); });
        list.querySelectorAll('.bib-btn').forEach(function (b) { b.textContent = t('pt.copy', 'Copy BibTeX'); });
        count.textContent = (n ? t('pt.count', '{n} of {total} papers') : t('pt.none', 'No papers match'))
            .replace('{n}', digits(n)).replace('{total}', digits(items.length)) +
            (state.place ? ' · ' + t('map.' + state.place, PLACES[state.place]) : '');
        reset.hidden = !(state.year || state.topic || state.q || state.place);
    }
    var PLACES = { poland: 'Poland and Central Europe', biebrza: 'Biebrza Valley, Poland', karkheh: 'Karkheh Basin, Iran', dez: 'Dez Basin, Iran', maharlu: 'Maharlu Basin, Iran', nwiran: 'Northwest Iran', iran: 'Iran, other studies' };

    bars.forEach(function (b) { b.addEventListener('click', function () { state.year = state.year === b.dataset.year ? '' : b.dataset.year; render(); }); });
    topics.forEach(function (b) { b.addEventListener('click', function () { state.topic = state.topic === b.dataset.topic ? '' : b.dataset.topic; render(); }); });
    search.addEventListener('input', function () { state.q = search.value; render(); });
    reset.addEventListener('click', function () { state = { year: '', topic: '', q: '', place: '' }; search.value = ''; render(); search.focus(); });
    document.addEventListener('site:lang', render);

    var place = new URLSearchParams(window.location.search).get('place');
    if (PLACES[place]) state.place = place;
    tools.hidden = false;
    render();
})();
