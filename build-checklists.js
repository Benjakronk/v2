// ============================================================
// build-checklists.js — utviklingsverktøy (kjøres med Node)
// ------------------------------------------------------------
// Leser sjekkliste-utsagnene fra hver leksjon (basert på manifestet i
// shared/courses.js) og skriver dem til shared/checklists.js, slik at
// admin-/rapportsiden kan vise teksten til hvert avkrysset punkt uten å
// måtte hente og parse HTML-filene i nettleseren.
//
// Kjør på nytt hvis du endrer sjekklistene:  node build-checklists.js
// ============================================================

const fs = require('fs');
const path = require('path');

global.window = {};
require('./shared/courses.js');
const courses = window.SUITE_COURSES;

function decode(s) {
    return s
        .replace(/<[^>]+>/g, ' ')
        .replace(/&nbsp;/g, ' ')
        .replace(/&amp;/g, '&')
        .replace(/&lt;/g, '<')
        .replace(/&gt;/g, '>')
        .replace(/&quot;/g, '"')
        .replace(/&#39;/g, "'")
        .replace(/\s+/g, ' ')
        .trim();
}

function extract(html) {
    // Hent hvert <li> som inneholder en avkrysningsboks — samme sett som
    // motoren teller (.checklist input[type="checkbox"]). Dette takler også
    // sider med flere checklist-bokser (f.eks. tips-lister + vurderingsliste).
    const items = [];
    const liRe = /<li\b[^>]*>([\s\S]*?)<\/li>/gi;
    let m;
    while ((m = liRe.exec(html))) {
        if (m[0].indexOf('type="checkbox"') === -1 && m[0].indexOf("type='checkbox'") === -1) continue;
        const t = decode(m[1]);
        if (t) items.push(t);
    }
    return items;
}

const out = {};
const warn = [];
let lessons = 0;

courses.forEach(function (c) {
    c.modules.forEach(function (mod) {
        mod.lessons.forEach(function (l) {
            lessons++;
            const fp = path.join(__dirname, c.folder, l.f);
            let html;
            try { html = fs.readFileSync(fp, 'utf8'); }
            catch (e) { warn.push('MANGLER FIL: ' + c.folder + '/' + l.f); return; }
            const items = extract(html);
            if (!items.length) warn.push('INGEN PUNKTER: ' + c.folder + '/' + l.f);
            out[c.id + '::' + l.id] = items;
        });
    });
});

const banner =
    '// Autogenerert av build-checklists.js — sjekkliste-utsagn pr. leksjon.\n' +
    '// Nøkkel: "<kurs-id>::<leksjon-id>". Ikke rediger for hånd; kjør\n' +
    '// `node build-checklists.js` på nytt hvis sjekklistene endres.\n';

fs.writeFileSync(
    path.join(__dirname, 'shared', 'checklists.js'),
    banner + 'window.SUITE_CHECKLISTS = ' + JSON.stringify(out, null, 1) + ';\n'
);

console.log('Skrev shared/checklists.js — ' + Object.keys(out).length + ' av ' + lessons + ' leksjoner.');
console.log(warn.length ? ('Advarsler:\n  ' + warn.join('\n  ')) : 'Ingen advarsler.');
