# Overdracht: mijn webapps

Lees dit voor je aan mijn apps werkt. Ik voeg de recente zip van de app toe. Verandert er iets aan de werkwijze, lever dan een bijgewerkte OVERDRACHT.md mee in update-updater.zip.

## Zo wil ik werken
- Antwoord in het Nederlands.
- Bij nieuwe functies of ontwerpen: eerst een preview, pas bouwen na mijn akkoord.
- Stijl (Updater): gebruiksvriendelijk en duidelijk, donker, grote knoppen, status in kleur én tekst, app-iconen.
- Ik werk op een Android-smartphone met Chrome. Lever updates als `update-<app>.zip` met alleen de gewijzigde bestanden, paden vanaf de hoofdmap.

## Apps (github.com/gromitelgato/<repo>, online op gromitelgato.github.io/<repo>/)
| App | Repo | Versie ophogen bij update | Icoon |
|---|---|---|---|
| BudgetBook | BudgetBook | `APP_VERSION` in js/version.js | icons/, paars met € |
| Weekmenu | Weekmenu | `CACHE` in sw.js, `?v=` van het manifest in index.html | blauw |
| W-Sync | w-sync | `CACHE` in sw.js, `?v=` van het manifest in index.html | oranje |
| Updater | updater | `CACHE` in sw.js | zwart plusje op wit |
| Meenemen | meenemen | `CACHE` in sw.js | mint met paars vinkje |

- Meenemen heet in de app en op het startscherm “Lijstjes”. Repo, opslag en `<title>` blijven Meenemen, want de Updater herkent de app aan de titel.
- Meenemen is licht van stijl: grijze achtergrond (#c9ced8), witte vakken, kleurbalk per lijst.
- Meenemen bewaart in localStorage (`meenemen`, vorm `{v:2, lijsten:[]}`); de vorige vorm staat eenmalig in `meenemen-oud`. Verander de opslagvorm niet zonder omzetting. De startlijsten in index.html gelden alleen bij een eerste gebruik.
- Meenemen zet na elke wijziging een kopie in de privé-repo `meenemen-data` (meenemen.json), met de sleutel van de Updater (`updateKey`).
- BudgetBook heeft tests: `node --test tests/*.test.js` (114 geslaagd op 2 januari 2027).
- BudgetBook, Weekmenu en W-Sync hebben een workflow die `update*.zip` uitpakt. De `<title>` van index.html mag niet wijzigen.
- Weekmenu, W-Sync en BudgetBook hebben ook een Apps Script (Code.gs of server/Code.gs). Een zip publiceert dat niet in Google.

## Updater
Alles zit in index.html en sw.js.
- Meerdere zips tegelijk, herkenning van de app, overzicht van gewijzigde bestanden, Updater als laatste.
- Mijn apps: status, download, cache vernieuwen, vorige versie terugzetten (2 seconden ingedrukt houden).
- Iconen komen uit het manifest van elke app.
- De Android-terugknop gaat per scherm een stap terug.
- Dit bestand staat als OVERDRACHT.md in de Updater.
- De GitHub-sleutel staat in localStorage (`updateKey`). Niet-verzonden zips staan in cache `update-gedeeld`: nooit wissen bij het vernieuwen.

## Nog te doen
- Testen op de telefoon met echte GitHub (tot nu toe alleen met een nagebootste GitHub), ook de kopie van Meenemen.
- Sleutel controleren: fine-grained, alleen de vijf app-repo's en `meenemen-data`, met vervaldatum.
