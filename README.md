# Benjamins kodeskole — samlet kurssuite (v2)

Alle kursene fra prosjektet er her samlet til én læringssuite med felles
landingsside, navigasjon, innlogging og fremgang på tvers av kurs.

## Hva er med

Sju kurs, delt i to spor:

**Grunnkurs**
- `grunnleggende/` — Grunnleggende programmering (begreper + ordbok; start her, ingen koding)
- `finn-feilen/` — Finn og fiks feilen (HTML/JS: lær ved å finne og rette bugs i nettleseren; minst 10 oppgaver per konsept før et kodeprosjekt)
- `python-feilen/` — Finn og fiks feilen — Python (samme modell, men koden kjøres i terminalen: kopier til VSCode, kjør `python oppgave.py`, rett feilen)
- `html/` — HTML, CSS & JavaScript
- `python/` — Python (kjør kode i nettleseren med Skulpt)
- `powershell/` — PowerShell
- `unix/` — Unix-terminalen (bash)

**Viderekommen**
- `python-server/` — Python fullstack (Flask + SQLite), sluttprosjekt «Skapet mitt»
- `space-invaders/` — Space Invaders, spillutvikling med canvas + Flask-backend
- `fire-paa-rad/` — Fire på rad (Connect Four), spillutvikling i ren JavaScript med en KI-motstander

Bevisst utelatt fra v2 (etter ønske): *inni-maskinen*, *boss-kampene* i
Python-kurset, og *prosjekt-siden* i HTML-kurset.

## Slik åpner du suiten

Det er en ren statisk nettside — ingen bygg eller installasjon.

- **Enkelt:** åpne `v2/index.html` i en nettleser.
- **Anbefalt** (noen kurs henter lokale filer med `fetch`): kjør en liten
  webserver i `v2/`-mappa, f.eks.
  ```
  python -m http.server
  ```
  og gå til `http://localhost:8000/`.

## Fil- og mappestruktur

```
v2/
  index.html          ← landingsside med alle kurs + samlet fremgang
  profil.html         ← brukerens profil og fremgang på tvers av kurs
  apps-script.gs      ← backend (Google Apps Script) — se under
  shared/
    config.js         ← appsScriptUrl + enableCloudSync (ETT sted å endre URL)
    suite.js          ← felles motor: innlogging, fremgang, sjekklister,
                          fasit-modal, navigasjon, skysynk
    courses.js        ← manifest over alle kurs/moduler/leksjoner
  html/  python/  powershell/  unix/  python-server/  space-invaders/  fire-paa-rad/
    index.html        ← kursets egen forside
    lesson.js         ← liten "shim" som setter kurs-id og laster ../shared/suite.js
    main.css          ← kursets eget utseende (uendret fra originalen)
    modul*-*.html     ← leksjonene
```

Hver leksjonsside laster `lesson.js`, som setter `window.SUITE_COURSE`
(og evt. fasit-passord) og deretter laster den felles motoren i
`shared/suite.js`. Motoren tilbyr de samme globale funksjonene som de gamle
kursene brukte (`saveChecklistProgress`, `initLesson`, `checkPassword` …), så
selve leksjonssidene trengte minimale endringer.

## «Finn og fiks feilen» (feilrettingsmodellen)

Kurset `finn-feilen/` lærer konsepter ved at eleven **finner og fikser feil** i
koden: hvert konsept (if-test, løkker, funksjoner, arrays, objekter, DOM,
hendelser, skjemaer, timer, konsoll, CSS) har **10 feilrettingsoppgaver + en
boss**, og helt til slutt kommer **kodeoppgaver** (Kalkulator, Karakterark,
Quiz). Poeng-låsingen sørger for at konseptene øves før kodeoppgavene åpnes.

Hver oppgave har en **«📋 Kopier koden til VSCode»**-knapp (øverst til venstre)
som kopierer hele den rene oppgavekoden til utklippstavlen, så eleven kan lime
den inn i VSCode, finne og fikse feilen der, og teste i nettleseren.

Oppgavene er importert fra `HTML-kodeutordringer/` (uendret innhold) og fikk en
liten suite-bunntekst for fremgang. Verktøy (kjør på nytt ved behov):
- `node import-challenges.js` — (re)importerer utfordringene inn i `finn-feilen/`.
- `node build-checklists.js` — regenererer `shared/checklists.js` til lærerrapporten.

Se `AUDIT-finn-og-fiks.md` for full gjennomgang og videre anbefalinger.

### Python-varianten (`python-feilen/`)

