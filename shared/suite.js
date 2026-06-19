// ============================================================
// suite.js — felles motor for hele kodeskole-suiten (v2)
// ------------------------------------------------------------
// Samler innlogging, fremgang på tvers av kurs, sjekklister,
// fasit-passordmodal, navigasjon og skysynkronisering i én fil.
//
// Hver kursmappe har en liten lesson.js-"shim" som setter:
//   window.SUITE_COURSE        – kurs-id, f.eks. 'python'
//   window.SUITE_COURSE_NAME   – visningsnavn, f.eks. 'Python'
//   window.FASIT_PASSORD       – passord for fasit-modal (kan være tomt)
//   window.SUITE_LEGACY_MODE   – 'raw' | 'suffix' | 'prefix'
//   window.SUITE_LEGACY_PREFIX – prefiks for nøkkelnavn (kan være tomt)
// og deretter laster denne fila + config.js.
//
// Sider med leksjoner setter window.LESSON_ID. Indekssider lar den være
// udefinert; da kjører motoren kun navigasjon/innlogging + speiling av
// fremgang til "legacy"-nøklene som indekssidene allerede leser.
// ============================================================

(function () {
    'use strict';

    var CFG = window.SUITE_CONFIG || { appsScriptUrl: '', enableCloudSync: false };
    var COURSE = window.SUITE_COURSE || null;
    var COURSE_NAME = window.SUITE_COURSE_NAME || '';
    var FASIT = window.FASIT_PASSORD || '';
    var LEGACY_MODE = window.SUITE_LEGACY_MODE || 'prefix';
    var LEGACY_PREFIX = window.SUITE_LEGACY_PREFIX || '';

    var PROGRESS_KEY = 'suite_progress';
    var USER_KEY = 'suite_user';

    // Relativ sti til suite-rota: leksjons-/indekssider i en kursmappe
    // ligger ett nivå under rota; landings-/profilside ligger i rota.
    var BASE = COURSE ? '../' : '';

    // ---------------------------------------------------------------
    // Fremgangslager (samlet, nestet objekt: { kurs: { leksjon: true } })
    // ---------------------------------------------------------------
    function getStore() {
        try { return JSON.parse(localStorage.getItem(PROGRESS_KEY)) || {}; }
        catch (e) { return {}; }
    }
    function saveStore(s) {
        localStorage.setItem(PROGRESS_KEY, JSON.stringify(s));
    }
    function isComplete(course, lesson) {
        var s = getStore();
        return !!(s[course] && s[course][lesson]);
    }
    function completedCount(course) {
        var c = getStore()[course] || {};
        return Object.keys(c).filter(function (k) { return c[k]; }).length;
    }
    function setComplete(course, lesson, val) {
        if (!lesson) return;
        var s = getStore();
        if (!s[course]) s[course] = {};
        if (val) { s[course][lesson] = true; }
        else { delete s[course][lesson]; }
        saveStore(s);
        writeLegacy(course);
        cloudSave();
        dispatchProgress();
    }

    // Skriver "legacy"-nøkler slik at det enkelte kursets egen indeksside
    // (som ble laget før suiten) viser riktig status uten endring.
    function legacyKey(lesson) {
        if (LEGACY_MODE === 'raw') return lesson;                       // python: modul1_variabler
        if (LEGACY_MODE === 'suffix') return lesson + '_completed';     // html:   modul1_grunnleggende_completed
        return LEGACY_PREFIX + '_' + lesson + '_completed';             // andre:  ps_modul1_les1_hvor_completed
    }
    function writeLegacy(course) {
        if (!course || course !== COURSE) return;
        var c = getStore()[course] || {};
        Object.keys(c).forEach(function (lesson) {
            if (c[lesson]) localStorage.setItem(legacyKey(lesson), 'true');
        });
    }

    function dispatchProgress() {
        try { window.dispatchEvent(new CustomEvent('suite:progress')); } catch (e) {}
        if (typeof window.suiteRefresh === 'function') window.suiteRefresh();
    }

    // Offentlig API for landings-/profil-/indekssider
    window.SUITE = {
        getStore: getStore,
        isComplete: isComplete,
        completedCount: completedCount,
        setComplete: setComplete,
        config: CFG,
        course: COURSE,
        basePath: BASE,
        isLoggedIn: function () { return !!getUser(); },
        currentUser: function () { var u = getUser(); return u ? u.name : null; },
        login: login,
        register: register,
        logout: logout,
        openLogin: openLogin,
    };

    // ---------------------------------------------------------------
    // Bruker + sky-API
    // ---------------------------------------------------------------
    function getUser() {
        try { return JSON.parse(localStorage.getItem(USER_KEY)); }
        catch (e) { return null; }
    }
    function setUser(u) { localStorage.setItem(USER_KEY, JSON.stringify(u)); }
    function clearUser() { localStorage.removeItem(USER_KEY); }

    function api(params) {
        if (!CFG.enableCloudSync || !CFG.appsScriptUrl) return Promise.reject('local');
        var qs = Object.keys(params).map(function (k) {
            return k + '=' + encodeURIComponent(params[k]);
        }).join('&');
        return fetch(CFG.appsScriptUrl + '?' + qs, { method: 'GET', redirect: 'follow' })
            .then(function (r) { return r.json(); });
    }

    function mergeCloud(cloud) {
        // "fullført vinner alltid" — en true i sky eller lokalt forblir true
        var local = getStore();
        Object.keys(cloud || {}).forEach(function (course) {
            var lessons = cloud[course];
            if (!lessons || typeof lessons !== 'object') return;
            if (!local[course]) local[course] = {};
            Object.keys(lessons).forEach(function (l) {
                if (lessons[l]) local[course][l] = true;
            });
        });
        saveStore(local);
        writeLegacy(COURSE);
    }

    var saveTimer = null;
    function cloudSave() {
        var u = getUser();
        if (!u || !CFG.enableCloudSync || !CFG.appsScriptUrl) return;
        clearTimeout(saveTimer);
        saveTimer = setTimeout(function () {
            api({ action: 'save', name: u.name, password: u.password, progress: JSON.stringify(getStore()) })
                .catch(function () { /* stille fallback — lokalt er allerede lagret */ });
        }, 700);
    }

    function login(name, password) {
        name = (name || '').trim();
        if (!name || !password) return Promise.resolve({ success: false, error: 'Skriv inn navn og passord.' });
        return api({ action: 'login', name: name, password: password }).then(function (res) {
            if (res && res.success) {
                if (res.progress) { try { mergeCloud(JSON.parse(res.progress)); } catch (e) {} }
                setUser({ name: name, password: password });
                return { success: true };
            }
            return { success: false, error: (res && res.error) || 'Innlogging feilet.' };
        }).catch(function () {
            // Sky utilgjengelig — la eleven jobbe lokalt
            setUser({ name: name, password: password });
            return { success: true, localOnly: true };
        });
    }

    function register(name, password) {
        name = (name || '').trim();
        if (!name || !password) return Promise.resolve({ success: false, error: 'Skriv inn navn og passord.' });
        return api({ action: 'register', name: name, password: password }).then(function (res) {
            if (res && res.success) {
                setUser({ name: name, password: password });
                cloudSave();
                return { success: true };
            }
            return { success: false, error: (res && res.error) || 'Registrering feilet.' };
        }).catch(function () {
            setUser({ name: name, password: password });
            return { success: true, localOnly: true };
        });
    }

    function logout() {
        clearUser();
        updateBadge(null);
        dispatchProgress();
    }

    function refreshFromCloud(u) {
        api({ action: 'login', name: u.name, password: u.password }).then(function (res) {
            if (res && res.success && res.progress) {
                try { mergeCloud(JSON.parse(res.progress)); } catch (e) {}
                dispatchProgress();
                refreshLessonUI();
            }
        }).catch(function () {});
    }

    // ---------------------------------------------------------------
    // Sjekklister (kurs uten fullfør-knapp: powershell/server/invaders/unix/html)
    // ---------------------------------------------------------------
    function lessonId() { return window.LESSON_ID || null; }
    function checkboxKey(cb) { return 'suite_' + COURSE + '_' + lessonId() + '_' + cb.id; }

    window.saveChecklistProgress = function () {
        var boxes = document.querySelectorAll('.checklist input[type="checkbox"]');
        if (!boxes.length) return;
        var all = true;
        Array.prototype.forEach.call(boxes, function (cb) {
            localStorage.setItem(checkboxKey(cb), cb.checked);
            var li = cb.parentElement;
            if (cb.checked) { li.classList.add('completed'); }
            else { li.classList.remove('completed'); all = false; }
        });
        var msg = document.getElementById('completionMessage');
        if (msg) msg.style.display = all ? 'block' : 'none';
        setComplete(COURSE, lessonId(), all);
    };

    window.loadChecklistProgress = function () {
        var boxes = document.querySelectorAll('.checklist input[type="checkbox"]');
        if (!boxes.length) return;
        Array.prototype.forEach.call(boxes, function (cb) {
            if (localStorage.getItem(checkboxKey(cb)) === 'true') cb.checked = true;
        });
        if (isComplete(COURSE, lessonId())) {
            Array.prototype.forEach.call(boxes, function (cb) { cb.checked = true; });
        }
        window.saveChecklistProgress();
    };

    function refreshLessonUI() {
        if (window.LESSON_ID && document.getElementById('completionBtn') === null) {
            window.loadChecklistProgress();
        }
    }

    // ---------------------------------------------------------------
    // initLesson — fullfør-knapp-flyten (python-kurset)
    // ---------------------------------------------------------------
    window.initLesson = function (id) {
        window.LESSON_ID = id;
        var boxes = document.querySelectorAll('.checklist input[type="checkbox"]');
        var btn = document.getElementById('completionBtn');
        var msg = document.getElementById('completionMsg');
        var note = document.getElementById('alreadyCompletedNote');

        function allChecked() {
            return boxes.length > 0 && Array.prototype.every.call(boxes, function (cb) { return cb.checked; });
        }
        function persistBoxes() {
            Array.prototype.forEach.call(boxes, function (cb) {
                localStorage.setItem(checkboxKey(cb), cb.checked);
            });
        }
        function refresh() {
            if (btn && !isComplete(COURSE, id)) btn.disabled = !allChecked();
            persistBoxes();
        }

        Array.prototype.forEach.call(boxes, function (cb) {
            cb.addEventListener('change', refresh);
        });

        if (isComplete(COURSE, id)) {
            Array.prototype.forEach.call(boxes, function (cb) { cb.checked = true; });
            if (note) note.style.display = 'block';
            if (btn) { btn.disabled = true; btn.textContent = '✓ Fullført'; }
        } else {
            Array.prototype.forEach.call(boxes, function (cb) {
                if (localStorage.getItem(checkboxKey(cb)) === 'true') cb.checked = true;
            });
        }
        refresh();

        if (btn) {
            btn.addEventListener('click', function () {
                if (!allChecked()) return;
                setComplete(COURSE, id, true);
                if (msg) msg.style.display = 'block';
                if (note) note.style.display = 'block';
                btn.disabled = true;
                btn.textContent = '✓ Fullført';
            });
        }
    };

    // ---------------------------------------------------------------
    // Fasit-passordmodal (kurs med låst fasit)
    // ---------------------------------------------------------------
    window.showPasswordModal = function () {
        var m = document.getElementById('passwordModal');
        if (!m) return;
        m.style.display = 'block';
        var i = document.getElementById('passwordInput');
        if (i) { i.value = ''; i.focus(); }
        var err = document.getElementById('wrongPassword');
        if (err) err.style.display = 'none';
    };
    window.closePasswordModal = function () {
        var m = document.getElementById('passwordModal');
        if (m) m.style.display = 'none';
    };
    window.checkPassword = function () {
        var i = document.getElementById('passwordInput');
        var err = document.getElementById('wrongPassword');
        // Leses live slik at sider kan sette egen fasit-passord pr. leksjon
        var pw = window.FASIT_PASSORD || FASIT;
        if (i && i.value === pw) {
            var sol = document.getElementById('solutionContent');
            if (sol) sol.style.display = 'block';
            window.closePasswordModal();
            var btns = document.querySelectorAll('.solution-btn');
            Array.prototype.forEach.call(btns, function (b) {
                b.textContent = '✅ Fasit synlig';
                b.disabled = true;
            });
        } else {
            if (err) err.style.display = 'block';
            if (i) { i.value = ''; i.focus(); }
        }
    };

    // ---------------------------------------------------------------
    // Kopier leksjonens kode (for "Finn og fiks feilen" — jobb i VSCode)
    // Leser den lagrede originalkoden fra #suite-original-code og kopierer
    // den til utklippstavlen.
    // ---------------------------------------------------------------
    window.suiteCopyLessonCode = function (btn) {
        var el = document.getElementById('suite-original-code');
        if (!el) return;
        // Originalen er lagret med <\/script> escapet — gjør det om igjen.
        var code = el.textContent.replace(/<\\\/script/gi, '</script');
        function flash(ok) {
            if (!btn) return;
            var orig = btn.getAttribute('data-label') || btn.textContent;
            btn.setAttribute('data-label', orig);
            btn.textContent = ok ? '✅ Kopiert! Lim inn i VSCode' : '⚠️ Kunne ikke kopiere';
            setTimeout(function () { btn.textContent = orig; }, 2200);
        }
        function fallback() {
            var ta = document.createElement('textarea');
            ta.value = code;
            ta.style.position = 'fixed';
            ta.style.left = '-9999px';
            document.body.appendChild(ta);
            ta.focus(); ta.select();
            var ok = false;
            try { ok = document.execCommand('copy'); } catch (e) {}
            document.body.removeChild(ta);
            flash(ok);
        }
        if (navigator.clipboard && navigator.clipboard.writeText) {
            navigator.clipboard.writeText(code).then(function () { flash(true); }).catch(fallback);
        } else {
            fallback();
        }
    };

    // ---------------------------------------------------------------
    // Innlogging-UI + brukermerke + suite-navigasjon (injiseres)
    // ---------------------------------------------------------------
    function injectStyles() {
        if (document.getElementById('suite-ui-styles')) return;
        var css = '' +
            '.user-badge{display:none!important;}' +
            '.suite-topbar{position:fixed;top:14px;right:16px;z-index:9000;display:flex;gap:8px;align-items:center;font-family:"Segoe UI",Tahoma,sans-serif;}' +
            '.suite-pill{background:rgba(255,255,255,.92);color:#1a2e4a;border:none;border-radius:999px;padding:8px 14px;font-size:.9rem;font-weight:600;cursor:pointer;box-shadow:0 2px 10px rgba(0,0,0,.18);text-decoration:none;display:inline-flex;align-items:center;gap:6px;transition:transform .15s ease;}' +
            '.suite-pill:hover{transform:translateY(-2px);}' +
            '.suite-pill.primary{background:#ffc107;color:#1a2e4a;}' +
            '.suite-modal-bg{position:fixed;inset:0;background:rgba(10,12,24,.6);z-index:10000;display:none;align-items:center;justify-content:center;font-family:"Segoe UI",Tahoma,sans-serif;}' +
            '.suite-modal-bg.open{display:flex;}' +
            '.suite-modal{background:#fff;border-radius:16px;padding:30px;width:min(92vw,400px);box-shadow:0 20px 60px rgba(0,0,0,.4);}' +
            '.suite-modal h2{margin:0 0 6px;color:#1a2e4a;font-size:1.4rem;}' +
            '.suite-modal p{margin:0 0 18px;color:#6c757d;font-size:.92rem;}' +
            '.suite-modal label{display:block;font-size:.85rem;color:#2c4a6e;margin:12px 0 4px;font-weight:600;}' +
            '.suite-modal input{width:100%;box-sizing:border-box;padding:11px 13px;border:2px solid #cdd8e3;border-radius:9px;font-size:1rem;}' +
            '.suite-modal input:focus{outline:none;border-color:#2a6496;}' +
            '.suite-modal .row{display:flex;gap:10px;margin-top:20px;}' +
            '.suite-btn{flex:1;padding:12px;border:none;border-radius:9px;font-size:.95rem;font-weight:700;cursor:pointer;transition:filter .15s ease;}' +
            '.suite-btn:hover{filter:brightness(1.07);}' +
            '.suite-btn.go{background:#2a6496;color:#fff;}' +
            '.suite-btn.alt{background:#eef2f7;color:#2a6496;}' +
            '.suite-msg{margin-top:14px;font-size:.88rem;min-height:1em;}' +
            '.suite-msg.err{color:#dc3545;}.suite-msg.ok{color:#28a745;}' +
            '.suite-modal .close{margin-top:14px;text-align:center;}' +
            '.suite-modal .close a{color:#6c757d;font-size:.85rem;cursor:pointer;text-decoration:underline;}';
        var st = document.createElement('style');
        st.id = 'suite-ui-styles';
        st.textContent = css;
        document.head.appendChild(st);
    }

    function injectTopbar() {
        if (document.getElementById('suite-topbar')) return;
        var bar = document.createElement('div');
        bar.className = 'suite-topbar';
        bar.id = 'suite-topbar';
        // På kurssider: lenker tilbake i navigasjonen
        if (COURSE) {
            // Leksjonssider uten egen hjem-knapp (f.eks. finn-feilen og
            // python-feilen, som har minimal generert HTML) trenger en lenke
            // tilbake til kursets EGEN oversikt — ikke bare «Alle kurs».
            // Vanlige kurs har allerede sin egen .home-button, så da hopper vi over.
            if (window.LESSON_ID && !document.querySelector('.home-button')) {
                var oversikt = document.createElement('a');
                oversikt.className = 'suite-pill';
                oversikt.href = 'index.html';
                oversikt.innerHTML = '<span>📚</span><span>Kursoversikt</span>';
                bar.appendChild(oversikt);
            }
            var all = document.createElement('a');
            all.className = 'suite-pill';
            all.href = BASE + 'index.html';
            all.innerHTML = '<span>🎓</span><span>Alle kurs</span>';
            bar.appendChild(all);
        }
        var badge = document.createElement('button');
        badge.className = 'suite-pill';
        badge.id = 'suite-badge';
        badge.addEventListener('click', onBadgeClick);
        bar.appendChild(badge);
        document.body.appendChild(bar);
        updateBadge(getUser());
    }

    function updateBadge(u) {
        var badge = document.getElementById('suite-badge');
        if (!badge) return;
        if (u) {
            badge.classList.remove('primary');
            badge.innerHTML = '<span>👤</span><span>' + escapeHtml(u.name) + '</span>';
        } else {
            badge.classList.add('primary');
            badge.innerHTML = '<span>👤</span><span>Logg inn</span>';
        }
    }

    function onBadgeClick() {
        var u = getUser();
        if (!u) { openLogin(); return; }
        // Innlogget: gå til profil
        window.location.href = BASE + 'profil.html';
    }

    function buildLoginModal() {
        if (document.getElementById('suite-login-bg')) return;
        var bg = document.createElement('div');
        bg.className = 'suite-modal-bg';
        bg.id = 'suite-login-bg';
        bg.innerHTML =
            '<div class="suite-modal" role="dialog" aria-modal="true">' +
            '<h2 id="suite-login-title">Logg inn</h2>' +
            '<p id="suite-login-sub">Logg inn for å ta vare på fremgangen din på tvers av maskiner. Du kan også jobbe uten innlogging.</p>' +
            '<label for="suite-name">Navn</label>' +
            '<input id="suite-name" type="text" autocomplete="username" placeholder="F.eks. Kari">' +
            '<label for="suite-pass">Passord</label>' +
            '<input id="suite-pass" type="password" autocomplete="current-password" placeholder="Velg et passord">' +
            '<div class="suite-msg" id="suite-login-msg"></div>' +
            '<div class="row">' +
            '<button class="suite-btn go" id="suite-do-login">Logg inn</button>' +
            '<button class="suite-btn alt" id="suite-do-register">Ny bruker</button>' +
            '</div>' +
            '<div class="close"><a id="suite-login-close">Lukk / fortsett uten innlogging</a></div>' +
            '</div>';
        document.body.appendChild(bg);

        document.getElementById('suite-do-login').addEventListener('click', function () { doAuth('login'); });
        document.getElementById('suite-do-register').addEventListener('click', function () { doAuth('register'); });
        document.getElementById('suite-login-close').addEventListener('click', closeLogin);
        bg.addEventListener('click', function (e) { if (e.target === bg) closeLogin(); });
        document.getElementById('suite-pass').addEventListener('keypress', function (e) {
            if (e.key === 'Enter') doAuth('login');
        });
    }

    function openLogin() { buildLoginModal(); document.getElementById('suite-login-bg').classList.add('open'); var n = document.getElementById('suite-name'); if (n) n.focus(); }
    function closeLogin() { var bg = document.getElementById('suite-login-bg'); if (bg) bg.classList.remove('open'); }

    function doAuth(kind) {
        var name = document.getElementById('suite-name').value;
        var pass = document.getElementById('suite-pass').value;
        var msg = document.getElementById('suite-login-msg');
        msg.className = 'suite-msg';
        msg.textContent = 'Et øyeblikk …';
        var fn = kind === 'register' ? register : login;
        fn(name, pass).then(function (res) {
            if (res.success) {
                msg.className = 'suite-msg ok';
                msg.textContent = res.localOnly ? 'Logget inn lokalt (ingen sky).' : 'Logget inn!';
                updateBadge(getUser());
                dispatchProgress();
                setTimeout(function () { closeLogin(); }, 500);
            } else {
                msg.className = 'suite-msg err';
                msg.textContent = res.error || 'Noe gikk galt.';
            }
        });
    }

    function escapeHtml(s) {
        return String(s).replace(/[&<>"']/g, function (c) {
            return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
        });
    }

    // ---------------------------------------------------------------
    // Oppstart
    // ---------------------------------------------------------------
    function start() {
        writeLegacy(COURSE);
        injectStyles();
        buildLoginModal();
        injectTopbar();

        var u = getUser();
        if (u) {
            updateBadge(u);
            if (CFG.enableCloudSync && CFG.appsScriptUrl) refreshFromCloud(u);
        } else if (document.body.getAttribute('data-require-auth') === 'true') {
            openLogin();
        }

        // Sider uten fullfør-knapp: gjenopprett sjekkliste
        refreshLessonUI();
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', start);
    } else {
        start();
    }
})();
