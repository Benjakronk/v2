# Audit: «finn og fiks feilen»-modellen + tilpasning av kursene

## 1. Hva elevene likte (audit av HTML-kodeutordringer)

Mappa `HTML-kodeutordringer/` inneholder ferdige kodeutfordringer som
følger en tydelig, gjennomført modell:

- **Ett konsept = én mappe** (If-test, Løkker, Funksjoner, Arrays, Objekt,
  DOM, Hendelser, Skjemaer, Timer, Konsoll, CSS og variabler).
- **10 «finn og fiks feilen»-oppgaver per konsept** (f.eks. `vilkår-01.html`
  … `vilkår-10.html`) + **én boss** (`-11-boss.html`) + en **FASIT/lærerveiledning**.
- Hver oppgave er en **selvstendig HTML-side** med:
  - en oppgaveboks som forklarer scenariet, **selve feilen**, og et hint (💡),
  - et **fungerende eksempel** (✅) ved siden av et **ødelagt** (🔧) som eleven
    skal rette i kodeeditoren og teste i nettleseren.
  - Eksempel (If-test 01): koden bruker `=` i stedet for `==` i en `if`.
- **Andre format**: `fyll` (fyll inn), `gjett-output` (gjett resultatet),
  `koble` (koble sammen) — 10 av hver.
- **Prosjekter** (`prosjekt-kalkulator`, `prosjekt-karakterark`, `prosjekt-quiz`):
  steg-for-steg-kodeoppgaver (OVERSIKT + 30 steg) — dette er **kodeoppgavene**
  som kommer etter at konseptene er øvd inn.

**Konklusjon:** Materialet realiserer allerede modellen målet ber om —
«konsepter læres ved å finne og fikse feil i minst 10 oppgaver før en
kodeoppgave». Det manglet bare å bli en del av suiten med navigasjon og
fremgangssporing.

## 2. Hva som er gjort — nytt kurs «Finn og fiks feilen»

`v2/finn-feilen/` er et nytt suite-kurs bygget på de eksisterende utfordringene:

- **11 konseptmoduler**, hver med **10 feilrettingsoppgaver + 1 boss** (121 filer),
  importert som de er (samme oppgaver, samme dark-tema elevene kjenner).
- Hver oppgave fikk en liten **suite-bunntekst**: en avkrysning «Jeg fant og
  fikset feilen i «…»» som lagrer fremgang og **mater lærerrapporten** (admin.html).
- En **avsluttende modul «Kodeoppgaver (prosjekter)»** med tre kodeoppgaver
  (Kalkulator, Karakterark, Quiz) — kommer *etter* konseptmodulene.
- **Poeng låser opp neste modul** (samme `progression.js` som resten av suiten):
  man må gjøre brorparten av feilrettingsoppgavene før kodeoppgavene åpnes →
  modellen «minst 10 finn-og-fiks-oppgaver før en kodeoppgave» er bygget inn.
- Lagt inn i `shared/courses.js`, vises på landingssiden og i profilen.

Verktøy som ble laget (kan kjøres på nytt):
- `import-challenges.js` — importerer/oppdaterer utfordringene fra kildemappa.
- `build-checklists.js` — regenererer `shared/checklists.js` (nå 301 leksjoner).

## 3. «Én ting per leksjon» i grunnkursene

Gjennomgang av grunnkursene viser at de **stort sett allerede** følger
ett-konsept-per-leksjon, og at de kombinerer konsepter på et bevisst punkt:

| Kurs | Status | Kommentar |
|------|--------|-----------|
| Grunnleggende | Ett konsept per leksjon | Unntak: `modul1_les3` (operatorer **og** inn/ut-data) og `modul5_les1` (tenkemåter **og** verktøy) bunter to ting — kandidater for splitt. |
| Python | Ett konsept per leksjon | `modul2_kombinert` er det bevisste «kombiner»-punktet. |
| HTML/CSS/JS | Ett konsept per leksjon | `modul3_prosjekt` / `modul4_spill` kombinerer. |
| PowerShell / Unix | Ett konsept per leksjon | Mini-prosjektet i modul 5 kombinerer. |

**Tiltak gjort:**
- Hvert grunnkurs har fått en henvisning til «Finn og fiks feilen» på forsiden,
  slik at elevene øver konseptene ved feilretting før de gjør større kodeoppgaver.
- Den buntede Grunnleggende-leksjonen «Operatorer, uttrykk og inn/ut-data» er
  **splittet** i to én-konsept-leksjoner: «Operatorer og uttrykk» (`modul1_les3`)
  og «Inn- og ut-data» (`modul1_les4_io`).

**Anbefalt videre (ikke gjort ennå):** splitte `modul5_les1` («Tenkemåter og
verktøy») i to, og evt. importere «Andre format» (fyll/gjett-output/koble) og
Spillpanelet som ekstra øving.
