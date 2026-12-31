# De Stilte-smederij: website

De website is gebouwd met [Eleventy](https://www.11ty.dev/). Eleventy maakt van
templates en tekstbestanden een gewone website (HTML en CSS) die je overal
gratis kunt hosten.

## Eenmalig installeren

Je hebt [Node.js](https://nodejs.org/) nodig (versie 22 of hoger). Voer daarna
in deze map uit:

```bash
npm install
```

## Lokaal bekijken

```bash
npm start
```

Open daarna http://localhost:8080 in je browser. Als je een bestand opslaat,
ververst de pagina vanzelf.

## Waar staat wat?

Elke pagina heeft een eigen map met de teksten en foto's:

```
src/
├── home/
│   ├── teksten.yaml                 alle teksten, en welke foto waar staat
│   └── fotos/
├── over-ons/
│   ├── kennismaken/
│   │   ├── tekst.md                 de lopende tekst
│   │   ├── begeleiders.yaml         naam, foto en bio
│   │   ├── los-aanbod.yaml          wat Daan en Vincent los aanbieden
│   │   └── fotos/
│   └── wat-kun-je-verwachten/
│       ├── tekst.md
│       ├── is-dit-iets-voor-mij.yaml
│       └── quotes.yaml              wat deelnemers zeggen
└── retraites/
    ├── teksten.yaml                 titel en intro van het overzicht
    ├── aanmelden.yaml               de stappen en de knop bij het aanmelden
    ├── vorige-edities.yaml
    ├── komende-retraites/           één bestand per retraite
    └── fotos/                       per vorige editie een map
```

Wat bij meerdere pagina's hoort, staat ergens anders:

| Wat wil je aanpassen?                  | Bestand                    |
| -------------------------------------- | -------------------------- |
| Naam, mailadres, social, menu, links naar formulieren | `src/_data/site.yaml` |
| KvK, RSIN, zetel, ANBI, stichting tonen of verbergen (`tonen`) | `src/_data/stichting.yaml` |
| Contact, privacybeleid, voorwaarden    | `src/contact.md`, `src/privacy.md`, `src/voorwaarden.md` |
| Kleuren van een stijl                  | `src/css/stijlen/<code>.css` (bovenaan) |
| Lettertypes, witruimte                 | `src/css/style.css` (bovenaan, onder "Design tokens") |

De bestanden `src/index.njk` en `src/retraites.njk` bepalen alleen de opbouw
van Home en Retraites. Daar hoef je voor teksten en foto's niet in.

De naam van de organisatie staat **alleen** in `src/_data/site.yaml`. Pas je
hem daar aan, dan verandert hij overal op de site.

## Een tekst aanpassen

Dat kan rechtstreeks op GitHub: open het bestand, klik op het potloodje, pas de
tekst aan en klik op **Commit changes**.

- **`.md`-bestanden** (lopende tekst): onder de tweede `---` typ je gewoon door.
  Een lege regel begint een nieuwe alinea en `##` maakt een kop.
- **`.yaml`-bestanden** (lijstjes): pas de tekst tussen de aanhalingstekens aan
  en laat de aanhalingstekens en het woord vóór de dubbele punt staan. Typ je in
  de tekst zelf een aanhalingsteken, gebruik dan ‘enkele’.

## Een foto vervangen of toevoegen

1. Open de map `fotos` van de pagina en kies **Add file → Upload files**.
   Gebruik een JPG of PNG, liefst minstens 1600 pixels breed.
2. Zet de naam van de foto in het tekstbestand van die pagina (bij `bestand` of
   `foto`). Heeft de nieuwe foto precies dezelfde naam als de oude, dan is dit
   niet nodig.
3. Pas ook de beschrijving (`alt`) aan, voor wie de foto niet kan zien.

De site maakt zelf kleinere versies en leest de afmetingen uit. Een foto wordt
nooit uitgerekt:

| Pagina      | Een foto met andere afmetingen |
| ----------- | ------------------------------ |
| Home        | wordt bijgesneden; met `focus` kies je wat in beeld blijft, bijv. `"rechts boven"` |
| Retraites   | is helemaal te zien; een staande foto maakt het blok hoger |
| Begeleiders | wordt rond bijgesneden vanuit het midden; 320 pixels breed is genoeg |

- Een foto die op Home én op Retraites staat, zit in beide mappen. Wil je hem
  overal anders, vervang hem dan twee keer.
- Een iPhone-foto (HEIC) werkt niet; sla hem eerst op als JPG.
- **Let op:** het origineel blijft in GitHub staan, met de gegevens die erin
  zitten (soms ook de locatie). Op de site zelf zijn die gegevens weg.

## Een link in een tekst zetten

Typ `[tekst](https://adres)`. Voor een pagina van de site zelf laat je het
begin weg, bijvoorbeeld `[onze retraites](/retraites/)`. Dit werkt in de bio's,
het losse aanbod, de tekst van een vorige editie
en in alle `.md`-bestanden (onder de tweede `---`).

## Een retraite toevoegen

Elke retraite is één bestand in `src/retraites/komende-retraites/`. Bovenin staan de gegevens
(datum, locatie, prijs, status), daaronder de beschrijving. Zo voeg je er een
toe, ook zonder programmeerkennis, rechtstreeks op GitHub:

1. Open op GitHub de map `src/retraites/komende-retraites/` en klik op het meest recente
   retraitebestand (bijv. `2027-04-voorjaar.md`).
2. Kopieer de hele inhoud (het potloodje → alles selecteren → kopiëren).
3. Ga terug naar de map, kies **Add file → Create new file** en geef het een
   naam als `2027-09-najaar.md` (jaar-maand-korte-naam). Plak de inhoud.
4. Pas de gegevens en de beschrijving aan. De regels met `#` leggen uit wat
   je per veld invult.
5. Klik op **Commit changes**. Na ongeveer een minuut is de site bijgewerkt.

Elke retraite krijgt vanzelf een eigen pagina, bijv.
`/retraites/2027-04-voorjaar/`, met rechts het aanmeldblok. Per retraite kun
je ook `aankomst` en `vertrek` invullen; anders staat er "volgt".

Een retraite wijzigen (bijv. de status op `vol` zetten) gaat op dezelfde
manier: bestand openen, potloodje, aanpassen, **Commit changes**.

**Klopt er iets niet?** Dan stopt het bouwen en blijft de vorige versie van de
site online. In het tabblad **Actions** zie je een rood kruisje; klik erop en
je ziet in gewone taal welk bestand en welk veld je moet aanpassen.

Begeleiders staan in `src/over-ons/kennismaken/begeleiders.yaml`. Een retraite verwijst ernaar
met hun code (bijv. `daan`).

## Aanmeldformulier koppelen

Aanmelden gaat via een Google Form in het gedeelde account. Zolang er geen
formulier gekoppeld is (`url: ""`), opent de aanmeldknop een mail. **Nu staat
er een nepadres; vervang dat vóór de lancering.**

1. Maak het formulier in Google Forms. Zet de vraag **Retraite** als eerste
   vraag (kort antwoord). Zet onder **Instellingen → Antwoorden** aan:
   *E-mailadressen verzamelen* en *Kopie van antwoorden naar respondent*
   (dan krijgt de aanvrager een bevestiging). Zet bij **Antwoorden** de
   melding per mail aan (dan krijgen jullie elke aanmelding in de mailbox).
2. Kopieer de link van het formulier (knop **Verzenden** → linkje) en zet die
   in `src/_data/site.yaml` bij `aanmeldformulier` → `url`.
3. De code van de vraag "Retraite" vind je zo: kies in het formulier het
   menu met de drie puntjes → **Vooraf ingevulde link ophalen**. Vul bij
   Retraite iets in, klik **Link ophalen** en kopieer de link. Daarin staat
   iets als `entry.123456789=...`. Zet `entry.123456789` bij `retraiteVeld`.
4. **Commit changes.** De knop op de pagina van elke retraite
   opent nu het formulier, met de retraite al ingevuld.

Heeft één retraite een eigen formulier, zet dan in dat retraitebestand een
`aanmeldlink`. Die gaat voor het algemene formulier.

## Stijlen vergelijken

Rechtsonder op elke pagina staat een knop waarmee je wisselt tussen vier
huisstijlen. Je keuze blijft bewaard als je doorklikt.

| Naam in de knop | Code       | Bestand                        |
| --------------- | ---------- | ------------------------------ |
| Stijl 1         | `jasje`    | `src/css/stijlen/jasje.css`    |
| Stijl 2         | `krullen`  | `src/css/stijlen/krullen.css`  |
| Stijl 3         | `aambeeld` | `src/css/stijlen/aambeeld.css` |
| Stijl 4         | `smidse`   | `src/css/stijlen/smidse.css`   |

- De kleuren van een stijl staan bovenaan zijn bestand.
  `src/css/style.css` is de gedeelde basis voor alle stijlen.
- De teksten, de volgorde en het menu zijn in alle stijlen gelijk. Op Home
  mogen de foto's, kleurvlakken en indeling per stijl verschillen. De controle
  op GitHub wordt rood als een stijl andere tekst of een andere volgorde heeft.
- De eerste stijl in de lijst in `src/_data/site.yaml` (nu **Stijl 1**) is de
  standaard: die zien bezoekers als de knop uit staat. Kies je een andere stijl,
  zet die dan bovenaan de lijst.
- De knop uitzetten (vóór de lancering): `stijlwisselaar: aan: false` in
  `src/_data/site.yaml`.

## Site bouwen

```bash
npm run build
```

De complete website komt in de map `_site/`. Die map hoef je niet zelf te
uploaden.

## Online

De site staat op **https://reversedaan.github.io/ClaudeCode/**. GitHub bouwt
de site opnieuw (zie het tabblad *Actions*, workflow "Publiceren op GitHub
Pages"):

- bij elke push of merge naar `main`; na ongeveer een minuut staat de nieuwe
  versie online;
- elke nacht rond 04:00, zodat een retraite die voorbij is vanzelf van de
  pagina Retraites verdwijnt, ook als er niets is aangepast.

Een adres dat niet bestaat, toont de eigen pagina "Pagina niet gevonden"
(`src/404.md`).

## Als de controle rood is

Bij elke pull request en bij elke push naar een andere branch dan `main`
draait de workflow **Controle**. Die bouwt de site en kijkt of:

- alle retraitebestanden kloppen;
- alle foto's er zijn en te openen zijn;
- er geen losse template-code (`{{` of `{%`) op een pagina staat;
- elke pagina één hoofdkop en een titel heeft;
- alle links naar andere pagina's van de site werken.

Zie je een rood kruisje bij je pull request? Klik op **Details** en open de
stap die rood is. Daar staat in gewone taal welk bestand of welke link niet
klopt. Pas het aan en push opnieuw; de controle draait vanzelf weer. Merge
pas als hij groen is.

## Instellingen in GitHub (eenmalig)

Deze drie instellingen zet je zelf aan in GitHub. Ze kosten samen een paar
minuten.

1. **`main` beschermen** tegen per ongeluk overschrijven of verwijderen.
   *Settings → Branches → Add branch ruleset* (of *Add rule*). Naam: `main`,
   target: de branch `main`. Vink aan: **Restrict deletions** en **Block force
   pushes**. Zet *Require a pull request* **niet** aan, anders kan niemand meer
   rechtstreeks in GitHub een retraite toevoegen. Opslaan.
2. **Dependabot** laat weten als er een beveiligingslek of update is voor de
   gebruikte pakketten (Eleventy, de lettertypes, de GitHub-onderdelen).
   *Settings → Code security* (of *Security*): zet **Dependabot alerts** en
   **Dependabot security updates** aan. Dependabot opent dan zelf een pull
   request met de oplossing; de Controle laat zien of alles nog werkt.
3. **Oude branches opruimen.** *Settings → General*, onder *Pull Requests*:
   vink **Automatically delete head branches** aan. Ga daarna naar
   *Code → Branches* en verwijder de branches die al gemerged zijn
   (alles behalve `main` en de branch waar je nu aan werkt).
