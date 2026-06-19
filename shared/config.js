// ============================================================
// Felles konfigurasjon for hele kurssuiten (v2)
// ============================================================
// appsScriptUrl: URL-en til Google Apps Script-nettappen som lagrer
//   brukere og fremgang i et Google Regneark. Se v2/apps-script.gs og
//   v2/README.md for hvordan du distribuerer din egen.
// enableCloudSync: sett til false for å kjøre helt lokalt (uten innlogging
//   mot sky). Suiten fungerer fullt ut lokalt uansett — skyen er kun for
//   å ta vare på fremgang på tvers av maskiner.
// ============================================================

window.SUITE_CONFIG = {
    suiteName: 'Benjamins kodeskole',
    appsScriptUrl: 'https://script.google.com/macros/s/AKfycbwBpGVXBZHHto7CRo4Cr3B5tylqMRRqXHd0Wjxwh1k-nHu4i5y8stzyieMMj8m3RXi3ng/exec',
    enableCloudSync: true,
};
