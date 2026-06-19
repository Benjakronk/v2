// ============================================================
// progression.js — felles "poeng låser opp neste modul"-modell
// ------------------------------------------------------------
// Gir alle kurs samme progresjon som Python-kurset:
//   • Modul 0 er alltid åpen.
//   • Modul N åpnes når du har nok POENG (fullførte leksjoner) fra
//     forrige modul. Terskel = ceil(antall leksjoner i forrige modul * 0.6)
//     — nøyaktig samme regel som Python-kurset bruker (2/3, 3/5, 3/4 …).
//   • Låste moduler gråes ut, leksjonslenkene deaktiveres, og en
//     poeng-stolpe viser hvor langt du er.
//
// Leser kursmanifestet (courses.js) og samlet fremgang (suite_progress),
// og legges oppå de eksisterende modulkortene på kursets forside.
// Inkluder ETTER courses.js på indekssiden.
// ============================================================

(function () {
    'use strict';

    var FRACTION = 0.6; // samme terskel som Python-kurset

    function courseId() {
        return window.SUITE_COURSE || null;
    }

    function manifest() {
        var id = courseId();
        if (!window.SUITE_COURSES || !id) return null;
        for (var i = 0; i < window.SUITE_COURSES.length; i++) {
            if (window.SUITE_COURSES[i].id === id) return window.SUITE_COURSES[i];
        }
        return null;
    }

    function progressMap() {
        try {
            var store = JSON.parse(localStorage.getItem('suite_progress')) || {};
            return store[courseId()] || {};
        } catch (e) { return {}; }
    }

    function required(prevLessonCount) {
        return Math.max(1, Math.ceil(prevLessonCount * FRACTION));
    }

    function injectStyles() {
        if (document.getElementById('suite-progression-styles')) return;
        var css =
            '.suite-credit{margin:0 0 16px;padding:13px 15px;background:rgba(0,0,0,.045);border-radius:11px;}' +
            '.suite-credit .lbl{display:flex;justify-content:space-between;align-items:center;gap:10px;font-size:.82rem;font-weight:600;color:#566;margin-bottom:7px;}' +
            '.suite-credit .lbl .ok{color:#28a745;}' +
            '.suite-credit .lbl strong{color:#333;white-space:nowrap;}' +
            '.suite-credit-track{height:9px;background:rgba(0,0,0,.13);border-radius:999px;overflow:hidden;}' +
            '.suite-credit-fill{height:100%;border-radius:999px;width:0;transition:width .5s ease;' +
                'background:linear-gradient(90deg,var(--primary-color,#2a6496),var(--accent-color,#ffc107));}' +
            '.module-card.suite-locked{opacity:.6;filter:grayscale(.35);}' +
            '.module-card.suite-locked a{pointer-events:none;cursor:not-allowed;}' +
            '.module-card.suite-locked .lesson-status{background:#b9c2cf!important;}';
        var st = document.createElement('style');
        st.id = 'suite-progression-styles';
        st.textContent = css;
        document.head.appendChild(st);
    }

    function creditBar(earned, req, unlocked) {
        var pct = Math.min(100, Math.round(earned / req * 100));
        var msg = unlocked
            ? '<span class="ok">✅ Modul låst opp!</span>'
            : '<span>🔒 Trenger ' + req + ' poeng fra forrige modul</span>';
        var el = document.createElement('div');
        el.className = 'suite-credit';
        el.innerHTML =
            '<div class="lbl">' + msg + '<strong>' + earned + ' / ' + req + '</strong></div>' +
            '<div class="suite-credit-track"><div class="suite-credit-fill" style="width:' + pct + '%"></div></div>';
        return el;
    }

    function moduleCards() {
        var grid = document.querySelector('.modules-grid');
        var scope = grid || document;
        return Array.prototype.slice.call(scope.querySelectorAll('.module-card'));
    }

    function apply() {
        var course = manifest();
        if (!course) return;
        var cards = moduleCards();
        if (!cards.length) return;

        var store = progressMap();
        var mods = course.modules;
        var n = Math.min(cards.length, mods.length);

        // antall fullførte leksjoner pr. modul
        var doneByMod = mods.map(function (m) {
            return m.lessons.filter(function (l) { return store[l.id]; }).length;
        });

        for (var i = 0; i < n; i++) {
            var card = cards[i];

            // fjern evt. tidligere innsatt stolpe (re-render)
            var old = card.querySelector(':scope > .suite-credit, .module-header + .suite-credit');
            if (old) old.remove();
            // bredt nett: fjern alle suite-credit i kortet
            Array.prototype.forEach.call(card.querySelectorAll('.suite-credit'), function (e) { e.remove(); });

            if (i === 0) { card.classList.remove('suite-locked'); continue; }

            var prevLen = mods[i - 1].lessons.length;
            var req = required(prevLen);
            var earned = doneByMod[i - 1];
            var unlocked = earned >= req;

            card.classList.toggle('suite-locked', !unlocked);

            var bar = creditBar(earned, req, unlocked);
            var header = card.querySelector('.module-header');
            if (header) header.insertAdjacentElement('afterend', bar);
            else card.insertBefore(bar, card.firstChild);
        }
    }

    function start() {
        injectStyles();
        apply();
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', start);
    } else {
        start();
    }
    window.addEventListener('load', apply);
    window.addEventListener('suite:progress', apply);
    setInterval(apply, 4000);
})();
