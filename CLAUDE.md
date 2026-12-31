# CLAUDE.md — Website retraite-organisatie

Dit bestand legt de uitgangspunten vast voor de website. Lees het aan het begin
van elke sessie en houd je eraan. Werk de sectie "Voortgang" bij als een stap af is.

## Over de organisatie

- Twee mensen organiseren samen retraites.
- Kern: kunst combineren met introspectie en vertragen. Deelnemers maken iets
  met hun handen (schilderen, tekenen) en gebruiken dat als ingang om naar
  binnen te kijken en tot rust te komen.
- Centraal thema: **"reis naar binnen"**.
- Naam: **de Stilte-smederij** (besloten 13 dec 2026; met streepje
  sinds 30 dec 2026, story 046, samen met Vincent). Voorheen
  "Stillness and Strokes" (en daarvoor de werknaam "Nest").
  De naam staat op precies één plek, `src/_data/site.yaml` (veld `naam`),
  geschreven zoals midden in een zin: "de Stilte-smederij". Gebruik in
  templates en teksten altijd de filter `naam`:
  `{{ site | naam }}` midden in een zin, `{{ site | naam("begin") }}` aan het
  begin van een zin, in het logo en in titels ("De Stilte-smederij"), en
  `{{ site | naam("stichting") }}` na "Stichting" ("Stilte-smederij"). Zet de
  naam nooit rechtstreeks in een template, tekstbestand of CSS.
  Het mailadres blijft stillnessandstrokes@gmail.com tot er hosting en een
  nieuw adres is (Daan, 13 dec 2026).

## Bronnen

1. **`docs/siteplan.md`**: momentopname van het Miro-frame "Maken van een
   website" (sitemap, de zeven pagina's, bezoekersroute, aanmeldformulier,
   juridische eisen, lanceercontrole).
2. **Miro-bord**: https://miro.com/app/board/uXjVIXPOJ5k=/ (frame "Maken van een
   website"). Als de Miro-koppeling beschikbaar is, controleer dan of het bord
   afwijkt van `docs/siteplan.md` en meld verschillen. Schrijf of wijzig
   **nooit** iets op het Miro-bord.

## Werkwijze: eerst user story, dan pas bouwen

**Je schrijft geen code en wijzigt geen bestanden buiten `stories/` voordat
Daan een user story expliciet heeft goedgekeurd.**

1. Kies één afgebakend stuk: in principe de volgende open stap uit
   "Plan en voortgang", of een kleiner deel daarvan.
2. Schrijf een user story volgens `docs/user-story-template.md` en sla die op
   als `stories/NNN-korte-naam.md` met status `Concept`.
3. Laat de story in de chat zien en **stop**. Wacht op een antwoord.
4. Alleen bij een expliciete goedkeuring ("akkoord", "goedgekeurd", "bouw maar")
   zet je de status op `Goedgekeurd` en begin je te bouwen. Vragen, opmerkingen
   of "ziet er goed uit, maar…" zijn géén goedkeuring: verwerk ze en leg de
   story opnieuw voor.
5. Bouw alleen wat in de goedgekeurde story staat. Kom je iets tegen dat buiten
   de scope valt, stop dan en stel een nieuwe of aangepaste story voor.
6. Na het bouwen: loop elk acceptatiecriterium na, meld per criterium of het
   gehaald is, zet de status op `Gebouwd — ter review` en werk "Plan en
   voortgang" bij. Daan zet de story op `Afgerond`.

Eén story tegelijk. Nooit meerdere stories in één keer bouwen.

### Stijlen (Daan, 31 dec 2026, story 052; afgestemd met Vincent)

De stijlwisselaar heeft vier stijlen: **Stijl 1** (`jasje`), **Stijl 2**
(`krullen`), **Stijl 3** (`aambeeld`) en **Stijl 4** (`smidse`). Ze zijn van
Daan en Vincent samen; het onderscheid per persoon is vervallen.

- Noemt een verzoek een stijl, dan geldt het alleen voor die stijl. Is niet
  duidelijk voor welke stijl een opmaakwijziging is: eerst vragen.
