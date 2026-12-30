# 050 — Vorige edities: quotes bij de foto's, links en nieuwe titel

**Status:** Gebouwd — ter review (goedgekeurd door Daan, 30 dec 2026)
**Bron:** Daan, 30 dec 2026, met een schermafdruk van de gewenste opzet (tekst boven de foto, foto's versprongen)
**Geldt voor:** alle vier de opzetten
**Afhankelijk van:** 048

## Story
Als **bezoeker**
wil ik **bij elke foto lezen wat een deelnemer ervan vond**
zodat **ik me kan voorstellen hoe zo'n retraite voelt**.

## Scope
**Wel:**
1. De regel van de editie wordt "**Schilderen op de Veluwe** juli 2025".
2. "Mede mogelijk gemaakt door" (was "Met wie we samenwerkten") komt bovenaan. De link staat los onder de naam, bijvoorbeeld "instagram.com/jurriaan.wesselink" (Daan, 30 dec 2026):
   - Jurriaan Wesselink: https://www.instagram.com/jurriaan.wesselink/
   - Govert van Loon: https://www.govertvanloon.com/
   - Lotte Bulters: https://www.instagram.com/zensations.lot (zonder de deelcode achter het vraagteken)
3. Quote en foto vormen samen één blok met een subtiel kader: de quote boven, de foto eronder.
4. Laptop: twee kolommen, waarvan de linker iets lager begint. Telefoon: alles onder elkaar.
5. In `edities.yaml` krijgt een foto een veld `quote`. Zonder quote staat alleen de foto in het kader.
6. De quotes en foto's die Daan aanlevert, verkleind en zonder extra gegevens zoals in 048.

**Niet:** de quotes op Home en Wat kun je verwachten; namen van deelnemers

## Quotes en foto's (Daan, 30 dec 2026)
| Foto | Quote |
|---|---|
| 0N4A1120 | Schilderen is iets waarvan ik dacht: 'dat kan ik echt niet, nooit gedaan' en door het te doen (…) stond ik versteld van het resultaat. |
| 0N4A1372 | Het gevoel dat boven komt als ik aan de retraite terugdenk is vooral liefde en dankbaarheid. Ik voel me echt gezegend dat ik dit heb mogen meemaken. |
| 0N4A1198 | De schildersessies vond ik uitdagend en inspirerend. |
| 0N4A0519 | Nieuwe vorm van aandacht of verdieping van aandacht, doorbraak in hoe mijn gedachten werken (…) |

## Acceptatiecriteria
1. Titel, volgorde en de drie links kloppen met punt 1 en 2.
2. Elke quote staat in hetzelfde kader als zijn eigen foto, ook op 375 px, en een blok breekt nooit over twee kolommen.
3. Quotes staan er zoals Daan ze aanlevert.
4. Elke foto is kleiner dan ca. 200 kB en heeft een beschrijving.
5. Geen horizontaal scrollen; controle en stijlcontrole groen.

## Antwoorden van Daan (30 dec 2026)
1. Variant B: de vijf eerdere foto's staan klein onder de quotes.
2. Iedereen heeft toestemming gegeven.
3. De twee schrijffouten zijn verbeterd.
4. Foto's in de chat aangeleverd. Van 0N4A1120 staat dezelfde uitsnede op de site als op Miro; 0N4A1372 is onderaan iets ingekort.

## Definition of Done
- [x] Alle acceptatiecriteria gehaald en per criterium gerapporteerd
- [x] Alleen bestanden binnen de scope gewijzigd
- [x] Geen echte persoonsgegevens, prijzen of data die niet bevestigd zijn
- [x] Op mobiel en desktop gecontroleerd
- [x] Status bijgewerkt naar `Gebouwd — ter review`

## Testresultaat (30 dec 2026)
| # | Resultaat |
|---|---|
| 1 | ✅ Titel, "Mede mogelijk gemaakt door" bovenaan en drie links los onder de naam |
| 2 | ✅ Elke quote staat met zijn foto in één kader, op 320, 375 en 1280 px |
| 3 | ✅ Quotes letterlijk, op de twee verbeterde schrijffouten na |
| 4 | ✅ Alle foto's onder 200 kB, met beschrijving en zonder extra gegevens in het bestand |
| 5 | ✅ Geen horizontaal scrollen, geen meldingen in de browser; beide controles groen |
