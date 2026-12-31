# 055 — Per pagina één map met teksten en foto's

**Status:** Gebouwd — ter review (goedgekeurd door Daan op 31 dec 2026)
**Bron:** Daan, 31 dec 2026
**Geldt voor:** alle vier de stijlen (de site ziet er vrijwel hetzelfde uit; alleen de uitsnede van foto's op Home kan iets verschuiven)
**Afhankelijk van:** 048, 052, 054

## Story
Als **Daan of Vincent**
wil ik **per pagina één map openen waarin alle teksten en foto's van die pagina staan**
zodat **we zelf iets kunnen aanpassen zonder te zoeken of te rekenen met afmetingen**.

## Context
Nu staan de teksten verspreid over `src/_data/`, losse bestanden en `src/retraites/`, en de foto's in `src/images/`. Van elke foto moet er ook een kleine versie zijn en moeten de afmetingen met de hand worden ingevuld.

## Scope
**Wel:**

1. **Nieuwe mappen**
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
    ├── aanmelden.yaml               de drie stappen
    ├── vorige-edities.yaml
    ├── komende-retraites/           één bestand per retraite
    └── fotos/
        └── 2025-zomer/
```
2. **Foto's automatisch:** je uploadt één foto (JPG of PNG). Bij het bouwen maakt de site zelf kleinere versies, leest de afmetingen uit, zet de foto rechtop en haalt verborgen gegevens zoals de locatie uit de versies op de site. De `-klein`-bestanden en de velden voor breedte en hoogte vervallen.
3. **Bijsnijden op Home:** het vak houdt zijn vorm. Per foto kies je in `teksten.yaml` met `focus` welk deel in beeld blijft: `links`, `midden` of `rechts`, met `boven`, `midden` of `onder` (bijv. `"rechts boven"`). Laat je het weg, dan is het `midden`. Dit vervangt de instellingen per stijl.
4. **Eigen kopie:** foto's die op Home én Retraites staan, komen in beide mappen.
5. **Begeleiders** staan in `kennismaken/`; de pagina van een retraite gebruikt dezelfde gegevens.
6. **Duidelijke meldingen:** ontbreekt een foto, of is het bestandstype niet geschikt (zoals HEIC), dan stopt het bouwen met een Nederlandse melding die zegt welk bestand het is. De online site blijft dan zoals hij was. Is een foto smaller dan 1000 pixels, dan komt er alleen een waarschuwing (voor een begeleider ligt die grens op 320, want die foto staat klein op de site).
7. **Uitleg:** README (tekst wijzigen, foto vervangen, retraite toevoegen, in GitHub zelf) en CLAUDE.md. Oude bestanden en mappen gaan weg.

**Niet:**
- Andere teksten, webadressen, menu of vormgeving.
- `site.yaml` (naam, mailadres, menu, formulierlinks) en `stichting.yaml` blijven in `src/_data/`, want die horen bij meerdere pagina's.
- Contact, privacybeleid, algemene voorwaarden en "niet gevonden" blijven losse bestanden in `src/`.
- Een invulscherm (CMS). Dat kan later bovenop deze mappen.

## Acceptatiecriteria
1. Elke tekst en foto van Home, Even kennismaken, Wat kun je verwachten en Retraites staat in de map van die pagina.
2. De tekst op elke pagina is letterlijk gelijk aan nu, en alle webadressen zijn gelijk.
3. In de vier stijlen is de vormgeving gelijk aan nu op 375 en 1280 px, op de uitsnede van foto's op Home na. Gezichten blijven daar goed in beeld.
4. **Gegeven** een foto met andere afmetingen (staand, liggend, klein of heel groot), **wanneer** je hem onder dezelfde naam opslaat, **dan** wordt hij op Home bijgesneden en op Retraites helemaal getoond. Hij wordt nergens uitgerekt en je hoeft geen getallen aan te passen.
5. Een ontbrekende foto en een HEIC-bestand geven de melding uit punt 6.
6. Foto's die de site verstuurt zijn hooguit ca. 200 kB en bevatten geen locatiegegevens.
7. Controle en stijlcontrole zijn groen; er blijven geen ongebruikte bestanden over.

## Inhoud en placeholders
Geen nieuwe inhoud. Wat nu "volgt" of voorbeeldtekst is, blijft dat.

## Technische aanpak (kort)
`eleventy.config.js` leest de YAML-bestanden uit de paginamappen. Voor de foto's komt er één pakket bij, `@11ty/eleventy-img`, van de makers van Eleventy. Verder wijzigen de templates, `lib/controle.js`, de stijlbestanden (alleen de uitsnede) en de uitleg.

**Let op:** de foto die je uploadt, blijft als origineel in GitHub staan, met de gegevens die erin zitten.

## Open vragen voor Daan
Geen. Besloten op 31 dec 2026: Markdown voor lopende tekst met YAML voor lijstjes, eigen kopie per pagina, en begeleiders bij Even kennismaken.

## Definition of Done
- [x] Alle acceptatiecriteria gehaald en per criterium gerapporteerd
- [x] Alleen bestanden binnen de scope gewijzigd
- [x] Geen echte persoonsgegevens, prijzen of data die niet bevestigd zijn
- [x] Op mobiel en desktop gecontroleerd
- [x] Status bijgewerkt naar `Gebouwd — ter review`
