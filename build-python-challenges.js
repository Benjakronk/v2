// ============================================================
// build-python-challenges.js — utviklingsverktøy (Node)
// Genererer "Finn og fiks feilen — Python"-oppgavesidene i
// v2/python-feilen/ ut fra datafilene i v2/python-feilen/data/.
//
// Hver oppgave er en selvstendig presentasjonsside: den viser buggy
// Python-kode + forventet terminal-utskrift, og har en knapp som kopierer
// den rene .py-koden. Eleven limer koden inn i VSCode og KJØRER den i
// terminalen (python fil.py), finner og retter feilen, og kjører på nytt.
//
// Kjør:  node build-python-challenges.js
//
// Dataskjema (data/<slug>.js):
//   module.exports = {
//     slug: 'print', title: 'Print og utskrift', icon: '🖨️',
//     challenges: [
//       { title:'Print 01 – ...', scenario:'...', bug:'...', hint:'...',
//         code:'print(Hei)\n', expected:'Hei' },
//       ... (10 stk) ...
//     ],
//     boss: { title:'Print – Boss: ...', scenario, bug, hint, code, expected }
//   };
// ============================================================

const fs = require('fs');
const path = require('path');

const DEST = path.join(__dirname, 'python-feilen');
const DATA = path.join(DEST, 'data');

// Rekkefølge på modulene i kurset
const ORDER = ['print', 'variabler', 'strenger', 'input', 'if', 'lokke', 'lister', 'funksjon'];

function esc(s) {
    return String(s)
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;');
}