- Elke stijl heeft een eigen bestand, `src/css/stijlen/<code>.css`. Elke regel
  daarin begint met `[data-thema="<code>"]`. `style.css` is de gedeelde basis:
  die alleen wijzigen als het verzoek zegt dat het voor alle stijlen is, of na
  een vraag.
- **Een stijl verandert alleen de vormgeving.** Teksten, volgorde en menu zijn
  in alle stijlen gelijk. Een voorstel voor andere tekst geldt meteen voor alle
  vier, of wacht.
- Op **Home** mogen foto's, kleurvlakken en indeling per stijl verschillen. De
  foto's hebben `data-vorm` in de HTML; elke stijl zet de zijne aan. Een nieuw
  `data-vorm` op een andere pagina alleen na akkoord van Daan.
- `lib/stijlcontrole.js` bewaakt dit en maakt de workflow Controle rood.
- Zet bij elke story bij "Bron" wie hem vraagt, en in de scope voor welke
  stijlen hij geldt.

## Besluiten (2 november 2026)

Daan heeft de pagina-opzet goedgekeurd (`docs/pagina-opzet.md`, story-overzicht
US-01 t/m US-19). Daarin zijn deze punten besloten:

- **Menu en pagina's** (Daan, 30 dec 2026, story 051): Home · Over ons (Even
  kennismaken · Wat kun je verwachten) · Retraites. "Contact" is uit het menu (Daan,
  31 dec 2026, story 052); de contactpagina bestaat nog en het mailadres staat
  onderaan elke pagina. Dit gaat vóór het siteplan. "Over ons" is zelf geen pagina, alleen de kop van het uitklapmenu
  (story 042). Adressen: `/over-ons/kennismaken/`, `/over-ons/aanbod/`,
  `/retraites/` en per retraite `/retraites/<naam>/`.
- **Aanmelden** gaat vanaf de pagina van een retraite, met een blok dat in beeld
  blijft (laptop: rechts; telefoon: de knop onderaan). Er is geen aparte
  aanmeldpagina en geen pagina Veelgestelde vragen of "Praktische informatie"
  meer (Daan, story 051). Voeg ze niet opnieuw toe zonder vraag.
- **De stichting is verborgen** zolang er geen stichting is (Daan, 30 dec 2026,
  story 047): `tonen: false` in `stichting.yaml`. Dan is er geen pagina, geen
  link en geen KvK/RSIN/zetel op de site.
- **Home vertelt de visie en verkoopt niets** (Daan, 31 dec 2026, story 052):
  geen slogan, knop, eerstvolgende retraite, data of prijzen op Home. Voeg ze
  niet opnieuw toe zonder vraag.
- **Taal: eerst alles in het Nederlands**, maar zo opgezet dat Engels later onder
  `/en/` kan worden toegevoegd (aparte fase, US-19). Zet teksten daarom in data-
  of Markdown-bestanden en niet in templates.
- **Stichting, KvK, RSIN en ANBI:** nu bouwen met duidelijk gemarkeerde
  placeholders. Het ANBI-blok verschijnt alleen als een instelling in het
  databestand dat aangeeft.
- **Formulierdienst:** Google Forms (stories 014 en 018). Meldingen naar de
  gedeelde mailbox en een kopie aan de aanvrager regel je in Google Forms.
  Tot het formulier er is, staat er een nepadres in `site.yaml`
  (`aanmelden-via-google-forms.nl`); vervangen vóór de lancering.
  Aanbetaling € 100; annuleringstermijnen als in editie 1 (Daan, 3 nov 2026).
- **Gedeeld account:** de repo staat nu onder ReverseDaan. Overzetten naar een
  gedeeld account of een organisatie-account gebeurt later.
- **Framework:** Eleventy blijft.

## Nog te beslissen: niet zelf invullen

Kies hier niet zelf een kant: benoem het in de user story onder "Open vragen"
en gebruik tot die tijd placeholders.

