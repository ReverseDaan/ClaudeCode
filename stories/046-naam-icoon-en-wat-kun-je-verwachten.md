# 046 — Naam met streepje, icoon weg, "Wat kun je verwachten"

**Status:** Gebouwd — ter review (goedgekeurd door Daan, 30 dec 2026)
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

## Antwoorden van Daan (30 dec 2026)
1. "Stile" was een tikfout; het is "Stilte-smederij", met een kleine s.
2. Daan en Vincent zijn het samen eens over de nieuwe schrijfwijze.

## Definition of Done
- [x] Alle acceptatiecriteria gehaald en per criterium gerapporteerd
- [x] Alleen bestanden binnen de scope gewijzigd
- [x] Geen echte persoonsgegevens, prijzen of data die niet bevestigd zijn
- [x] Op mobiel en desktop gecontroleerd
- [x] Status bijgewerkt naar `Gebouwd — ter review`

## Testresultaat (30 dec 2026)
| # | Resultaat |
|---|---|
| 1 | ✅ "StilteSmederij" komt in de gebouwde site niet meer voor, ook niet in de agenda-bestanden |
| 2 | ✅ "De Stilte-smederij", "Met de Stilte-smederij…" en "Stichting Stilte-smederij" |
| 3 | ✅ Icoon weg; de naam staat links uitgelijnd met de zin eronder |
| 4 | ✅ Menu, titel en link aangepast; "Ons aanbod" komt niet meer voor |
| 5 | ✅ Geen horizontaal scrollen; de naam breekt alleen op het streepje af; menu op één regel op 1200 px |
| 6 | ✅ Beide controles groen |

Extra, voor alle opzetten: het logo is op de telefoon iets kleiner. Door de langere naam viel de menuknop in Daan opzet 1 en Vincent opzet 1 anders op een tweede regel. Vanaf 360 px past het nu; op 320 px staat de knop in die twee opzetten nog onder het logo.
