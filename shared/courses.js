// ============================================================
// courses.js — manifest over alle kurs i suiten
// Driver landingssiden, profilsiden og fremgangsberegning.
// Hvert kurs: id, navn, mappe, ikon, farger, nivå/spor og moduler.
// Leksjons-id-ene må stemme med window.LESSON_ID / initLesson(...) i sidene.
// ============================================================

window.SUITE_COURSES = [
    {
        id: 'grunnleggende', name: 'Grunnleggende programmering', folder: 'grunnleggende',
        icon: '🧩', level: 'Start her', track: 'Grunnkurs',
        primary: '#dd6b20', secondary: '#9c4221', accent: '#f6ad37',
        blurb: 'Forstå hva programmering er, og lær ordene du trenger for å snakke om kode. Ingen koding — bare begrepene. Du ender opp med din egen ordbok.',
        modules: [
            { title: 'Hva er programmering?', lessons: [
                { id: 'modul0_les1_datamaskin', t: 'Datamaskinen og programmet', f: 'modul0-leksjon1.html' },
                { id: 'modul0_les2_kode', t: 'Kode og programmeringsspråk', f: 'modul0-leksjon2.html' },
                { id: 'modul0_les3_algoritme', t: 'Algoritmer — oppskrifter for maskinen', f: 'modul0-leksjon3.html' },
            ]},
            { title: 'Data og variabler', lessons: [
                { id: 'modul1_les1_variabel', t: 'Variabler og verdier', f: 'modul1-leksjon1.html' },
                { id: 'modul1_les2_datatyper', t: 'Datatyper', f: 'modul1-leksjon2.html' },
                { id: 'modul1_les3_operatorer', t: 'Operatorer og uttrykk', f: 'modul1-leksjon3.html' },
                { id: 'modul1_les4_io', t: 'Inn- og ut-data', f: 'modul1-leksjon4.html' },
            ]},
            { title: 'Styre programflyten', lessons: [
                { id: 'modul2_les1_betingelser', t: 'Betingelser og valg', f: 'modul2-leksjon1.html' },
                { id: 'modul2_les2_lokker', t: 'Løkker', f: 'modul2-leksjon2.html' },
                { id: 'modul2_les3_funksjoner', t: 'Funksjoner', f: 'modul2-leksjon3.html' },
            ]},
            { title: 'Strukturere data', lessons: [
                { id: 'modul3_les1_lister', t: 'Lister og samlinger', f: 'modul3-leksjon1.html' },
                { id: 'modul3_les2_objekter', t: 'Nøkkel og verdi (objekter)', f: 'modul3-leksjon2.html' },
            ]},
            { title: 'Hvordan kode blir til handling', lessons: [
                { id: 'modul4_les1_feil', t: 'Feil og feilsøking', f: 'modul4-leksjon1.html' },
                { id: 'modul4_les2_kjoring', t: 'Kompilator, tolk og kjøring', f: 'modul4-leksjon2.html' },
            ]},
            { title: 'Tenke som en programmerer', lessons: [
                { id: 'modul5_les1_tenke', t: 'Tenkemåter og verktøy', f: 'modul5-leksjon1.html' },
                { id: 'modul5_les2_ordbok', t: 'Ordboken — alle ordene samlet', f: 'modul5-leksjon2.html' },
            ]},
        ],
    },
    {
        id: 'html', name: 'HTML, CSS & JavaScript', folder: 'html',
        icon: '🌐', level: 'Nybegynner', track: 'Grunnkurs',
        primary: '#667eea', secondary: '#764ba2', accent: '#3498db',
        blurb: 'Bygg dine egne nettsider fra bunnen av — struktur med HTML, stil med CSS og liv med JavaScript.',
        modules: [
            { title: 'Kom i gang', lessons: [
                { id: 'modul0_leksjon1', t: 'Visual Studio Code og arbeidsområde', f: 'modul0-leksjon1.html' },
                { id: 'modul0_leksjon2', t: 'Filer, mapper og organisering', f: 'modul0-leksjon2.html' },
                { id: 'modul0_leksjon3', t: 'Hvordan nettsider fungerer', f: 'modul0-leksjon3.html' },
                { id: 'modul0_leksjon4', t: 'Grunnleggende feilsøking', f: 'modul0-leksjon4.html' },
                { id: 'modul0_leksjon5', t: 'Avansert feilsøking og beste praksis', f: 'modul0-leksjon5.html' },
            ]},
            { title: 'Grunnleggende HTML', lessons: [
                { id: 'modul1_grunnleggende', t: 'HTML-struktur', f: 'modul1-grunnleggende.html' },
                { id: 'modul1_kommentarer', t: 'Kodekommentarer', f: 'modul1-kommentarer.html' },
                { id: 'modul1_bilder', t: 'Bilder og multimedia', f: 'modul1-bilder.html' },
                { id: 'modul1_navigasjon', t: 'Flersidig nettsted og navigasjon', f: 'modul1-navigasjon.html' },
                { id: 'modul1_tabeller', t: 'Tabeller og avanserte skjemaer', f: 'modul1-tabeller.html' },
            ]},
            { title: 'CSS og design', lessons: [
                { id: 'modul2_css_intro', t: 'CSS-introduksjon og syntaks', f: 'modul2-css-intro.html' },
                { id: 'modul2_selektorer', t: 'Selektorer og farger', f: 'modul2-selektorer.html' },
                { id: 'modul2_layout', t: 'Box Model og layout', f: 'modul2-layout.html' },
                { id: 'modul2_responsive', t: 'Responsivt design', f: 'modul2-responsive.html' },
            ]},
            { title: 'JavaScript', lessons: [
                { id: 'modul3_js_intro', t: 'JavaScript grunnleggende', f: 'modul3-js-intro.html' },
                { id: 'modul3_dom', t: 'DOM-manipulering', f: 'modul3-dom.html' },
                { id: 'modul3_events', t: 'Events og interaksjon', f: 'modul3-events.html' },
                { id: 'modul3_prosjekt', t: 'Interaktive prosjekter', f: 'modul3-prosjekt.html' },
            ]},
            { title: 'Animasjon og interaktivitet', lessons: [
                { id: 'modul4_flexbox', t: 'Flexbox og Grid Layout', f: 'modul4-flexbox.html' },
                { id: 'modul4_animasjoner', t: 'CSS-animasjoner og overganger', f: 'modul4-animasjoner.html' },
                { id: 'modul4_tastatur', t: 'Tastatur og avanserte events', f: 'modul4-tastatur.html' },
                { id: 'modul4_spill', t: 'Enkelt spill med JavaScript', f: 'modul4-spill.html' },
            ]},
            { title: 'API-er og avanserte teknikker', lessons: [
                { id: 'modul5_api_intro', t: 'API-er og HTTP-forespørsler', f: 'modul5-api-intro.html' },
                { id: 'modul5_async_js', t: 'Asynkron JavaScript', f: 'modul5-async-js.html' },
                { id: 'modul5_data_processing', t: 'Databehandling og søk', f: 'modul5-data-processing.html' },
                { id: 'modul5_local_storage', t: 'Lokal lagring og brukerinnstillinger', f: 'modul5-local-storage.html' },
                { id: 'modul5_api_app', t: 'Komplett API-integrert applikasjon', f: 'modul5-api-app.html' },
            ]},
        ],
    },
    {
        id: 'python', name: 'Python', folder: 'python',
        icon: '🐍', level: 'Nybegynner', track: 'Grunnkurs',
        primary: '#2a6496', secondary: '#1c3a6e', accent: '#ffc107',
        blurb: 'Lær å programmere med Python — kjør koden rett i nettleseren mens du lærer variabler, løkker og funksjoner.',
        modules: [
            { title: 'Kom i gang', lessons: [
                { id: 'modul0_oppsett', t: 'Python og VSCode på Windows', f: 'modul0-oppsett.html' },
                { id: 'modul0_terminal', t: 'Terminalen på Windows', f: 'modul0-terminal.html' },
                { id: 'modul0_foerste_program', t: 'Ditt første Python-program', f: 'modul0-foerste-program.html' },
            ]},
            { title: 'Python grunnleggende', lessons: [
                { id: 'modul1_variabler', t: 'Variabler og datatyper', f: 'modul1-variabler.html' },
                { id: 'modul1_print_input', t: 'Print og input', f: 'modul1-print-input.html' },
                { id: 'modul1_strenger', t: 'Tekststrenger', f: 'modul1-strenger.html' },
                { id: 'modul1_tall', t: 'Tall og regning', f: 'modul1-tall.html' },
                { id: 'modul1_kommentarer', t: 'Kommentarer og kodestil', f: 'modul1-kommentarer.html' },
            ]},
            { title: 'Kontrollflyt', lessons: [
                { id: 'modul2_if', t: 'If, elif og else', f: 'modul2-if.html' },
                { id: 'modul2_while', t: 'While-løkker', f: 'modul2-while.html' },
                { id: 'modul2_for', t: 'For-løkker', f: 'modul2-for.html' },
                { id: 'modul2_kombinert', t: 'Løkker og betingelser', f: 'modul2-kombinert.html' },
            ]},
            { title: 'Funksjoner', lessons: [
                { id: 'modul3_funksjoner', t: 'Hva er en funksjon?', f: 'modul3-funksjoner.html' },
                { id: 'modul3_parametere', t: 'Parametere og argumenter', f: 'modul3-parametere.html' },
                { id: 'modul3_return', t: 'Returverdier', f: 'modul3-return.html' },
                { id: 'modul3_innebygde', t: 'Innebygde funksjoner', f: 'modul3-innebygde.html' },
            ]},
            { title: 'Lister og ordbøker', lessons: [
                { id: 'modul4_lister', t: 'Lister', f: 'modul4-lister.html' },
                { id: 'modul4_liste_metoder', t: 'Listemetoder', f: 'modul4-liste-metoder.html' },
                { id: 'modul4_ordboker', t: 'Ordbøker', f: 'modul4-ordboker.html' },
                { id: 'modul4_loekker_data', t: 'Løkker med datastrukturer', f: 'modul4-loekker-data.html' },
            ]},
            { title: 'Filer og moduler', lessons: [
                { id: 'modul5_les_filer', t: 'Lese filer', f: 'modul5-les-filer.html' },
                { id: 'modul5_skriv_filer', t: 'Skrive til filer', f: 'modul5-skriv-filer.html' },
                { id: 'modul5_feilhandtering', t: 'Feilhåndtering', f: 'modul5-feilhandtering.html' },
                { id: 'modul5_moduler', t: 'Nyttige moduler', f: 'modul5-moduler.html' },
            ]},
        ],
    },
    {
        id: 'powershell', name: 'PowerShell', folder: 'powershell',
        icon: '⚡', level: 'Nybegynner', track: 'Grunnkurs',
        primary: '#2b5cad', secondary: '#012456', accent: '#3498db',
        blurb: 'Bli trygg i terminalen på Windows. Naviger, behandle filer og skriv dine første automatiseringsskript.',
        modules: [
            { title: 'Kom i gang', lessons: [
                { id: 'modul0_les1_intro', t: 'Hva er PowerShell?', f: 'modul0-leksjon1.html' },
                { id: 'modul0_les2_vinduet', t: 'Bli kjent med vinduet', f: 'modul0-leksjon2.html' },
                { id: 'modul0_les3_hjelp', t: 'Få hjelp selv (Get-Help)', f: 'modul0-leksjon3.html' },
            ]},
            { title: 'Navigere', lessons: [
                { id: 'modul1_les1_hvor', t: 'Hvor er jeg? (cd, pwd)', f: 'modul1-leksjon1.html' },
                { id: 'modul1_les2_liste', t: 'Liste innhold (Get-ChildItem)', f: 'modul1-leksjon2.html' },
                { id: 'modul1_les3_stier', t: 'Stier i praksis', f: 'modul1-leksjon3.html' },
            ]},
            { title: 'Filer og mapper', lessons: [
                { id: 'modul2_les1_opprette', t: 'Opprette filer og mapper', f: 'modul2-leksjon1.html' },
                { id: 'modul2_les2_kopiere', t: 'Kopiere, flytte og gi nytt navn', f: 'modul2-leksjon2.html' },
                { id: 'modul2_les3_slette', t: 'Slette trygt', f: 'modul2-leksjon3.html' },
                { id: 'modul2_les4_innhold', t: 'Lese og skrive innhold', f: 'modul2-leksjon4.html' },
            ]},
            { title: 'Pipeline og objekter', lessons: [
                { id: 'modul3_les1_pipeline', t: 'Alt er objekter (pipelinen)', f: 'modul3-leksjon1.html' },
                { id: 'modul3_les2_where', t: 'Filtrere med Where-Object', f: 'modul3-leksjon2.html' },
                { id: 'modul3_les3_select', t: 'Velge og sortere', f: 'modul3-leksjon3.html' },
                { id: 'modul3_les4_foreach', t: 'Iterere med ForEach-Object', f: 'modul3-leksjon4.html' },
            ]},
            { title: 'Variabler og scripting', lessons: [
                { id: 'modul4_les1_variabler', t: 'Variabler og typer', f: 'modul4-leksjon1.html' },
                { id: 'modul4_les2_strenger', t: 'Strenger og formattering', f: 'modul4-leksjon2.html' },
                { id: 'modul4_les3_if', t: 'If/else og sammenligning', f: 'modul4-leksjon3.html' },
                { id: 'modul4_les4_lokker', t: 'Løkker (foreach, for, while)', f: 'modul4-leksjon4.html' },
                { id: 'modul4_les5_skript', t: 'Lage og kjøre .ps1-skript', f: 'modul4-leksjon5.html' },
            ]},
            { title: 'Praktisk hverdagsbruk', lessons: [
                { id: 'modul5_les1_select-string', t: 'Søke i filer (Select-String)', f: 'modul5-leksjon1.html' },
                { id: 'modul5_les2_prosesser', t: 'Prosesser og tjenester', f: 'modul5-leksjon2.html' },
                { id: 'modul5_les3_system', t: 'System og nettverk', f: 'modul5-leksjon3.html' },
                { id: 'modul5_les4_prosjekt', t: 'Mini-prosjekt: opprydningsskript', f: 'modul5-leksjon4.html' },
            ]},
        ],
    },
    {
        id: 'unix', name: 'Unix-terminalen (bash)', folder: 'unix',
        icon: '🐧', level: 'Nybegynner', track: 'Grunnkurs',
        primary: '#3a7a3a', secondary: '#1d1f21', accent: '#5fbe5f',
        blurb: 'Mestre terminalen på Linux og macOS med bash — fra navigasjon til egne shell-skript.',
        modules: [
            { title: 'Kom i gang', lessons: [
                { id: 'modul0_les1_intro', t: 'Hva er terminalen og skallet?', f: 'modul0-leksjon1.html' },
                { id: 'modul0_les2_vinduet', t: 'Bli kjent med vinduet', f: 'modul0-leksjon2.html' },
                { id: 'modul0_les3_hjelp', t: 'Få hjelp selv (man, --help, tldr)', f: 'modul0-leksjon3.html' },
            ]},
            { title: 'Navigere', lessons: [
                { id: 'modul1_les1_hvor', t: 'Hvor er jeg? (pwd, cd)', f: 'modul1-leksjon1.html' },
                { id: 'modul1_les2_liste', t: 'Liste innhold (ls)', f: 'modul1-leksjon2.html' },
                { id: 'modul1_les3_stier', t: 'Stier i praksis', f: 'modul1-leksjon3.html' },
            ]},
            { title: 'Filer og mapper', lessons: [
                { id: 'modul2_les1_opprette', t: 'Opprette filer og mapper', f: 'modul2-leksjon1.html' },
                { id: 'modul2_les2_kopiere', t: 'Kopiere, flytte og gi nytt navn', f: 'modul2-leksjon2.html' },
                { id: 'modul2_les3_slette', t: 'Slette trygt', f: 'modul2-leksjon3.html' },
                { id: 'modul2_les4_innhold', t: 'Lese og skrive innhold', f: 'modul2-leksjon4.html' },
            ]},
            { title: 'Pipeline og tekststrømmer', lessons: [
                { id: 'modul3_les1_pipeline', t: 'Alt er tekst (pipelinen)', f: 'modul3-leksjon1.html' },
                { id: 'modul3_les2_where', t: 'Filtrere med grep', f: 'modul3-leksjon2.html' },
                { id: 'modul3_les3_select', t: 'Velge og sortere', f: 'modul3-leksjon3.html' },
                { id: 'modul3_les4_foreach', t: 'Iterere (xargs, while)', f: 'modul3-leksjon4.html' },
            ]},
            { title: 'Variabler og scripting', lessons: [
                { id: 'modul4_les1_variabler', t: 'Variabler', f: 'modul4-leksjon1.html' },
                { id: 'modul4_les2_strenger', t: 'Strenger og formattering', f: 'modul4-leksjon2.html' },
                { id: 'modul4_les3_if', t: 'If/else og sammenligning', f: 'modul4-leksjon3.html' },
                { id: 'modul4_les4_lokker', t: 'Løkker (for, while, until)', f: 'modul4-leksjon4.html' },
                { id: 'modul4_les5_skript', t: 'Lage og kjøre .sh-skript', f: 'modul4-leksjon5.html' },
            ]},
            { title: 'Praktisk hverdagsbruk', lessons: [
                { id: 'modul5_les1_select-string', t: 'Søke i filer (grep, find)', f: 'modul5-leksjon1.html' },
                { id: 'modul5_les2_prosesser', t: 'Prosesser og jobber', f: 'modul5-leksjon2.html' },
                { id: 'modul5_les3_system', t: 'System og nettverk', f: 'modul5-leksjon3.html' },
                { id: 'modul5_les4_prosjekt', t: 'Mini-prosjekt: rydd-skole.sh', f: 'modul5-leksjon4.html' },
            ]},
        ],
    },
    {
        id: 'python-server', name: 'Python fullstack (Flask + SQLite)', folder: 'python-server',
        icon: '🗄️', level: 'Viderekommen', track: 'Viderekommen',
        primary: '#0d8847', secondary: '#064d28', accent: '#16a085',
        blurb: 'Bygg en ekte backend med Flask og SQLite, og en frontend som snakker med den over HTTP. Sluttprosjekt: «Skapet mitt».',
        modules: [
            { title: 'Oppsett', lessons: [
                { id: 'modul0_les1_konsept', t: 'Hva er en server og en database?', f: 'modul0-leksjon1.html' },
                { id: 'modul0_les2_oppsett', t: 'Sjekk Python og lag prosjektmappa', f: 'modul0-leksjon2.html' },
                { id: 'modul0_les3_venv', t: 'Virtuelt miljø (venv)', f: 'modul0-leksjon3.html' },
                { id: 'modul0_les4_pip', t: 'Installere Flask med pip', f: 'modul0-leksjon4.html' },
            ]},
            { title: 'Din første Flask-server', lessons: [
                { id: 'modul1_les1_hei', t: '«Hei verden» — første route', f: 'modul1-leksjon1.html' },
                { id: 'modul1_les2_http', t: 'Hvordan nettleseren snakker med serveren', f: 'modul1-leksjon2.html' },
                { id: 'modul1_les3_routes', t: 'Flere routes', f: 'modul1-leksjon3.html' },
                { id: 'modul1_les4_urlparam', t: 'URL-parametre', f: 'modul1-leksjon4.html' },
                { id: 'modul1_les5_query', t: 'Query-parametre', f: 'modul1-leksjon5.html' },
            ]},
            { title: 'JSON, frontend og CORS', lessons: [
                { id: 'modul2_les1_json', t: 'Returnere JSON', f: 'modul2-leksjon1.html' },
                { id: 'modul2_les2_frontend', t: 'Lag en separat frontend', f: 'modul2-leksjon2.html' },
                { id: 'modul2_les3_corsfeil', t: 'Møt CORS-feilen', f: 'modul2-leksjon3.html' },
                { id: 'modul2_les4_corsfix', t: 'Fiks CORS med flask-cors', f: 'modul2-leksjon4.html' },
                { id: 'modul2_les5_fetch', t: 'fetch() henter og viser data', f: 'modul2-leksjon5.html' },
            ]},
            { title: 'SQLite', lessons: [
                { id: 'modul3_les1_sql', t: 'Hva er SQL?', f: 'modul3-leksjon1.html' },
                { id: 'modul3_les2_create', t: 'Opprette database og tabell', f: 'modul3-leksjon2.html' },
                { id: 'modul3_les3_insert', t: 'INSERT — legg inn data', f: 'modul3-leksjon3.html' },
                { id: 'modul3_les4_select', t: 'SELECT — hent data', f: 'modul3-leksjon4.html' },
                { id: 'modul3_les5_where', t: 'WHERE og ORDER BY', f: 'modul3-leksjon5.html' },
                { id: 'modul3_les6_trygg', t: 'UPDATE, DELETE og SQL-injection', f: 'modul3-leksjon6.html' },
            ]},
            { title: 'Skapet-API', lessons: [
                { id: 'modul4_les1_plan', t: 'Planlegg API-en', f: 'modul4-leksjon1.html' },
                { id: 'modul4_les2_koble', t: 'Koble Flask til SQLite', f: 'modul4-leksjon2.html' },
                { id: 'modul4_les3_getall', t: 'GET /ting — hent alle', f: 'modul4-leksjon3.html' },
                { id: 'modul4_les4_post', t: 'POST /ting — legg til', f: 'modul4-leksjon4.html' },
                { id: 'modul4_les5_iden', t: 'GET og DELETE pr. id', f: 'modul4-leksjon5.html' },
                { id: 'modul4_les6_feil', t: 'Feilhåndtering og statuskoder', f: 'modul4-leksjon6.html' },
            ]},
            { title: 'Frontend for Skapet', lessons: [
                { id: 'modul5_les1_skjelett', t: 'HTML-skjelett', f: 'modul5-leksjon1.html' },
                { id: 'modul5_les2_fetchget', t: 'fetch GET — vis alle ting', f: 'modul5-leksjon2.html' },
                { id: 'modul5_les3_fetchpost', t: 'fetch POST — legg til via skjema', f: 'modul5-leksjon3.html' },
                { id: 'modul5_les4_fetchdel', t: 'fetch DELETE — slettknapp', f: 'modul5-leksjon4.html' },
                { id: 'modul5_les5_polish', t: 'Polér: tomt skap, feil, lasting', f: 'modul5-leksjon5.html' },
            ]},
            { title: 'Sluttprosjekt', lessons: [
                { id: 'modul6_les1_filter', t: 'Filtrere og sortere', f: 'modul6-leksjon1.html' },
                { id: 'modul6_les2_stil', t: 'Personaliser stilen', f: 'modul6-leksjon2.html' },
                { id: 'modul6_les3_readme', t: 'README og bruksanvisning', f: 'modul6-leksjon3.html' },
            ]},
        ],
    },
    {
        id: 'space-invaders', name: 'Space Invaders (spillutvikling)', folder: 'space-invaders',
        icon: '👾', level: 'Viderekommen', track: 'Viderekommen',
        primary: '#6b2cb8', secondary: '#0a0420', accent: '#d946ef',
        blurb: 'Bygg et komplett arkadespill med HTML5-canvas og JavaScript — og en topp-10-liste lagret på en Flask-backend.',
        modules: [
            { title: 'Kom i gang og canvas', lessons: [
                { id: 'modul0_les1_konsept', t: 'Hva skal vi bygge?', f: 'modul0-leksjon1.html' },
                { id: 'modul0_les2_oppsett', t: 'Mappestruktur og tomme filer', f: 'modul0-leksjon2.html' },
                { id: 'modul0_les3_lerret', t: 'Canvas og koordinatsystem', f: 'modul0-leksjon3.html' },
                { id: 'modul0_les4_loop', t: 'Animasjonsløkka', f: 'modul0-leksjon4.html' },
            ]},
            { title: 'Spilleren', lessons: [
                { id: 'modul1_les1_skip', t: 'Tegn skipet', f: 'modul1-leksjon1.html' },
                { id: 'modul1_les2_tastatur', t: 'Tastaturet', f: 'modul1-leksjon2.html' },
                { id: 'modul1_les3_bevegelse', t: 'Bevegelse', f: 'modul1-leksjon3.html' },
                { id: 'modul1_les4_skyte', t: 'Skyt kuler', f: 'modul1-leksjon4.html' },
                { id: 'modul1_les5_rensing', t: 'Rensing og cooldown', f: 'modul1-leksjon5.html' },
            ]},
            { title: 'Fiendene', lessons: [
                { id: 'modul2_les1_formasjon', t: 'Formasjon (5×10)', f: 'modul2-leksjon1.html' },
                { id: 'modul2_les2_bevegelse_fiender', t: 'Bevegelse og kanter', f: 'modul2-leksjon2.html' },
                { id: 'modul2_les3_kollisjon', t: 'Kollisjonsdeteksjon', f: 'modul2-leksjon3.html' },
                { id: 'modul2_les4_fiender_skyter', t: 'Fiender skyter', f: 'modul2-leksjon4.html' },
                { id: 'modul2_les5_treff_spiller', t: 'Treff på spilleren', f: 'modul2-leksjon5.html' },
            ]},
            { title: 'Bølger og spillopplevelse', lessons: [
                { id: 'modul3_les1_score', t: 'Poeng', f: 'modul3-leksjon1.html' },
                { id: 'modul3_les2_liv', t: 'Liv og game over', f: 'modul3-leksjon2.html' },
                { id: 'modul3_les3_bolger', t: 'Bølger', f: 'modul3-leksjon3.html' },
                { id: 'modul3_les4_skjermer', t: 'Start-, pause- og game-over-skjermer', f: 'modul3-leksjon4.html' },
                { id: 'modul3_les5_polish', t: 'Lyd og partikler', f: 'modul3-leksjon5.html' },
            ]},
            { title: 'Backend — Flask + SQLite', lessons: [
                { id: 'modul4_les1_server_oppsett', t: 'Server-oppsett', f: 'modul4-leksjon1.html' },
                { id: 'modul4_les2_db', t: 'Database og tabell', f: 'modul4-leksjon2.html' },
                { id: 'modul4_les3_post_score', t: 'POST /score', f: 'modul4-leksjon3.html' },
                { id: 'modul4_les4_get_topp10', t: 'GET /topp10', f: 'modul4-leksjon4.html' },
                { id: 'modul4_les5_cors_feil', t: 'CORS-feilen og fiksen', f: 'modul4-leksjon5.html' },
            ]},
            { title: 'Frontend mot API', lessons: [
                { id: 'modul5_les1_navn_input', t: 'Navn-input ved game over', f: 'modul5-leksjon1.html' },
                { id: 'modul5_les2_post_score', t: 'POST score med fetch', f: 'modul5-leksjon2.html' },
                { id: 'modul5_les3_vis_leaderboard', t: 'Vis topplisten', f: 'modul5-leksjon3.html' },
                { id: 'modul5_les4_polish', t: 'Polish: highlight, animasjon, feilhåndtering', f: 'modul5-leksjon4.html' },
            ]},
            { title: 'Sluttprosjekt', lessons: [
                { id: 'modul6_les1_egne_bolger', t: 'Egne bølger', f: 'modul6-leksjon1.html' },
                { id: 'modul6_les2_stil', t: 'Personaliser stilen', f: 'modul6-leksjon2.html' },
                { id: 'modul6_les3_readme', t: 'README og bruksanvisning', f: 'modul6-leksjon3.html' },
            ]},
        ],
    },
    {
        id: 'fire-paa-rad', name: 'Fire på rad (spillutvikling)', folder: 'fire-paa-rad',
        icon: '🔴', level: 'Viderekommen', track: 'Viderekommen',
        primary: '#2563eb', secondary: '#0a1f44', accent: '#dc2626',
        blurb: 'Bygg brettspillet «Fire på rad» fra bunnen av med ren JavaScript — rutenett, gravitasjon, vinnersjekk, to spillere, og til slutt en datamaskin-motstander (KI).',
        modules: [
            { title: 'Kom i gang', lessons: [
                { id: 'modul0_les1_konsept', t: 'Hva skal vi bygge?', f: 'modul0-leksjon1.html' },
                { id: 'modul0_les2_filer', t: 'Mappestruktur og de tre filene', f: 'modul0-leksjon2.html' },
                { id: 'modul0_les3_variabler', t: 'Variabler og console.log', f: 'modul0-leksjon3.html' },
                { id: 'modul0_les4_funksjoner', t: 'Funksjoner', f: 'modul0-leksjon4.html' },
            ]},
            { title: 'Brettet', lessons: [
                { id: 'modul1_les1_lister', t: 'Lister (arrays)', f: 'modul1-leksjon1.html' },
                { id: 'modul1_les2_rutenett', t: 'Et rutenett: liste i liste', f: 'modul1-leksjon2.html' },
                { id: 'modul1_les3_lokker', t: 'Løkker gjennom rutenettet', f: 'modul1-leksjon3.html' },
                { id: 'modul1_les4_html_brett', t: 'Bygg brettet med HTML og CSS', f: 'modul1-leksjon4.html' },
                { id: 'modul1_les5_tegn_brett', t: 'Tegn brettet fra datamodellen', f: 'modul1-leksjon5.html' },
            ]},
            { title: 'Å spille brikker', lessons: [
                { id: 'modul2_les1_klikk', t: 'Reager på klikk (events)', f: 'modul2-leksjon1.html' },
                { id: 'modul2_les2_kolonne', t: 'Hvilken kolonne ble klikket?', f: 'modul2-leksjon2.html' },
                { id: 'modul2_les3_gravitasjon', t: 'Gravitasjon: finn ledig rad', f: 'modul2-leksjon3.html' },
                { id: 'modul2_les4_bytt_tur', t: 'Bytt tur mellom spillerne', f: 'modul2-leksjon4.html' },
                { id: 'modul2_les5_oppdater', t: 'Sett alt sammen: gjør et trekk', f: 'modul2-leksjon5.html' },
            ]},
            { title: 'Vinnersjekken', lessons: [
                { id: 'modul3_les1_konsept_vinner', t: 'Hva betyr «fire på rad»?', f: 'modul3-leksjon1.html' },
                { id: 'modul3_les2_vannrett', t: 'Sjekk vannrett', f: 'modul3-leksjon2.html' },
                { id: 'modul3_les3_loddrett', t: 'Sjekk loddrett', f: 'modul3-leksjon3.html' },
                { id: 'modul3_les4_diagonal', t: 'Sjekk diagonalt', f: 'modul3-leksjon4.html' },
                { id: 'modul3_les5_samle', t: 'Samle alt + uavgjort + game over', f: 'modul3-leksjon5.html' },
            ]},
            { title: 'To spillere', lessons: [
                { id: 'modul4_les1_turvisning', t: 'Vis hvem sin tur det er', f: 'modul4-leksjon1.html' },
                { id: 'modul4_les2_marker_vinner', t: 'Marker de vinnende brikkene', f: 'modul4-leksjon2.html' },
                { id: 'modul4_les3_poengtavle', t: 'Poengtavle og «spill igjen»', f: 'modul4-leksjon3.html' },
                { id: 'modul4_les4_finpuss', t: 'Småfeil og finpuss', f: 'modul4-leksjon4.html' },
            ]},
            { title: 'Bygg en KI', lessons: [
                { id: 'modul5_les1_spillmodus', t: 'Spillmodus: 1 eller 2 spillere', f: 'modul5-leksjon1.html' },
                { id: 'modul5_les2_tilfeldig', t: 'Den enkleste KI-en: tilfeldig', f: 'modul5-leksjon2.html' },
                { id: 'modul5_les3_vinn', t: 'La KI-en vinne hvis den kan', f: 'modul5-leksjon3.html' },
                { id: 'modul5_les4_blokker', t: 'La KI-en blokkere deg', f: 'modul5-leksjon4.html' },
                { id: 'modul5_les5_fremover', t: 'Se ett trekk fremover', f: 'modul5-leksjon5.html' },
            ]},
            { title: 'Sluttprosjekt', lessons: [
                { id: 'modul6_les1_tema', t: 'Personaliser tema og stil', f: 'modul6-leksjon1.html' },
                { id: 'modul6_les2_vanskelighet', t: 'Vanskelighetsgrader for KI-en', f: 'modul6-leksjon2.html' },
                { id: 'modul6_les3_readme', t: 'README og del spillet', f: 'modul6-leksjon3.html' },
            ]},
        ],
    },
    {
        "id": "finn-feilen",
        "name": "Finn og fiks feilen",
        "folder": "finn-feilen",
        "icon": "🐞",
        "level": "Øving",
        "track": "Grunnkurs",
        "primary": "#f9a825",
        "secondary": "#c17900",
        "accent": "#ffd54f",
        "blurb": "Lær ved å jakte på feil i koden. Minst 10 feilrettings-oppgaver per konsept før du bygger et eget prosjekt — akkurat som kodeutfordringene elevene elsket.",
        "modules": [
            {
                "title": "Konsoll og utskrift",
                "lessons": [
                    {
                        "id": "konsoll_01",
                        "t": "Konsoll 01 – Åpne konsollen!",
                        "f": "konsoll-01.html"
                    },
                    {
                        "id": "konsoll_02",
                        "t": "Konsoll 02 – ReferenceError!",
                        "f": "konsoll-02.html"
                    },
                    {
                        "id": "konsoll_03",
                        "t": "Konsoll 03 – Funksjonen finnes ikke!",
                        "f": "konsoll-03.html"
                    },
                    {
                        "id": "konsoll_04",
                        "t": "Konsoll 04 – Cannot set properties of null!",
                        "f": "konsoll-04.html"
                    },
                    {
                        "id": "konsoll_05",
                        "t": "Konsoll 05 – Variabelen er ikke klar!",
                        "f": "konsoll-05.html"
                    },
                    {
                        "id": "konsoll_06",
                        "t": "Konsoll 06 – Ikke en funksjon!",
                        "f": "konsoll-06.html"
                    },
                    {
                        "id": "konsoll_07",
                        "t": "Konsoll 07 – Variabelen er innestengt!",
                        "f": "konsoll-07.html"
                    },
                    {
                        "id": "konsoll_08",
                        "t": "Konsoll 08 – To feil i konsollen!",
                        "f": "konsoll-08.html"
                    },
                    {
                        "id": "konsoll_09",
                        "t": "Konsoll 09 – Ingen feil, men feil svar!",
                        "f": "konsoll-09.html"
                    },
                    {
                        "id": "konsoll_10",
                        "t": "Konsoll 10 – Ikke en tekstmetode!",
                        "f": "konsoll-10.html"
                    },
                    {
                        "id": "konsoll_boss",
                        "t": "Konsoll 11 – BOSS: Tre feil!",
                        "f": "konsoll-boss.html"
                    }
                ]
            },
            {
                "title": "If-test og vilkår",
                "lessons": [
                    {
                        "id": "if_01",
                        "t": "Vilkår 01 – Feil sammenligningsoperator!",
                        "f": "if-01.html"
                    },
                    {
                        "id": "if_02",
                        "t": "Vilkår 02 – if og else er byttet om!",
                        "f": "if-02.html"
                    },
                    {
                        "id": "if_03",
                        "t": "Vilkår 03 – && eller ||?",
                        "f": "if-03.html"
                    },
                    {
                        "id": "if_04",
                        "t": "Vilkår 04 – else mangler!",
                        "f": "if-04.html"
                    },
                    {
                        "id": "if_05",
                        "t": "Vilkår 05 – Tall vs. tekst!",
                        "f": "if-05.html"
                    },
                    {
                        "id": "if_06",
                        "t": "Vilkår 06 – Feil retning på sammenlikning!",
                        "f": "if-06.html"
                    },
                    {
                        "id": "if_07",
                        "t": "Vilkår 07 – else if i feil rekkefølge!",
                        "f": "if-07.html"
                    },
                    {
                        "id": "if_08",
                        "t": "Vilkår 08 – Feil variabel sjekkes!",
                        "f": "if-08.html"
                    },
                    {
                        "id": "if_09",
                        "t": "Vilkår 09 – Logikken er snudd!",
                        "f": "if-09.html"
                    },
                    {
                        "id": "if_10",
                        "t": "Vilkår 10 – Klammeparenteser mangler!",
                        "f": "if-10.html"
                    },
                    {
                        "id": "if_boss",
                        "t": "Vilkår 11 – BOSS: Tre feil!",
                        "f": "if-boss.html"
                    }
                ]
            },
            {
                "title": "Løkker",
                "lessons": [
                    {
                        "id": "lokke_01",
                        "t": "Løkke 01 – Løkken starter feil!",
                        "f": "lokke-01.html"
                    },
                    {
                        "id": "lokke_02",
                        "t": "Løkke 02 – Løkken stopper for tidlig!",
                        "f": "lokke-02.html"
                    },
                    {
                        "id": "lokke_03",
                        "t": "Løkke 03 – Løkken hopper over tall!",
                        "f": "lokke-03.html"
                    },
                    {
                        "id": "lokke_04",
                        "t": "Løkke 04 – Bare ett element vises!",
                        "f": "lokke-04.html"
                    },
                    {
                        "id": "lokke_05",
                        "t": "Løkke 05 – Feil variabelnavn!",
                        "f": "lokke-05.html"
                    },
                    {
                        "id": "lokke_06",
                        "t": "Løkke 06 – Ikke alle vises!",
                        "f": "lokke-06.html"
                    },
                    {
                        "id": "lokke_07",
                        "t": "Løkke 07 – While-løkken teller ikke riktig!",
                        "f": "lokke-07.html"
                    },
                    {
                        "id": "lokke_08",
                        "t": "Løkke 08 – HTML-kode vises som tekst!",
                        "f": "lokke-08.html"
                    },
                    {
                        "id": "lokke_09",
                        "t": "Løkke 09 – Samme element gjentas!",
                        "f": "lokke-09.html"
                    },
                    {
                        "id": "lokke_10",
                        "t": "Løkke 10 – Resultatet vises på feil sted!",
                        "f": "lokke-10.html"
                    },
                    {
                        "id": "lokke_boss",
                        "t": "Løkke 11 – BOSS: Tre feil!",
                        "f": "lokke-boss.html"
                    }
                ]
            },
            {
                "title": "Funksjoner",
                "lessons": [
                    {
                        "id": "funksjon_01",
                        "t": "Funksjoner 01 – Feil navn i kallet!",
                        "f": "funksjon-01.html"
                    },
                    {
                        "id": "funksjon_02",
                        "t": "Funksjoner 02 – Funksjonen er tom!",
                        "f": "funksjon-02.html"
                    },
                    {
                        "id": "funksjon_03",
                        "t": "Funksjoner 03 – Parameteren brukes ikke!",
                        "f": "funksjon-03.html"
                    },
                    {
                        "id": "funksjon_04",
                        "t": "Funksjoner 04 – return mangler!",
                        "f": "funksjon-04.html"
                    },
                    {
                        "id": "funksjon_05",
                        "t": "Funksjoner 05 – Returverdien brukes ikke!",
                        "f": "funksjon-05.html"
                    },
                    {
                        "id": "funksjon_06",
                        "t": "Funksjoner 06 – Funksjonen finnes ikke!",
                        "f": "funksjon-06.html"
                    },
                    {
                        "id": "funksjon_07",
                        "t": "Funksjoner 07 – Feil element oppdateres!",
                        "f": "funksjon-07.html"
                    },
                    {
                        "id": "funksjon_08",
                        "t": "Funksjoner 08 – Feil antall argumenter!",
                        "f": "funksjon-08.html"
                    },
                    {
                        "id": "funksjon_09",
                        "t": "Funksjoner 09 – Feil verdi sendes inn!",
                        "f": "funksjon-09.html"
                    },
                    {
                        "id": "funksjon_10",
                        "t": "Funksjoner 10 – Funksjonen er ikke koblet til!",
                        "f": "funksjon-10.html"
                    },
                    {
                        "id": "funksjon_boss",
                        "t": "Funksjoner 11 – BOSS: Tre feil!",
                        "f": "funksjon-boss.html"
                    }
                ]
            },
            {
                "title": "Arrays (lister)",
                "lessons": [
                    {
                        "id": "array_01",
                        "t": "Arrays 01 – Feil parentes!",
                        "f": "array-01.html"
                    },
                    {
                        "id": "array_02",
                        "t": "Arrays 02 – length er stavet feil!",
                        "f": "array-02.html"
                    },
                    {
                        "id": "array_03",
                        "t": "Arrays 03 – Feil indeks!",
                        "f": "array-03.html"
                    },
                    {
                        "id": "array_04",
                        "t": "Arrays 04 – push er stavet feil!",
                        "f": "array-04.html"
                    },
                    {
                        "id": "array_05",
                        "t": "Arrays 05 – Bruker = i stedet for .push()!",
                        "f": "array-05.html"
                    },
                    {
                        "id": "array_06",
                        "t": "Arrays 06 – .pop() mangler!",
                        "f": "array-06.html"
                    },
                    {
                        "id": "array_07",
                        "t": "Arrays 07 – Feil array-navn i løkken!",
                        "f": "array-07.html"
                    },
                    {
                        "id": "array_08",
                        "t": "Arrays 08 – [i] mangler!",
                        "f": "array-08.html"
                    },
                    {
                        "id": "array_09",
                        "t": "Arrays 09 – Siste element!",
                        "f": "array-09.html"
                    },
                    {
                        "id": "array_10",
                        "t": "Arrays 10 – Push er i feil funksjon!",
                        "f": "array-10.html"
                    },
                    {
                        "id": "array_boss",
                        "t": "Arrays 11 – BOSS: Tre feil!",
                        "f": "array-boss.html"
                    }
                ]
            },
            {
                "title": "Objekter",
                "lessons": [
                    {
                        "id": "objekt_01",
                        "t": "Objekter 01 – Feil parentes!",
                        "f": "objekt-01.html"
                    },
                    {
                        "id": "objekt_02",
                        "t": "Objekter 02 – Feil egenskapsnavn!",
                        "f": "objekt-02.html"
                    },
                    {
                        "id": "objekt_03",
                        "t": "Objekter 03 – Egenskapen mangler!",
                        "f": "objekt-03.html"
                    },
                    {
                        "id": "objekt_04",
                        "t": "Objekter 04 – Feil syntaks for ny egenskap!",
                        "f": "objekt-04.html"
                    },
                    {
                        "id": "objekt_05",
                        "t": "Objekter 05 – this er feil!",
                        "f": "objekt-05.html"
                    },
                    {
                        "id": "objekt_06",
                        "t": "Objekter 06 – Feil objekt leses!",
                        "f": "objekt-06.html"
                    },
                    {
                        "id": "objekt_07",
                        "t": "Objekter 07 – Egenskapen oppdateres ikke!",
                        "f": "objekt-07.html"
                    },
                    {
                        "id": "objekt_08",
                        "t": "Objekter 08 – Feil indeks i array av objekter!",
                        "f": "objekt-08.html"
                    },
                    {
                        "id": "objekt_09",
                        "t": "Objekter 09 – Feil egenskapsnavn i funksjon!",
                        "f": "objekt-09.html"
                    },
                    {
                        "id": "objekt_10",
                        "t": "Objekter 10 – Object.keys() mangler!",
                        "f": "objekt-10.html"
                    },
                    {
                        "id": "objekt_boss",
                        "t": "Objekter 11 – BOSS: Tre feil!",
                        "f": "objekt-boss.html"
                    }
                ]
            },
            {
                "title": "DOM — endre siden",
                "lessons": [
                    {
                        "id": "dom_01",
                        "t": "DOM 01 – innerHTML stavet feil!",
                        "f": "dom-01.html"
                    },
                    {
                        "id": "dom_02",
                        "t": "DOM 02 – Ugyldig fargeverdi!",
                        "f": "dom-02.html"
                    },
                    {
                        "id": "dom_03",
                        "t": "DOM 03 – classList.add mangler argument!",
                        "f": "dom-03.html"
                    },
                    {
                        "id": "dom_04",
                        "t": "DOM 04 – classList.remove fjerner feil klasse!",
                        "f": "dom-04.html"
                    },
                    {
                        "id": "dom_05",
                        "t": "DOM 05 – Feil display-verdi!",
                        "f": "dom-05.html"
                    },
                    {
                        "id": "dom_06",
                        "t": "DOM 06 – textContent på feil element!",
                        "f": "dom-06.html"
                    },
                    {
                        "id": "dom_07",
                        "t": "DOM 07 – setAttribute feil attributtnavn!",
                        "f": "dom-07.html"
                    },
                    {
                        "id": "dom_08",
                        "t": "DOM 08 – classList.toggle stavet feil!",
                        "f": "dom-08.html"
                    },
                    {
                        "id": "dom_09",
                        "t": "DOM 09 – Koden kjører for tidlig!",
                        "f": "dom-09.html"
                    },
                    {
                        "id": "dom_10",
                        "t": "DOM 10 – fontSize mangler enhet!",
                        "f": "dom-10.html"
                    },
                    {
                        "id": "dom_boss",
                        "t": "DOM 11 – BOSS: Tre feil!",
                        "f": "dom-boss.html"
                    }
                ]
            },
            {
                "title": "Hendelser",
                "lessons": [
                    {
                        "id": "hendelse_01",
                        "t": "Hendelser 01 – Feil hendelsesnavn!",
                        "f": "hendelse-01.html"
                    },
                    {
                        "id": "hendelse_02",
                        "t": "Hendelser 02 – onmouseover mangler!",
                        "f": "hendelse-02.html"
                    },
                    {
                        "id": "hendelse_03",
                        "t": "Hendelser 03 – onmouseout kaller feil funksjon!",
                        "f": "hendelse-03.html"
                    },
                    {
                        "id": "hendelse_04",
                        "t": "Hendelser 04 – ondblclick mangler!",
                        "f": "hendelse-04.html"
                    },
                    {
                        "id": "hendelse_05",
                        "t": "Hendelser 05 – Knappen er deaktivert!",
                        "f": "hendelse-05.html"
                    },
                    {
                        "id": "hendelse_06",
                        "t": "Hendelser 06 – Feil tast sjekkes!",
                        "f": "hendelse-06.html"
                    },
                    {
                        "id": "hendelse_07",
                        "t": "Hendelser 07 – addEventListener feil navn!",
                        "f": "hendelse-07.html"
                    },
                    {
                        "id": "hendelse_08",
                        "t": "Hendelser 08 – En hendelse mangler!",
                        "f": "hendelse-08.html"
                    },
                    {
                        "id": "hendelse_09",
                        "t": "Hendelser 09 – Hendelsen er på feil element!",
                        "f": "hendelse-09.html"
                    },
                    {
                        "id": "hendelse_10",
                        "t": "Hendelser 10 – onchange mangler!",
                        "f": "hendelse-10.html"
                    },
                    {
                        "id": "hendelse_boss",
                        "t": "Hendelser 11 – BOSS: Tre feil!",
                        "f": "hendelse-boss.html"
                    }
                ]
            },
            {
                "title": "Skjemaer",
                "lessons": [
                    {
                        "id": "skjema_01",
                        "t": "Skjemaer 01 – .value mangler!",
                        "f": "skjema-01.html"
                    },
                    {
                        "id": "skjema_02",
                        "t": "Skjemaer 02 – Feil ID i .value!",
                        "f": "skjema-02.html"
                    },
                    {
                        "id": "skjema_03",
                        "t": "Skjemaer 03 – Tall leses som tekst!",
                        "f": "skjema-03.html"
                    },
                    {
                        "id": "skjema_04",
                        "t": "Skjemaer 04 – Tom input sjekkes ikke!",
                        "f": "skjema-04.html"
                    },
                    {
                        "id": "skjema_05",
                        "t": "Skjemaer 05 – Feil input-type!",
                        "f": "skjema-05.html"
                    },
                    {
                        "id": "skjema_06",
                        "t": "Skjemaer 06 – Feil ID på nedtrekksliste!",
                        "f": "skjema-06.html"
                    },
                    {
                        "id": "skjema_07",
                        "t": "Skjemaer 07 – .checked mangler!",
                        "f": "skjema-07.html"
                    },
                    {
                        "id": "skjema_08",
                        "t": "Skjemaer 08 – placeholder vs value!",
                        "f": "skjema-08.html"
                    },
                    {
                        "id": "skjema_09",
                        "t": "Skjemaer 09 – Feil ID kobler feil felt!",
                        "f": "skjema-09.html"
                    },
                    {
                        "id": "skjema_10",
                        "t": "Skjemaer 10 – Feltet tømmes ikke!",
                        "f": "skjema-10.html"
                    },
                    {
                        "id": "skjema_boss",
                        "t": "Skjemaer 11 – BOSS: Tre feil!",
                        "f": "skjema-boss.html"
                    }
                ]
            },
            {
                "title": "Timer og tid",
                "lessons": [
                    {
                        "id": "timer_01",
                        "t": "Timere 01 – Funksjonen kalles med en gang!",
                        "f": "timer-01.html"
                    },
                    {
                        "id": "timer_02",
                        "t": "Timere 02 – Feil tidsenhet!",
                        "f": "timer-02.html"
                    },
                    {
                        "id": "timer_03",
                        "t": "Timere 03 – clearTimeout feil variabel!",
                        "f": "timer-03.html"
                    },
                    {
                        "id": "timer_04",
                        "t": "Timere 04 – setInterval kaller funksjonen med en gang!",
                        "f": "timer-04.html"
                    },
                    {
                        "id": "timer_05",
                        "t": "Timere 05 – clearInterval mangler!",
                        "f": "timer-05.html"
                    },
                    {
                        "id": "timer_06",
                        "t": "Timere 06 – Interval-IDen lagres ikke!",
                        "f": "timer-06.html"
                    },
                    {
                        "id": "timer_07",
                        "t": "Timere 07 – Feil ID i clearInterval!",
                        "f": "timer-07.html"
                    },
                    {
                        "id": "timer_08",
                        "t": "Timere 08 – Alle timere kjører samtidig!",
                        "f": "timer-08.html"
                    },
                    {
                        "id": "timer_09",
                        "t": "Timere 09 – Negativ forsinkelse!",
                        "f": "timer-09.html"
                    },
                    {
                        "id": "timer_10",
                        "t": "Timere 10 – Telleren oppdateres ikke!",
                        "f": "timer-10.html"
                    },
                    {
                        "id": "timer_boss",
                        "t": "Timere 11 – BOSS: Tre feil!",
                        "f": "timer-boss.html"
                    }
                ]
            },
            {
                "title": "CSS og variabler",
                "lessons": [
                    {
                        "id": "css_01",
                        "t": "Oppgave 1 – Fiks knappen!",
                        "f": "css-01.html"
                    },
                    {
                        "id": "css_02",
                        "t": "Oppgave 2 – Teksten er for liten!",
                        "f": "css-02.html"
                    },
                    {
                        "id": "css_03",
                        "t": "Oppgave 3 – Stilen virker ikke!",
                        "f": "css-03.html"
                    },
                    {
                        "id": "css_04",
                        "t": "Oppgave 4 – Meldingen vises ikke!",
                        "f": "css-04.html"
                    },
                    {
                        "id": "css_05",
                        "t": "Oppgave 5 – Variabelen er tom!",
                        "f": "css-05.html"
                    },
                    {
                        "id": "css_06",
                        "t": "Oppgave 6 – Knappen gjør ingenting!",
                        "f": "css-06.html"
                    },
                    {
                        "id": "css_07",
                        "t": "Oppgave 7 – Kortet er usynlig!",
                        "f": "css-07.html"
                    },
                    {
                        "id": "css_08",
                        "t": "Oppgave 8 – Variabelen er ikke klar!",
                        "f": "css-08.html"
                    },
                    {
                        "id": "css_09",
                        "t": "Oppgave 9 – Feil CSS-egenskap!",
                        "f": "css-09.html"
                    },
                    {
                        "id": "css_10",
                        "t": "Oppgave 10 – Funksjonsnavnet er feil!",
                        "f": "css-10.html"
                    },
                    {
                        "id": "css_boss",
                        "t": "Oppgave 11 – BOSS: Tre feil!",
                        "f": "css-boss.html"
                    }
                ]
            },
            {
                "title": "Kodeoppgaver (prosjekter)",
                "lessons": [
                    {
                        "id": "prosjekt_kalkulator",
                        "t": "Prosjekt: Kalkulator",
                        "f": "prosjekt-kalkulator.html"
                    },
                    {
                        "id": "prosjekt_karakterark",
                        "t": "Prosjekt: Karakterark",
                        "f": "prosjekt-karakterark.html"
                    },
                    {
                        "id": "prosjekt_quiz",
                        "t": "Prosjekt: Quiz",
                        "f": "prosjekt-quiz.html"
                    }
                ]
            }
        ]
    },
    {
        "id": "python-feilen",
        "name": "Finn og fiks feilen — Python",
        "folder": "python-feilen",
        "icon": "🐍",
        "level": "Øving",
        "track": "Grunnkurs",
        "primary": "#4b8bbe",
        "secondary": "#1b3a5a",
        "accent": "#ffd43b",
        "blurb": "Lær Python ved å finne og rette feil i koden. Hver oppgave kopierer du til VSCode og kjører i terminalen med python oppgave.py — 10 oppgaver + boss per konsept, og egne kodeprosjekter til slutt.",
        "modules": [
            {
                "title": "Print og utskrift",
                "lessons": [
                    {
                        "id": "print_01",
                        "t": "Print 01 – Glemte anførselstegn",
                        "f": "print-01.html"
                    },
                    {
                        "id": "print_02",
                        "t": "Print 02 – Mangler parentes",
                        "f": "print-02.html"
                    },
                    {
                        "id": "print_03",
                        "t": "Print 03 – Sitattegn som ikke passer sammen",
                        "f": "print-03.html"
                    },
                    {
                        "id": "print_04",
                        "t": "Print 04 – Stor forbokstav",
                        "f": "print-04.html"
                    },
                    {
                        "id": "print_05",
                        "t": "Print 05 – Glemt komma",
                        "f": "print-05.html"
                    },
                    {
                        "id": "print_06",
                        "t": "Print 06 – To setninger på én linje",
                        "f": "print-06.html"
                    },
                    {
                        "id": "print_07",
                        "t": "Print 07 – Anførselstegn inni teksten",
                        "f": "print-07.html"
                    },
                    {
                        "id": "print_08",
                        "t": "Print 08 – Glemte f-en i f-streng",
                        "f": "print-08.html"
                    },
                    {
                        "id": "print_09",
                        "t": "Print 09 – Feil skilletegn",
                        "f": "print-09.html"
                    },
                    {
                        "id": "print_10",
                        "t": "Print 10 – Ny linje inni teksten",
                        "f": "print-10.html"
                    },
                    {
                        "id": "print_boss",
                        "t": "Print – Boss: Kvitteringen",
                        "f": "print-boss.html"
                    }
                ]
            },
            {
                "title": "Variabler og tall",
                "lessons": [
                    {
                        "id": "variabler_01",
                        "t": "Variabler 01 – Brukt før den er laget",
                        "f": "variabler-01.html"
                    },
                    {
                        "id": "variabler_02",
                        "t": "Variabler 02 – Tekst pluss tall",
                        "f": "variabler-02.html"
                    },
                    {
                        "id": "variabler_03",
                        "t": "Variabler 03 – Tall som ble tekst",
                        "f": "variabler-03.html"
                    },
                    {
                        "id": "variabler_04",
                        "t": "Variabler 04 – Heltall eller desimaltall?",
                        "f": "variabler-04.html"
                    },
                    {
                        "id": "variabler_05",
                        "t": "Variabler 05 – Feilstavet variabelnavn",
                        "f": "variabler-05.html"
                    },
                    {
                        "id": "variabler_06",
                        "t": "Variabler 06 – Tilordning baklengs",
                        "f": "variabler-06.html"
                    },
                    {
                        "id": "variabler_07",
                        "t": "Variabler 07 – Endringen ble ikke lagret",
                        "f": "variabler-07.html"
                    },
                    {
                        "id": "variabler_08",
                        "t": "Variabler 08 – Rar desimalhale",
                        "f": "variabler-08.html"
                    },
                    {
                        "id": "variabler_09",
                        "t": "Variabler 09 – Regnestykket ble til tekst",
                        "f": "variabler-09.html"
                    },
                    {
                        "id": "variabler_10",
                        "t": "Variabler 10 – Desimaltall der vi vil ha heltall",
                        "f": "variabler-10.html"
                    },
                    {
                        "id": "variabler_boss",
                        "t": "Variabler – Boss: Handlekurven",
                        "f": "variabler-boss.html"
                    }
                ]
            },
            {
                "title": "Strenger (tekst)",
                "lessons": [
                    {
                        "id": "strenger_01",
                        "t": "Strenger 01 – Tekst pluss tall",
                        "f": "strenger-01.html"
                    },
                    {
                        "id": "strenger_02",
                        "t": "Strenger 02 – Metode uten parentes",
                        "f": "strenger-02.html"
                    },
                    {
                        "id": "strenger_03",
                        "t": "Strenger 03 – Indeks utenfor teksten",
                        "f": "strenger-03.html"
                    },
                    {
                        "id": "strenger_04",
                        "t": "Strenger 04 – Glemte f-en i f-streng",
                        "f": "strenger-04.html"
                    },
                    {
                        "id": "strenger_05",
                        "t": "Strenger 05 – Endringen ble ikke lagret",
                        "f": "strenger-05.html"
                    },
                    {
                        "id": "strenger_06",
                        "t": "Strenger 06 – Manglende mellomrom",
                        "f": "strenger-06.html"
                    },
                    {
                        "id": "strenger_07",
                        "t": "Strenger 07 – Hermetegn som ikke passer sammen",
                        "f": "strenger-07.html"
                    },
                    {
                        "id": "strenger_08",
                        "t": "Strenger 08 – len uten parentes",
                        "f": "strenger-08.html"
                    },
                    {
                        "id": "strenger_09",
                        "t": "Strenger 09 – Stor og liten bokstav",
                        "f": "strenger-09.html"
                    },
                    {
                        "id": "strenger_10",
                        "t": "Strenger 10 – Gjenta tekst med tall",
                        "f": "strenger-10.html"
                    },
                    {
                        "id": "strenger_boss",
                        "t": "Strenger – Boss: Brukernavn",
                        "f": "strenger-boss.html"
                    }
                ]
            },
            {
                "title": "Input fra brukeren",
                "lessons": [
                    {
                        "id": "input_01",
                        "t": "Input 01 – Legge til på et svar",
                        "f": "input-01.html"
                    },
                    {
                        "id": "input_02",
                        "t": "Input 02 – input uten parentes",
                        "f": "input-02.html"
                    },
                    {
                        "id": "input_03",
                        "t": "Input 03 – Glemte å lagre svaret",
                        "f": "input-03.html"
                    },
                    {
                        "id": "input_04",
                        "t": "Input 04 – Sammenligne tall som tekst",
                        "f": "input-04.html"
                    },
                    {
                        "id": "input_05",
                        "t": "Input 05 – Mangler ledetekst",
                        "f": "input-05.html"
                    },
                    {
                        "id": "input_06",
                        "t": "Input 06 – Desimaltall fra input",
                        "f": "input-06.html"
                    },
                    {
                        "id": "input_07",
                        "t": "Input 07 – Ekstra mellomrom",
                        "f": "input-07.html"
                    },
                    {
                        "id": "input_08",
                        "t": "Input 08 – To input i feil rekkefølge",
                        "f": "input-08.html"
                    },
                    {
                        "id": "input_09",
                        "t": "Input 09 – Brukt før input ble kjørt",
                        "f": "input-09.html"
                    },
                    {
                        "id": "input_10",
                        "t": "Input 10 – Glemte int på det ene tallet",
                        "f": "input-10.html"
                    },
                    {
                        "id": "input_boss",
                        "t": "Input – Boss: Alder neste år",
                        "f": "input-boss.html"
                    }
                ]
            },
            {
                "title": "If-test og vilkår",
                "lessons": [
                    {
                        "id": "if_01",
                        "t": "If-test 01 – Ett likhetstegn",
                        "f": "if-01.html"
                    },
                    {
                        "id": "if_02",
                        "t": "If-test 02 – Glemte kolon",
                        "f": "if-02.html"
                    },
                    {
                        "id": "if_03",
                        "t": "If-test 03 – Mangler innrykk",
                        "f": "if-03.html"
                    },
                    {
                        "id": "if_04",
                        "t": "If-test 04 – Else med betingelse",
                        "f": "if-04.html"
                    },
                    {
                        "id": "if_05",
                        "t": "If-test 05 – And eller or?",
                        "f": "if-05.html"
                    },
                    {
                        "id": "if_06",
                        "t": "If-test 06 – Tall sammenlignet med tekst",
                        "f": "if-06.html"
                    },
                    {
                        "id": "if_07",
                        "t": "If-test 07 – Glemte grensetilfellet",
                        "f": "if-07.html"
                    },
                    {
                        "id": "if_08",
                        "t": "If-test 08 – Gren som aldri nås",
                        "f": "if-08.html"
                    },
                    {
                        "id": "if_09",
                        "t": "If-test 09 – Glemte else",
                        "f": "if-09.html"
                    },
                    {
                        "id": "if_10",
                        "t": "If-test 10 – Glemte not (negasjon)",
                        "f": "if-10.html"
                    },
                    {
                        "id": "if_boss",
                        "t": "If-test – Boss: Karakter",
                        "f": "if-boss.html"
                    }
                ]
            },
            {
                "title": "Løkker (for og while)",
                "lessons": [
                    {
                        "id": "lokke_01",
                        "t": "Løkke 01 – Teller fra feil sted",
                        "f": "lokke-01.html"
                    },
                    {
                        "id": "lokke_02",
                        "t": "Løkke 02 – Uendelig løkke",
                        "f": "lokke-02.html"
                    },
                    {
                        "id": "lokke_03",
                        "t": "Løkke 03 – Mangler innrykk",
                        "f": "lokke-03.html"
                    },
                    {
                        "id": "lokke_04",
                        "t": "Løkke 04 – Glemte kolon",
                        "f": "lokke-04.html"
                    },
                    {
                        "id": "lokke_05",
                        "t": "Løkke 05 – Tar ikke med siste tall",
                        "f": "lokke-05.html"
                    },
                    {
                        "id": "lokke_06",
                        "t": "Løkke 06 – Summen nullstilles hele tiden",
                        "f": "lokke-06.html"
                    },
                    {
                        "id": "lokke_07",
                        "t": "Løkke 07 – Summen finnes ikke ennå",
                        "f": "lokke-07.html"
                    },
                    {
                        "id": "lokke_08",
                        "t": "Løkke 08 – Går gjennom en tekst",
                        "f": "lokke-08.html"
                    },
                    {
                        "id": "lokke_09",
                        "t": "Løkke 09 – Print utenfor løkka",
                        "f": "lokke-09.html"
                    },
                    {
                        "id": "lokke_10",
                        "t": "Løkke 10 – Feil variabel i løkka",
                        "f": "lokke-10.html"
                    },
                    {
                        "id": "lokke_boss",
                        "t": "Løkker – Boss: Gangetabellen",
                        "f": "lokke-boss.html"
                    }
                ]
            },
            {
                "title": "Lister",
                "lessons": [
                    {
                        "id": "lister_01",
                        "t": "Lister 01 – Henter et element som ikke finnes",
                        "f": "lister-01.html"
                    },
                    {
                        "id": "lister_02",
                        "t": "Lister 02 – Vil ha det første elementet",
                        "f": "lister-02.html"
                    },
                    {
                        "id": "lister_03",
                        "t": "Lister 03 – Lista ble borte",
                        "f": "lister-03.html"
                    },
                    {
                        "id": "lister_04",
                        "t": "Lister 04 – Teller elementene",
                        "f": "lister-04.html"
                    },
                    {
                        "id": "lister_05",
                        "t": "Lister 05 – Feil parenteser",
                        "f": "lister-05.html"
                    },
                    {
                        "id": "lister_06",
                        "t": "Lister 06 – Skriver lista i stedet for elementet",
                        "f": "lister-06.html"
                    },
                    {
                        "id": "lister_07",
                        "t": "Lister 07 – Summen blir feil",
                        "f": "lister-07.html"
                    },
                    {
                        "id": "lister_08",
                        "t": "Lister 08 – Legger til med pluss",
                        "f": "lister-08.html"
                    },
                    {
                        "id": "lister_09",
                        "t": "Lister 09 – Sortering ble borte",
                        "f": "lister-09.html"
                    },
                    {
                        "id": "lister_10",
                        "t": "Lister 10 – Henter det siste elementet",
                        "f": "lister-10.html"
                    },
                    {
                        "id": "lister_boss",
                        "t": "Lister – Boss: Poengtavle",
                        "f": "lister-boss.html"
                    }
                ]
            },
            {
                "title": "Funksjoner",
                "lessons": [
                    {
                        "id": "funksjon_01",
                        "t": "Funksjoner 01 – Svaret kommer aldri ut",
                        "f": "funksjon-01.html"
                    },
                    {
                        "id": "funksjon_02",
                        "t": "Funksjoner 02 – Funksjonen kjører ikke",
                        "f": "funksjon-02.html"
                    },
                    {
                        "id": "funksjon_03",
                        "t": "Funksjoner 03 – Mangler kolon",
                        "f": "funksjon-03.html"
                    },
                    {
                        "id": "funksjon_04",
                        "t": "Funksjoner 04 – Mangler innrykk",
                        "f": "funksjon-04.html"
                    },
                    {
                        "id": "funksjon_05",
                        "t": "Funksjoner 05 – Feil antall argumenter",
                        "f": "funksjon-05.html"
                    },
                    {
                        "id": "funksjon_06",
                        "t": "Funksjoner 06 – Variabel utenfor funksjonen",
                        "f": "funksjon-06.html"
                    },
                    {
                        "id": "funksjon_07",
                        "t": "Funksjoner 07 – Mangler return",
                        "f": "funksjon-07.html"
                    },
                    {
                        "id": "funksjon_08",
                        "t": "Funksjoner 08 – Kalt før den finnes",
                        "f": "funksjon-08.html"
                    },
                    {
                        "id": "funksjon_09",
                        "t": "Funksjoner 09 – Skriver ut i stedet for å returnere",
                        "f": "funksjon-09.html"
                    },
                    {
                        "id": "funksjon_10",
                        "t": "Funksjoner 10 – Feilstavet i kallet",
                        "f": "funksjon-10.html"
                    },
                    {
                        "id": "funksjon_boss",
                        "t": "Funksjoner – Boss: Areal",
                        "f": "funksjon-boss.html"
                    }
                ]
            },
            {
                "title": "Kodeoppgaver (prosjekter)",
                "lessons": [
                    {
                        "id": "prosjekt_tallspill",
                        "t": "Prosjekt: Tallspillet",
                        "f": "prosjekt-tallspill.html"
                    },
                    {
                        "id": "prosjekt_karakter",
                        "t": "Prosjekt: Karakterkalkulator",
                        "f": "prosjekt-karakter.html"
                    },
                    {
                        "id": "prosjekt_quiz",
                        "t": "Prosjekt: Quiz",
                        "f": "prosjekt-quiz.html"
                    }
                ]
            }
        ]
    },
];

// Hjelpere brukt av landings- og profilside
window.SUITE_COURSE_BY_ID = {};
window.SUITE_COURSES.forEach(function (c) {
    c.lessonCount = c.modules.reduce(function (n, m) { return n + m.lessons.length; }, 0);
    window.SUITE_COURSE_BY_ID[c.id] = c;
});