- **Domein** (en een nieuw mailadres): later, samen met de hosting.
- **Rechtsvorm** (stichting ja/nee): bepaalt of er echte KvK-, RSIN- en
  ANBI-gegevens op de site komen.
  Tot die tijd staan er gegenereerde voorbeeldgegevens in `stichting.yaml`
  (`voorbeeld: true` zet de melding "voorbeeldgegevens" aan). Daan, 3 nov 2026.
- **Prijzen, data en locaties** van retraites: niet als bevestigd tonen tenzij
  Daan dat aangeeft. Ook de voorjaarsretraite van april 2027 is nog niet
  definitief.
- **Beheer zonder code**: Vincent moet een retraite kunnen toevoegen. Eén
  Markdown-bestand per retraite is het startpunt; of er later een eenvoudig CMS
  bij komt, is open.
- **Betalen**: geen checkout op de site. Na goedkeuring van een aanmelding volgt
  een betaallink (Mollie, Stripe of Hipsy). Aanmelden is **geen directe
  boeking**; dat moet op de site duidelijk zijn.
- Gebruik geen persoonsgegevens van echte deelnemers, ook niet als voorbeeld.
  Uitzondering: de feedback in het Miro-frame "Feedback" mag op de site. Daar
  is akkoord voor (Daan, 2 november 2026). Gebruik geen achternamen of andere
  gegevens die een deelnemer herkenbaar maken, tenzij Daan dat aangeeft.

## Doelgroep en toon

- Volwassenen die even uit de drukte willen stappen en nieuwsgierig zijn naar
  creatief werken, ook als ze zichzelf niet "kunstzinnig" vinden.
- Toon: uitnodigend, warm en laagdrempelig. **Niet zweverig.** Schrijf
  concreet (wat doe je, hoe ziet een dag eruit) in plaats van vaag of spiritueel.
- Gebruik "je/jij" en niet "u".
- De site is in het **Nederlands**; een Engelse versie volgt later (zie Besluiten).

## Look & feel

- Sfeer: rustig, natuurlijk en ambachtelijk, met veel witruimte en grote
  kleurvlakken. Rechte hoeken.
- Kleuren per stijl (als CSS-variabelen bovenin `src/css/stijlen/<code>.css`):
  - Stijl 1 t/m 3: linnen jasje `#455543`, schildersdoek `#e9ebec`, koper
    `#a9522b`, kastanje `#422314`, aambeeld `#37434d`, krul `#7e4f40`
  - Stijl 4: as `#d9cec5`, gloeiend ijzer `#b43e17`, roet `#2a201c`, eikenhout
    `#7d4a2b`, bluswater `#a9d6ea`
- Typografie: ons eigen lettertype **Stilte-smederij Hand** (`src/fonts/`, naar
  het handschrift van Daan) voor de naam, koppen, quotes en grote zinnen, vanaf
  ongeveer 24 px en nooit cursief. **Alegreya Sans** voor de lopende tekst.
  Uitzondering: in Stijl 1 en 3 staat alle tekst in ons eigen lettertype, ook
  klein (Daan, 31 dec 2026, story 054).
- Foto's: één origineel (JPG of PNG) in de map `fotos` van de pagina, met een
  zinnige `alt`-tekst. `lib/fotos.js` maakt bij het bouwen de kleinere versies
  (WebP, hooguit 200 kB, zonder locatiegegevens). Zet geen afmetingen of
  uitsneden met de hand in templates of CSS; op Home regelt `focus` de uitsnede.
- **Mobile first.** Op mobiel moet de site er minstens zo goed uitzien als
  op desktop.
- Toegankelijk: voldoende contrast, zichtbare focus-stijlen, semantische
  HTML en respect voor `prefers-reduced-motion`.

## Techniek

- **Eleventy (11ty)**: een static site generator op Node.js met
  Nunjucks-templates. De output is gewone HTML/CSS die overal gehost kan worden.
