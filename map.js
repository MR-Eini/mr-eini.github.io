/* "Where I Work" maps: selecting a pin shows its details, with a link to the matching papers. */
(function () {
    'use strict';
    var info = document.getElementById('mapInfo');
    var pins = Array.prototype.slice.call(document.querySelectorAll('.pin'));
    if (!info || !pins.length) return;

    var EN = {
        poland: 'Poland and Central Europe', biebrza: 'Biebrza Valley, Poland', karkheh: 'Karkheh Basin, Iran',
        dez: 'Dez Basin, Iran', maharlu: 'Maharlu Basin, Iran', nwiran: 'Northwest Iran', iran: 'Iran, other studies',
        warsaw: 'Warsaw', berlin: 'Berlin and Potsdam', leipzig: 'Leipzig', perugia: 'Perugia', lithuania: 'Lithuania',
        'warsaw.d': 'Warsaw University of Life Sciences (SGGW), since 2020',
        'berlin.d': 'PIK, Potsdam (Spring/Summer 2023) · Free University of Berlin (Summer 2025)',
        'leipzig.d': 'Helmholtz Centre for Environmental Research – UFZ (Fall 2023 – Fall 2025)',
        'perugia.d': 'IRPI-CNR (Spring/Summer 2022)',
        'lithuania.d': 'Integrated water management in Lithuania (LIFE SIP Vanduo)',
        papers: 'Papers: {n}', show: 'Show in the list'
    };
    var current = 'poland';
    function t(key) { return (window.siteText && window.siteText('map.' + key)) || EN[key]; }
    function digits(n) { return document.documentElement.lang === 'fa' ? Number(n).toLocaleString('fa-IR') : String(n); }

    function render() {
        pins.forEach(function (p) {
            var id = p.dataset.pin, on = id === current;
            p.setAttribute('aria-pressed', String(on));
            p.setAttribute('aria-label', t(id));
            p.title = t(id);
            if (p.dataset.n) p.textContent = digits(p.dataset.n);
            if (!on) return;
            info.textContent = '';
            var name = document.createElement('strong'), text = document.createElement('span');
            name.textContent = t(id);
            text.textContent = p.dataset.n ? t('papers').replace('{n}', digits(p.dataset.n)) : t(id + '.d');
            info.append(name, text);
            if (p.dataset.n) {
                var a = document.createElement('a');
                a.href = 'publications.html?place=' + id;
                a.textContent = t('show');
                info.append(a);
            }
        });
    }
    pins.forEach(function (p) { p.addEventListener('click', function () { current = p.dataset.pin; render(); }); });
    document.addEventListener('site:lang', render);
    render();
})();
