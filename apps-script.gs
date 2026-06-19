// ============================================================
// Google Apps Script — backend for hele kodeskole-suiten (v2)
// ------------------------------------------------------------
// Lagrer én bruker pr. rad med fremgang på TVERS av alle kursene.
// Fremgang lagres som én JSON-tekst i kolonne C, på formen:
//   { "python": { "modul1_variabler": true, ... },
//     "html":   { "modul1_grunnleggende": true, ... }, ... }
// Suiten behandler innholdet som en ugjennomsiktig tekst, så
// dette scriptet trenger aldri å vite om enkeltkurs.
//
// Oppsett (gjøres én gang av læreren):
//   1. Gå til https://sheets.google.com og lag et nytt regneark.
//   2. Gi fanen navnet "Fremgang" (viktig — scriptet bruker navnet).
//   3. Skriv kolonneoverskrifter i rad 1:
//        A: Navn  |  B: Passord  |  C: Fremgang  |  D: Sist oppdatert
//   4. Utvidelser → Apps Script. Lim inn hele denne fila.
//   5. Distribuer → Ny distribusjon → Nettapp.
//        – "Kjør som": Meg
//        – "Hvem har tilgang": Alle
//   6. Kopier nettapp-URL-en og lim den inn i
//        v2/shared/config.js  →  appsScriptUrl
//      og sett enableCloudSync: true.
//
// Merk: passord lagres i klartekst — greit for skolebruk, ikke for
// sensitiv informasjon.
// ============================================================

// Lærer-nøkkel for admin-siden (rapporter). BYTT denne til noe bare du vet,
// og bruk den samme verdien i v2/admin.html.
var ADMIN_KEY = 'bytt-meg-laerernokkel';

function doGet(e) {
    var action   = e.parameter.action;
    var name     = e.parameter.name     || '';
    var password = e.parameter.password || '';
    var progress = e.parameter.progress || '';

    var sheet = SpreadsheetApp.getActiveSpreadsheet().getSheetByName('Fremgang');
    if (!sheet) {
        return _json({ success: false, error: 'Arket "Fremgang" finnes ikke.' });
    }

    if (action === 'register') return _register(sheet, name, password);
    if (action === 'login')    return _login(sheet, name, password);
    if (action === 'save')     return _save(sheet, name, password, progress);

    // Admin/rapport (krever lærer-nøkkel, ikke elevens passord)
    if (action === 'admin_list') return _adminList(sheet, e.parameter.key);
    if (action === 'admin_get')  return _adminGet(sheet, e.parameter.key, name);

    return _json({ success: false, error: 'Ukjent handling: ' + action });
}

// -----------------------------------------------------------------------
// Admin: list alle elever (navn + sist oppdatert)
// -----------------------------------------------------------------------
function _adminList(sheet, key) {
    if (key !== ADMIN_KEY) return _json({ success: false, error: 'Feil lærer-nøkkel.' });
    var data = sheet.getDataRange().getValues();
    var students = [];
    for (var i = 1; i < data.length; i++) { // hopp over overskriftsrad
        if (data[i][0]) {
            students.push({ name: data[i][0], updated: data[i][3] ? String(data[i][3]) : '' });
        }
    }
    return _json({ success: true, students: students });
}

// -----------------------------------------------------------------------
// Admin: hent én elevs fremgang (uten elevens passord)
// -----------------------------------------------------------------------
function _adminGet(sheet, key, name) {
    if (key !== ADMIN_KEY) return _json({ success: false, error: 'Feil lærer-nøkkel.' });
    var row = _findRow(sheet, name);
    if (row < 0) return _json({ success: false, error: 'Fant ikke eleven «' + name + '».' });
    return _json({
        success: true,
        name: name,
        progress: sheet.getRange(row, 3).getValue() || '{}',
        updated: String(sheet.getRange(row, 4).getValue() || ''),
    });
}

// doPost peker til samme logikk — gjør det enkelt å bruke POST senere.
function doPost(e) { return doGet(e); }

// -----------------------------------------------------------------------
function _register(sheet, name, password) {
    if (!name || !password) {
        return _json({ success: false, error: 'Navn og passord er påkrevd.' });
    }
    if (_findRow(sheet, name) > 0) {
        return _json({ success: false, error: 'Navnet er allerede tatt. Velg et annet.' });
    }
    sheet.appendRow([name, password, '{}', new Date()]);
    return _json({ success: true });
}

// -----------------------------------------------------------------------
function _login(sheet, name, password) {
    var row = _findRow(sheet, name);
    if (row < 0) {
        return _json({ success: false, error: 'Fant ikke brukeren. Har du registrert deg?' });
    }
    if (sheet.getRange(row, 2).getValue() !== password) {
        return _json({ success: false, error: 'Feil passord.' });
    }
    var progress = sheet.getRange(row, 3).getValue();
    return _json({ success: true, progress: progress || '{}' });
}

// -----------------------------------------------------------------------
function _save(sheet, name, password, progress) {
    var row = _findRow(sheet, name);
    if (row < 0) {
        return _json({ success: false, error: 'Bruker ikke funnet.' });
    }
    if (sheet.getRange(row, 2).getValue() !== password) {
        return _json({ success: false, error: 'Feil passord.' });
    }
    sheet.getRange(row, 3).setValue(progress);
    sheet.getRange(row, 4).setValue(new Date());
    return _json({ success: true });
}

// -----------------------------------------------------------------------
function _findRow(sheet, name) {
    var data = sheet.getRange('A:A').getValues();
    for (var i = 0; i < data.length; i++) {
        if (data[i][0] === name) return i + 1; // 1-indeksert
    }
    return -1;
}

function _json(obj) {
    return ContentService
        .createTextOutput(JSON.stringify(obj))
        .setMimeType(ContentService.MimeType.JSON);
}