- **Inhoud los van opmaak, per pagina één map** (Daan, 31 dec 2026, story 055):
  `src/home/`, `src/over-ons/kennismaken/`, `src/over-ons/wat-kun-je-verwachten/`
  en `src/retraites/`. Daarin staan alle teksten en foto's van die pagina:
  lopende tekst als Markdown (`tekst.md`), lijstjes als YAML, foto's in `fotos/`.
  Een foto die op twee pagina's staat, komt in beide mappen.
  - Welke naam een YAML-bestand in de templates heeft, staat in `TEKSTEN`
    bovenin `eleventy.config.js` (bijv. `personen` = `begeleiders.yaml`).
  - `src/_data/` is alleen voor wat bij meerdere pagina's hoort: `site.yaml` en
    `stichting.yaml`.
  - `src/index.njk` en `src/retraites.njk` bevatten alleen de opbouw, geen tekst.
- Gebruik YAML in plaats van JSON voor data, omdat YAML commentaar toestaat en
  makkelijker met de hand te bewerken is. Zet bij elk databestand
  uitleg-commentaar voor de eigenaar.
- **Gewone CSS** met custom properties (design tokens). Geen framework, geen
  Tailwind en geen preprocessor.
- **Zo min mogelijk JavaScript**: alleen waar het nodig is (bijv. het mobiele
  menu). Geen frontend-framework.
- De "eerstvolgende retraite" wordt bij het bouwen automatisch bepaald: de
  eerste retraite met een datum in de toekomst.
- Formulieren (interesselijst, aanmelden): via Google Forms (zie Besluiten).
  Er is geen eigen backend.
- **Geen externe bronnen**: lettertypes, scripts en stijlen komen van de site
  zelf (eigen lettertype in `src/fonts/`, Alegreya Sans via Fontsource). De
  Content-Security-Policy in `base.njk` blokkeert al het andere; gebruik dus
  geen `style="…"`-attributen en geen inline `<script>` (alleen de
  speculation rules in `base.njk` en JSON-LD voor zoekmachines zijn toegestaan).
- Hosting: **GitHub Pages**, via de workflow `.github/workflows/pages.yml`.
  Bij elke push naar `main` wordt de site gebouwd en gepubliceerd op
  https://reversedaan.github.io/ClaudeCode/. Omdat de site in een submap staat,
  gebruikt Eleventy een pathPrefix (HtmlBasePlugin). Schrijf links gewoon als
  `/pagina/`, want de plugin zet het voorvoegsel ervoor. In CSS gebruik je
  relatieve paden (bijv. `url("../fonts/…")`).
  Let op: Netlify Forms werkt niet op GitHub Pages.
- De eigenaar heeft een achtergrond in Mendix en kent wat Java/JavaScript.
  Houd de code daarom leesbaar en eenvoudig, met korte Nederlandse comments
  waar dat helpt. Vermijd slimmigheden.
- Placeholder-teksten (zoals voorbeeldquotes) worden zichtbaar gemarkeerd als
  voorbeeldtekst, zodat ze niet per ongeluk live gaan.

## Mappenstructuur