function page(concept, ch, id, isBoss) {
    var statement = (isBoss ? 'Jeg klarte boss-utfordringen «' : 'Jeg fant og fikset feilen i «') +
        String(ch.title).replace(/'/g, '’') + '»';
    // Rå .py-kode lagres for kopiering. (Python inneholder ikke "</script", så
    // text/plain-beholderen er trygg.)
    var rawCode = String(ch.code);
    return '<!DOCTYPE html>\n' +
'<html lang="no">\n' +
'<head>\n' +
'  <meta charset="UTF-8">\n' +
'  <meta name="viewport" content="width=device-width, initial-scale=1.0">\n' +
'  <title>' + esc(ch.title) + '</title>\n' +
'  <style>\n' +
'    body { font-family:"Segoe UI",sans-serif; background:#0d1b2a; color:#eee; display:flex; flex-direction:column; align-items:center; padding:40px 20px; }\n' +
'    .oppgave-boks { background:#11253a; border:2px solid #ffd43b; border-radius:12px; padding:24px 32px; max-width:680px; width:100%; margin-bottom:24px; }\n' +
'    .oppgave-boks h2 { color:#ffd43b; margin-top:0; }\n' +
'    .oppgave-boks p { line-height:1.7; }\n' +
'    code { background:#0a1520; padding:2px 7px; border-radius:4px; font-family:"Cascadia Code","Consolas","Courier New",monospace; color:#9cdcfe; }\n' +
'    .kode-boks, .forventet { max-width:680px; width:100%; border-radius:10px; margin-bottom:20px; overflow:hidden; border:1px solid #243b52; }\n' +
'    .kode-tittel { background:#1b3350; color:#ffd43b; font-family:"Cascadia Code","Consolas",monospace; font-size:.85rem; padding:8px 16px; border-bottom:1px solid #243b52; }\n' +
'    pre { margin:0; padding:18px 20px; background:#0a1520; color:#e6e6e6; font-family:"Cascadia Code","Consolas","Courier New",monospace; font-size:.98rem; line-height:1.6; overflow-x:auto; white-space:pre; }\n' +
'    .forventet .f-tittel { background:#10331f; color:#7ee0a2; font-size:.85rem; padding:8px 16px; border-bottom:1px solid #1d5236; }\n' +
'    .forventet pre { background:#0a1a10; color:#a5d6a7; }\n' +
'    .term { color:#888; }\n' +
'  </style>\n' +
'</head>\n' +
'<body>\n' +
'\n' +
'  <div class="oppgave-boks">\n' +
'    <h2>🐍 ' + esc(ch.title) + '</h2>\n' +
'    <p>' + esc(ch.scenario) + '</p>\n' +
'    <p><strong>Din oppgave:</strong> ' + esc(ch.bug) + ' Rett opp feilen.</p>\n' +
'    <p>💡 ' + esc(ch.hint) + '</p>\n' +
'  </div>\n' +
'\n' +
'  <div class="kode-boks">\n' +
'    <div class="kode-tittel">📄 oppgave.py</div>\n' +
'    <pre>' + esc(ch.code) + '</pre>\n' +
'  </div>\n' +
'\n' +
'  <div class="forventet">\n' +
'    <div class="f-tittel">✅ Slik skal terminalen se ut når feilen er rettet</div>\n' +
'    <pre><span class="term">$ python oppgave.py</span>\n' + esc(ch.expected) + '</pre>\n' +
'  </div>\n' +
'\n' +
'<!-- Suite-fremgang + kopier-knapp (autogenerert av build-python-challenges.js) -->\n' +
'<button type="button" onclick="suiteCopyLessonCode(this)" title="Kopier Python-koden for å lime den inn i VSCode" ' +
  'style="position:fixed;top:14px;left:16px;z-index:9000;background:#ffd43b;color:#0d1b2a;border:none;border-radius:999px;padding:9px 16px;font-size:.92rem;font-weight:bold;cursor:pointer;box-shadow:0 2px 10px rgba(0,0,0,.35);font-family:\'Segoe UI\',Tahoma,sans-serif;">📋 Kopier Python-koden</button>\n' +
'<script type="text/plain" id="suite-original-code">' + rawCode + '<\/script>\n' +
'<div style="max-width:680px;width:100%;margin:6px auto 50px;background:#11253a;border:1px solid #2e7d32;border-radius:12px;padding:16px 24px;">\n' +
'  <p style="color:#cfd8dc;margin:0 0 14px;font-size:.97rem;line-height:1.65;">🔧 <strong style="color:#ffd43b;">Slik retter du feilen:</strong> Klikk <strong>«📋 Kopier Python-koden»</strong> øverst til venstre, lim koden inn i en ny <strong>.py</strong>-fil i VSCode (f.eks. <code>oppgave.py</code>), og kjør den i terminalen med <code>python oppgave.py</code>. Les feilmeldingen, rett feilen, og kjør på nytt til utskriften stemmer. Kryss av når den virker.</p>\n' +
'  <div class="checklist">\n' +
'    <ul style="list-style:none;padding:0;margin:0;">\n' +
'      <li style="color:#a5d6a7;font-size:1.05rem;"><label style="cursor:pointer;display:flex;gap:10px;align-items:center;"><input type="checkbox" onchange="saveChecklistProgress()" id="check1" style="width:18px;height:18px;"> ' + esc(statement) + '</label></li>\n' +
'    </ul>\n' +
'    <div class="completion-message" id="completionMessage" style="display:none;color:#a5d6a7;margin-top:10px;">🎉 Bra jobbet! Markert som fullført.</div>\n' +
'  </div>\n' +
'</div>\n' +
"<script>window.SUITE_COURSE='python-feilen';window.SUITE_COURSE_NAME='Finn og fiks feilen — Python';window.SUITE_LEGACY_MODE='prefix';window.SUITE_LEGACY_PREFIX='pyf';window.LESSON_ID='" + id + "';<\/script>\n" +
'<script src="../shared/config.js"><\/script>\n' +
'<script src="../shared/suite.js"><\/script>\n' +
'</body>\n' +
'</html>\n';
}

if (!fs.existsSync(DEST)) fs.mkdirSync(DEST, { recursive: true });

const manifest = { modules: [] };
let total = 0;

ORDER.forEach(function (slug) {
    var file = path.join(DATA, slug + '.js');
    if (!fs.existsSync(file)) { console.log('HOPPER OVER (mangler):', slug); return; }
    delete require.cache[require.resolve(file)];
    var concept = require(file);
    var lessons = [];

    (concept.challenges || []).forEach(function (ch, i) {
        var nn = String(i + 1).padStart(2, '0');
        var id = slug + '_' + nn;
        var name = slug + '-' + nn + '.html';
        fs.writeFileSync(path.join(DEST, name), page(concept, ch, id, false));
        lessons.push({ id: id, t: ch.title, f: name });
        total++;
    });

    if (concept.boss) {
        var id = slug + '_boss';
        var name = slug + '-boss.html';
        fs.writeFileSync(path.join(DEST, name), page(concept, concept.boss, id, true));
        lessons.push({ id: id, t: concept.boss.title, f: name });
        total++;
    }

    manifest.modules.push({ title: concept.title, lessons: lessons });
    console.log((concept.title || slug).padEnd(24), lessons.length, 'sider');
});

// Avsluttende modul med kodeoppgaver (håndskrevne sider — genereres ikke her,
// men tas med i manifestet slik at de vises etter konseptmodulene).
manifest.modules.push({
    title: 'Kodeoppgaver (prosjekter)',
    lessons: [
        { id: 'prosjekt_tallspill', t: 'Prosjekt: Tallspillet', f: 'prosjekt-tallspill.html' },
        { id: 'prosjekt_karakter', t: 'Prosjekt: Karakterkalkulator', f: 'prosjekt-karakter.html' },
        { id: 'prosjekt_quiz', t: 'Prosjekt: Quiz', f: 'prosjekt-quiz.html' },
    ],
});

fs.writeFileSync(path.join(DEST, '_manifest.json'), JSON.stringify(manifest, null, 2));
console.log('\nTotalt generert:', total, 'sider + 1 prosjektmodul -> python-feilen');
