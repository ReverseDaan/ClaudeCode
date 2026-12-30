# 046 — Naam met streepje, icoon weg, "Wat kun je verwachten"

**Status:** Concept
**Bron:** Daan, 30 dec 2026: "Ik wil graag de naam overal aanpassen naar Stile-smederij. Ook mag het icoon weg. 'Ons aanbod' mag aangepast worden naar 'Wat kun je verwachten'."
**Geldt voor:** alle vier de opzetten
**Afhankelijk van:** 040 (icoon), 044 (naam), 045 (gelijke stijlen)

## Story
Als **bezoeker**
wil ik **een naam die ik makkelijk lees en een menu dat zegt wat ik te weten kom**
zodat **ik snel begrijp wie jullie zijn en wat een retraite inhoudt**.

## Context
De naam staat op één plek (`site.yaml`), dus wijzigen werkt overal door. Het streepje geeft de naam ook een natuurlijke plek om af te breken; op smalle telefoons stond er in Daan opzet 1 "StilteSmeder-ij".

## Scope
**Wel:**
1. De naam wordt overal "de Stilte-smederij": "De Stilte-smederij" aan het begin van een zin, in het logo en het tabblad; "Stichting Stilte-smederij" in de stichtingsgegevens. Ook in zoekmachinegegevens, deelkaart-tekst en agenda-bestanden.
2. Het icoon (aambeeld met cirkel en vonk) verdwijnt naast de naam op Home in Daan opzet 1 en 2, en de tekening gaat uit de repo.
3. "Ons aanbod" wordt "Wat kun je verwachten": in het menu, als paginatitel en in de link op Even kennismaken.
4. De controle meldt de vorige schrijfwijze "StilteSmederij", zodat die niet terugkomt.
5. CLAUDE.md en README bijgewerkt.

**Niet:**
- Het adres van de pagina: dat blijft `/over-ons/aanbod/`, zodat bestaande links blijven werken
- De inhoud van die pagina
- Het icoontje in het browsertabblad (een penseelstreek, niet het aambeeld)
- Mailadres en domein

## Acceptatiecriteria
1. Nergens op de site staat nog "StilteSmederij" (tekst, titel, metagegevens, agenda-bestanden).
2. De naam staat met de juiste hoofdletter, en na "Stichting" zonder "de".
3. Het aambeeld staat in geen enkele opzet meer, en de naam staat op Home netjes uitgelijnd zonder lege plek.
4. Menu, paginatitel en de link op Even kennismaken tonen "Wat kun je verwachten"; "Ons aanbod" staat nergens meer op de site.
5. Op 375 px geen horizontaal scrollen en de naam breekt niet midden in een woord af; het menu past op 1200 px op één regel.
6. Controle en stijlcontrole groen.

## Technische aanpak (kort)
- `site.yaml` (naam, menu), `aanbod.md` (titel), `kennismaken.md` (link)
- `index.njk`, `stijlen/bos.css`, `stijlen/zand.css`: icoon weg; `icoon-smederij.njk` en `.svg` verwijderd
- `lib/controle.js`: vorige schrijfwijze melden

## Open vragen voor Daan
1. **Schrijfwijze:** je schreef "Stile-smederij". Ik ga uit van een tikfout en bedoeld "Stilte-smederij". Klopt dat, met een kleine s na het streepje?
2. **Weet Vincent hiervan?** "de StilteSmederij" is op 13 december als officiële naam vastgelegd.

## Definition of Done
- [ ] Alle acceptatiecriteria gehaald en per criterium gerapporteerd
- [ ] Alleen bestanden binnen de scope gewijzigd
- [ ] Geen echte persoonsgegevens, prijzen of data die niet bevestigd zijn
- [ ] Op mobiel en desktop gecontroleerd
- [ ] Status bijgewerkt naar `Gebouwd — ter review`