```
claudecode/
├── CLAUDE.md
├── README.md               # uitleg voor de eigenaar: teksten aanpassen, retraite toevoegen
├── docs/
│   ├── siteplan.md         # momentopname van het siteplan op Miro
│   ├── pagina-opzet.md     # goedgekeurde pagina-opzet: overzicht user stories US-01 t/m US-19
│   └── user-story-template.md
├── stories/                # user stories, één bestand per story (NNN-korte-naam.md)
├── package.json
├── eleventy.config.js      # Eleventy-configuratie
├── lib/
│   ├── retraites.js        # controle en sortering van retraites (gebruikt in eleventy.config.js)
│   ├── fotos.js            # maakt van elke foto kleinere versies (gebruikt in eleventy.config.js)
│   ├── controle.js         # controle van de gebouwde site (workflow Controle)
│   └── stijlcontrole.js    # verschillen de stijlen alleen in vormgeving? (workflow Controle)
├── .gitignore              # o.a. node_modules/ en _site/
└── src/
    ├── home/               # Home: teksten.yaml en fotos/
    ├── over-ons/
    │   ├── kennismaken/    # tekst.md, begeleiders.yaml, los-aanbod.yaml, fotos/
    │   └── wat-kun-je-verwachten/ # tekst.md, is-dit-iets-voor-mij.yaml, quotes.yaml
    ├── retraites/          # teksten.yaml, aanmelden.yaml, vorige-edities.yaml, fotos/
    │   └── komende-retraites/ # één bestand per retraite; de .json heeft de standaardinstellingen
    ├── _data/              # alleen wat bij meerdere pagina's hoort
    │   ├── site.yaml       # naam, contact, social, menu, formulierlinks
    │   └── stichting.yaml  # KvK, RSIN, zetel, ANBI aan/uit; "tonen" zet de stichting op de site
    ├── _includes/
    │   ├── layouts/
    │   │   ├── base.njk    # HTML-skelet: head, header, footer
    │   │   ├── pagina.njk  # gewone pagina's
    │   │   └── retraite.njk # pagina van één retraite
    │   └── partials/
    │       ├── header.njk
    │       ├── footer.njk
    │       ├── retraite-kaart.njk
    │       ├── personen-lijst.njk  # kaarten van begeleiders/oprichters uit begeleiders.yaml
    │       ├── ervaringen.njk      # quotes uit quotes.yaml
    │       ├── past-bij-mij.njk    # "Is dit iets voor mij?"
    │       ├── interesselijst.njk  # "Houd me op de hoogte"
    │       ├── aanbod-individueel.njk # los aanbod uit los-aanbod.yaml (Even kennismaken)
    │       ├── vorige-edities.njk  # vorige edities uit vorige-edities.yaml (Retraites)
    │       ├── aanmeldstappen.njk  # de drie stappen van het aanmelden
    │       └── stijlwisselaar.njk  # tijdelijke knop om de vier stijlen te vergelijken
    ├── css/
    │   ├── fonts.css       # lettertypes (eigen site, geen Google)
    │   ├── style.css       # gedeelde basis voor alle stijlen
    │   └── stijlen/        # per stijl één bestand: jasje, krullen, aambeeld, smidse
    ├── fonts/          # ons eigen lettertype, Stilte-smederij Hand
    ├── js/
    │   ├── vooraf.js       # draait in de <head>: js-class en onthouden stijl
    │   ├── menu.js
    │   └── stijlwisselaar.js
    ├── images/             # alleen deelkaart.jpg (+ bron .svg), het plaatje bij een gedeelde link
    ├── index.njk           # opbouw van Home
    ├── retraites.njk       # opbouw van Retraites: komende retraites per maand, en vorige edities
    ├── stichting.md        # Over de stichting (/over-ons/stichting/)
    ├── contact.md
    ├── agenda.njk          # maakt per retraite een .ics-bestand
    ├── sitemap.njk         # /sitemap.xml
    ├── robots.njk          # /robots.txt
    ├── favicon.svg         # icoontje (ook favicon.png en apple-touch-icon.png)
    ├── privacy.md
    ├── 404.md              # pagina "niet gevonden"
    └── voorwaarden.md
```

De build-output komt in `_site/`. Die wordt niet gecommit.

## Commando's

- `npm install`: dependencies installeren (eenmalig)
- `npm start`: lokale ontwikkelserver op http://localhost:8080
- `npm run build`: site bouwen naar `_site/`

## Plan en voortgang

Werk in kleine stappen, elk via een goedgekeurde user story (zie "Werkwijze").
Laat na elke stap zien wat er is veranderd.

- [x] 1. Projectopzet: Eleventy, package.json, .gitignore, lege basislayout, README
- [x] 2. Basisstijl: kleuren, lettertypes, typografie en spacing als CSS-variabelen
- [x] 3. Header met menu (inclusief mobiel menu) en footer, gevuld vanuit site.yaml
- [x] 4. Home: hero met bosbeeld, naam, slogan en de knop "Bekijk de retraites"
- [~] 5. Online via GitHub Pages (workflow staat; Pages-bron moet op "GitHub Actions")

