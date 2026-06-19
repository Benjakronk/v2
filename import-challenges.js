// ============================================================
// import-challenges.js — utviklingsverktøy (Node)
// Importerer "finn og fiks feilen"-utfordringene fra
// ../../HTML-kodeutordringer inn i suite-kurset v2/finn-feilen/.
// Hver utfordring kopieres som den er, men får en liten suite-bunntekst
// (sjekkliste + fremgangssporing) før </body>. Skriver også et
// manifest-utdrag til finn-feilen/_manifest.json.
//
// Kjør:  node import-challenges.js
// ============================================================

const fs = require('fs');
const path = require('path');

const SRC = path.join(__dirname, '..', '..', 'HTML-kodeutordringer');
const DEST = path.join(__dirname, 'finn-feilen');

// Konsept-rekkefølge: kilde-mappe -> slug + visningstittel
const CONCEPTS = [
    { folder: 'Konsoll',          slug: 'konsoll',  title: 'Konsoll og utskrift' },
    { folder: 'If-test',          slug: 'if',       title: 'If-test og vilkår' },
    { folder: 'Løkker',           slug: 'lokke',    title: 'Løkker' },
    { folder: 'Funksjoner',       slug: 'funksjon', title: 'Funksjoner' },
    { folder: 'Arrays',           slug: 'array',    title: 'Arrays (lister)' },
    { folder: 'Objekt',           slug: 'objekt',   title: 'Objekter' },
    { folder: 'DOM',              slug: 'dom',      title: 'DOM — endre siden' },
    { folder: 'Hendelser',        slug: 'hendelse', title: 'Hendelser' },
    { folder: 'Skjemaer',         slug: 'skjema',   title: 'Skjemaer' },
    { folder: 'Timer',            slug: 'timer',    title: 'Timer og tid' },
    { folder: 'CSS og variabler', slug: 'css',      title: 'CSS og variabler' },
];

if (!fs.existsSync(DEST)) fs.mkdirSync(DEST, { recursive: true });

function titleOf(html, fallback) {
    const m = html.match(/<title>([\s\S]*?)<\/title>/i);
    return m ? m[1].replace(/\s+/g, ' ').trim() : fallback;
}

function footer(id, statement, originalHtml) {
    // Lagre den rene originalkoden slik at "Kopier til VSCode"-knappen kan
    // gi eleven nøyaktig denne filen. </script> escapes så den ikke bryter
    // ut av text/plain-beholderen.
    var stored = originalHtml.replace(/<\/script/gi, '<\\/script');
    return '\n' +
'<!-- Suite-fremgang + kopier-knapp (lagt til automatisk av import-challenges.js) -->\n' +
'<button type="button" onclick="suiteCopyLessonCode(this)" title="Kopier hele koden for å lime den inn i VSCode" ' +
  'style="position:fixed;top:14px;left:16px;z-index:9000;background:#f9a825;color:#0d1b2a;border:none;border-radius:999px;padding:9px 16px;font-size:.92rem;font-weight:bold;cursor:pointer;box-shadow:0 2px 10px rgba(0,0,0,.35);font-family:\'Segoe UI\',Tahoma,sans-serif;">📋 Kopier koden til VSCode</button>\n' +
'<script type="text/plain" id="suite-original-code">' + stored + '<\/script>\n' +
'<div style="max-width:620px;width:100%;margin:10px auto 50px;background:#112233;border:1px solid #2e7d32;border-radius:12px;padding:16px 24px;">\n' +
'  <p style="color:#cfd8dc;margin:0 0 14px;font-size:.97rem;line-height:1.65;">🔧 <strong style="color:#f9a825;">Slik retter du feilen:</strong> Klikk <strong>«📋 Kopier koden til VSCode»</strong> øverst til venstre, lim koden inn i en ny <strong>.html</strong>-fil i VSCode, og finn og rett feilen <em>der</em>. Lagre fila og åpne den i nettleseren for å teste at den virker. (Konsollen, <strong>F12</strong>, viser deg feilen — men selve rettingen gjør du i VSCode.) Kryss av når den virker.</p>\n' +
'  <div class="checklist">\n' +
'    <ul style="list-style:none;padding:0;margin:0;">\n' +
'      <li style="color:#a5d6a7;font-size:1.05rem;"><label style="cursor:pointer;display:flex;gap:10px;align-items:center;"><input type="checkbox" onchange="saveChecklistProgress()" id="check1" style="width:18px;height:18px;"> ' + statement + '</label></li>\n' +
'    </ul>\n' +
'    <div class="completion-message" id="completionMessage" style="display:none;color:#a5d6a7;margin-top:10px;">🎉 Bra jobbet! Markert som fullført.</div>\n' +
'  </div>\n' +
'</div>\n' +
"<script>window.SUITE_COURSE='finn-feilen';window.SUITE_COURSE_NAME='Finn og fiks feilen';window.SUITE_LEGACY_MODE='prefix';window.SUITE_LEGACY_PREFIX='fix';window.LESSON_ID='" + id + "';<\/script>\n" +
'<script src="../shared/config.js"><\/script>\n' +
'<script src="../shared/suite.js"><\/script>\n';
}

function inject(html, foot) {
    const i = html.lastIndexOf('</body>');
    if (i < 0) return html + foot;
    return html.slice(0, i) + foot + '\n' + html.slice(i);
}

const manifest = { modules: [] };
let total = 0;

CONCEPTS.forEach(function (c) {
    const dir = path.join(SRC, c.folder);
    const files = fs.readdirSync(dir).filter(function (f) { return /\.html$/i.test(f) && !/FASIT/i.test(f); });

    const numbered = [];
    let bossFile = null;
    files.forEach(function (f) {
        if (/boss/i.test(f)) { bossFile = f; return; }
        const m = f.match(/(\d+)\.html$/i);
        if (m) numbered.push({ f: f, n: parseInt(m[1], 10) });
    });
    numbered.sort(function (a, b) { return a.n - b.n; });

    const lessons = [];
    numbered.forEach(function (item, idx) {
        const nn = String(idx + 1).padStart(2, '0');
        const id = c.slug + '_' + nn;
        const destName = c.slug + '-' + nn + '.html';
        const html = fs.readFileSync(path.join(dir, item.f), 'utf8');
        const t = titleOf(html, c.title + ' ' + nn);
        const out = inject(html, footer(id, 'Jeg fant og fikset feilen i «' + t.replace(/'/g, '’') + '»', html));
        fs.writeFileSync(path.join(DEST, destName), out);
        lessons.push({ id: id, t: t, f: destName });
        total++;
    });

    if (bossFile) {
        const id = c.slug + '_boss';
        const destName = c.slug + '-boss.html';
        const html = fs.readFileSync(path.join(dir, bossFile), 'utf8');
        const t = titleOf(html, c.title + ' — boss');
        const out = inject(html, footer(id, 'Jeg klarte boss-utfordringen «' + t.replace(/'/g, '’') + '»', html));
        fs.writeFileSync(path.join(DEST, destName), out);
        lessons.push({ id: id, t: t, f: destName });
        total++;
    }

    manifest.modules.push({ title: c.title, lessons: lessons });
    console.log(c.title.padEnd(22), lessons.length, 'leksjoner');
});

fs.writeFileSync(path.join(DEST, '_manifest.json'), JSON.stringify(manifest, null, 2));
console.log('\nTotalt importert:', total, 'filer ->', path.relative(__dirname, DEST));
console.log('Manifest skrevet til finn-feilen/_manifest.json');