Samme «finn og fiks»-modell for **Python**, men siden Python ikke kjører i
nettleseren, gjøres oppgavene i **terminalen**: hver side viser buggy kode +
forventet terminal-utskrift og en **«📋 Kopier Python-koden»**-knapp. Eleven
limer koden inn i en `.py`-fil i VSCode, kjører `python oppgave.py`, leser
feilmeldingen, retter feilen og kjører på nytt. 8 konsepter (print, variabler,
strenger, input, if-test, løkker, lister, funksjoner) × 10 oppgaver + boss = 88
oppgaver, etterfulgt av en **«Kodeoppgaver (prosjekter)»**-modul der elevene
bygger egne programmer i terminalen (Tallspillet, Karakterkalkulator, Quiz) —
akkurat som kodeoppgavene på slutten av HTML/JS-kurset.

Sidene er **autogenerert** fra datafiler:
- `python-feilen/data/<konsept>.js` — innholdet (buggy kode, feil, hint, forventet utskrift).
- `node build-python-challenges.js` — genererer HTML-sidene fra dataene.
- Kjør `build-checklists.js` etterpå hvis du endrer oppgavene.

## Progresjon (poeng låser opp neste modul)

Alle kursene bruker samme modell som Python-kurset: Modul 0 er alltid åpen, og
modul N låses opp når du har nok **poeng** (fullførte leksjoner) fra forrige
modul. Terskelen er `ceil(antall leksjoner i forrige modul × 0,6)` — du trenger
altså ikke fullføre alt for å gå videre. Låste moduler gråes ut og viser en
poeng-stolpe. Logikken ligger i `shared/progression.js` (Python-kursets egen
forside bruker sin innebygde, identiske variant).

## Fremgang og innlogging

- Fullført leksjon lagres i `localStorage` under nøkkelen `suite_progress`
  som ett nestet objekt: `{ "python": { "modul1_variabler": true }, ... }`.
- I tillegg speiles fremgangen til hvert kurs' opprinnelige nøkkelformat, slik
  at kursenes egne forsider viser status uten endringer.
- **Uten innlogging** fungerer alt — fremgangen ligger da kun i nettleseren.
- **Med innlogging** synkroniseres `suite_progress` mot et Google Regneark via
  Apps Script. Sammenslåing følger «fullført vinner alltid».

## Sette opp skylagring (valgfritt)

1. Lag et nytt Google Regneark på <https://sheets.google.com>.
2. Gi fanen navnet **`Fremgang`** og skriv overskrifter i rad 1:
   `A: Navn | B: Passord | C: Fremgang | D: Sist oppdatert`.
3. **Utvidelser → Apps Script**, lim inn hele `apps-script.gs`.
4. **Distribuer → Ny distribusjon → Nettapp**: «Kjør som: Meg»,
   «Hvem har tilgang: Alle». Kopier URL-en.
5. Lim URL-en inn i `shared/config.js` under `appsScriptUrl`, og sett
   `enableCloudSync: true`.

> Passord lagres i klartekst — greit for skolebruk, ikke for sensitiv info.
> En fersk distribusjon med et tomt `Fremgang`-ark anbefales for v2.

## Lærer: elevrapport (`admin.html`)

`v2/admin.html` lar deg hente en elevs fulle fremgang og laste den ned som en
rapport (HTML, tekst eller utskrift/PDF). Rapporten lister **alle læringsmålene
eleven har krysset av** (utsagnene nederst i hver leksjon), gruppert pr. kurs og
modul, pluss hva som gjenstår — tenkt brukt til å lage tilpassede vurderinger.

Oppsett:
1. I `apps-script.gs`, sett `ADMIN_KEY` til en hemmelig lærer-nøkkel og
   **distribuer på nytt** (Distribuer → Administrer distribusjoner → rediger →
   ny versjon).
2. Åpne `admin.html`, skriv inn samme nøkkel, og hent elevlisten. Velg en elev
   og trykk «Lag rapport».

Detaljer:
- Admin-siden bruker egne endepunkter (`admin_list`, `admin_get`) som krever
  lærer-nøkkelen — ikke elevens passord.
- Utsagnene hentes fra `shared/checklists.js`, som er **autogenerert** fra
  leksjonene av `build-checklists.js`. Endrer du sjekklistene, kjør på nytt:
  `node build-checklists.js`.
- Siden skyen bare lagrer fullføring pr. leksjon, viser rapporten utsagnene for
  de **fullførte** leksjonene (der alle punkter er krysset av).

## Fasit-passord (for lærer)

Kurs med låst fasit bruker faste passord (satt i hvert kurs' `lesson.js`):
PowerShell `ps123`, Python fullstack `srv123`, Space Invaders `inv123`,
Unix `bash123`. HTML-kurset bruker egne passord per leksjon (som i originalen).