Vervolg in de goedgekeurde volgorde uit `docs/pagina-opzet.md`. Elke stap
wordt eerst een story in `stories/`.

- [x] 6. Menu en voettekst volgens de nieuwe sitemap, plus lege pagina's (US-16), story 001: ter review
- [x] 7. Retraite- en personendata met de voorjaarsretraite (US-18), story 003: ter review
- [x] 8. Home afmaken: intro, drie blokken, eerstvolgende retraite, ervaringen, drie routes (US-01 t/m US-04), story 020: ter review
- [x] 9. Retraites en events (US-07, story 004; sinds story 030 opgegaan in de Kalender) en de eventpagina met praktische informatie (US-08, story 008): ter review
- [x] 10. Kalender, als lijst per maand (US-09), story 004: ter review
- [x] 11. Wat en waarom (US-05, US-06), story 005: ter review
- [x] 12. Aanmelden (US-11 t/m US-13): drie stappen (story 017) en Google Forms met vooraf ingevulde retraite (story 018): ter review. Daan maakt het formulier en zet de link in `site.yaml`
- [x] 13. Contact, alleen het e-mailadres (US-15 ingeperkt, story 007): ter review
- [x] 14. Over de stichting (US-14, story 006, met voorbeeldgegevens), voorwaarden (US-17, story 015) en privacybeleid (story 016): ter review
- [~] 15. Controle: SEO-basis en beveiliging (stories 023–025): ter review. Nog te doen: beeldoptimalisatie (als er foto's zijn) en een laatste controle vóór de lancering
- [ ] 16. Later: Engels (US-19), maandweergave (US-10), eigen domein

Extra stories (buiten het stappenplan):

- [x] Story 002: stijlwisselaar met vier thema's (sinds story 037: Daan opzet 1 en 2, Vincent opzet 1 en 2): ter review. Zet hem uit vóór de lancering (`site.yaml`).
- [x] Story 009: "Zet in je agenda" (.ics per retraite): ter review
- [x] Story 010: ervaringen van deelnemers op Home en Wat en waarom (US-03): ter review
- [x] Story 011: galerij: vervallen, opgegaan in story 048
- [x] Story 012: "Is dit iets voor mij?" op Wat en waarom: ter review
- [x] Story 013: veelgestelde vragen op /vragen/: ter review
- [x] Story 022: vragen opgeschoond, maaltijden plantaardig, rol Begeleider, menu-item Veelgestelde vragen: ter review
- [x] Story 023: lettertypes zelf hosten, CSP, placeholders opgeruimd: ter review
- [x] Story 024: nachtelijke herbouw, 404-pagina, controle bij elke PR: ter review
- [x] Story 025: deelkaart, evenementgegevens, sitemap, favicon: ter review
- [x] Story 026: getekend landschap per stijl op Home, naam die geschreven wordt: ter review
- [x] Story 028: thema Penseel & papier vervangt Groen & goud: ter review
- [x] Story 027: overgangen tussen pagina's en alvast ophalen: ter review (animatie vervangen door 029)
- [x] Story 029: eigen overgang per stijl (Bos penseelstreek, Zand bladzijde, Ochtend vel papier): ter review
- [x] Story 030: Retraites uit het menu (Kalender is het overzicht), tekst gecentreerd en breder op de laptop, echt penseel bij Penseel & papier: ter review
- [x] Story 031: rustigere kaart voor begeleiders (foto en naam naast elkaar, bio eronder): ter review
- [x] Story 014: interesselijst "Houd me op de hoogte" (verborgen tot de formulierlink in site.yaml staat): ter review
- [x] Story 019: aankomst/vertrek, slapen en digitale rust op de eventpagina: ter review
- [x] Story 032: ademblok op Home (meeademen, dan de introductietekst) en plakkend scrollen op de laptop: ter review
- [x] Story 033: na de adempauze komt "Even uit de drukte" terug; de pagina plakt steviger (mandatory): ter review
- [x] Story 035: "Wat en waarom" wordt "Over ons" met subpagina's Onze filosofie, Ons aanbod en Over de stichting; ademkop "Adem kort met ons mee": ter review (story 034 is hierin opgegaan)
- [x] Story 036: foto van werk uit de retraite van 2025 als hero-achtergrond op Home (portret links, tekst rechts op de laptop, onderaan op de telefoon): ter review
- [x] Story 039: Daan opzet 1 (fris, zeegroen) en 2 (warm, roestbruin): witte bovenbalk, hero als band met proefkop "StilteSmederij" en collage van editie 1: ter review
- [x] Story 040: eigen icoon (aambeeld met ensō en vonk) naast "StilteSmederij" in Daan opzet 1 en 2: ter review
- [x] Story 037: stijlen per persoon (Daan opzet 1 en 2, Vincent opzet 1 en 2), elke stijl een eigen kenmerk, afspraak in CLAUDE.md en README: ter review
- [x] Story 041: Home rustiger (geen plakkend scrollen, ademblok en drie stappen weg, minder ruimte), geen bron onder de citaten, tweede versie van Daans bio in Daan opzet 2: ter review
- [x] Story 042: "Over ons" en "Onze filosofie" samen als "Even kennismaken"; "Over ons" alleen kop van het uitklapmenu; proefnaam "de StilteSmederij" in Daan opzet 2: ter review
- [x] Story 043: Daan opzet 1 en 2: paginakop in de bandkleur, "Even uit de drukte" links, retraitekaart in het midden, bio met "Lees verder"; prijs voorjaarsretraite € 650: ter review
- [x] Story 044: de officiële naam "de StilteSmederij" overal op de site (alle opzetten); proefnaam weg; Controle meldt de oude naam: ter review (bevat ook 040 en 043)
- [x] Story 045: alle opzetten dezelfde teksten en onderdelen, per opzet een eigen stijlbestand, en een controle die dat bewaakt: ter review
- [x] Story 046: naam wordt "de Stilte-smederij", aambeeld-icoon weg, "Ons aanbod" heet "Wat kun je verwachten" (adres blijft `/over-ons/aanbod/`): ter review
- [x] Story 047: volgorde Wat kun je verwachten, los aanbod en "Hoe het begon" naar Even kennismaken, vast menu, stichting verborgen: ter review
- [x] Story 048: vorige edities op de Kalender, met foto's en met wie we samenwerkten (`edities.yaml`): ter review
- [x] Story 049: links `[tekst](https://adres)` in aanbod, bio's, antwoorden en edities (filter `metLinks`); Daans aanbod "Live meditaties": ter review
- [x] Story 050: vorige editie "Schilderen op de Veluwe" met quotes bij de foto's in een kader (veld `quote`), "Mede mogelijk gemaakt door" met losse links: ter review
- [x] Story 051: "Kalender" heet "Retraites" (`/retraites/`), één knop "Bekijken", aanmelden op de pagina van de retraite met een meebewegend blok; Aanmelden, Veelgestelde vragen, Praktische informatie en "Verder kijken" weg; opgeruimd: ter review
- [x] Story 052: vier nieuwe huisstijlen (Stijl 1 t/m 4: Jasje, Krullen, Aambeeld, Smidse), eigen lettertype, Home met de visie, "Contact" uit het menu, oude stijlen opgeruimd: ter review
- [x] Story 053: "Snelle links" weg uit de voettekst: ter review
- [x] Story 054: op Home een quote van een deelnemer in plaats van "We zijn ervan overtuigd …"; in Stijl 1 en 3 alle tekst in ons eigen lettertype: ter review
- [x] Story 055: per pagina één map met teksten en foto's, foto's automatisch verkleind, `focus` voor de uitsnede op Home: ter review
- [ ] Story 021: retraites "in voorbereiding": in de wacht (nog niet tonen; Daan, 3 nov 2026)

## Menu

Home · Over ons (Even kennismaken · Wat kun je verwachten) · Retraites

"Over de stichting" komt terug onder Over ons zodra er een stichting is.
