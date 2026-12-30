# 048 — Vorige edities in de kalender

**Status:** Gebouwd — ter review (goedgekeurd door Daan, 30 dec 2026)
**Bron:** Daan, 30 dec 2026; Miro, frame "De Stiltesmederij.nl", "Eerdere retraites" (namen met links)
**Geldt voor:** alle vier de opzetten
**Afhankelijk van:** 047. Vervangt 011 (galerij).

## Story
Als **bezoeker die ons nog niet kent**
wil ik **zien hoe een vorige retraite was en met wie jullie werkten**
zodat **ik een echt beeld krijg en vertrouwen heb om me aan te melden**.

## Scope
**Wel:**
1. Onder de komende retraites op Kalender komt een deel "Vorige edities", nieuwste bovenaan.
2. Elke editie is een regel met titel, periode en plaats. Klik je erop, dan klapt hij open; hij begint dicht.
3. Opengeklapt: een korte tekst, de foto's in een raster en "Met wie we samenwerkten" (rol, naam, link als die er is).
4. Eén bestand, `src/_data/edities.yaml`, met uitleg. Een editie toevoegen is een blok kopiëren.
5. Foto's verkleind (max. ca. 200 kB, kleinere versie voor de telefoon), zonder locatiegegevens in het bestand, met een beschrijving voor wie ze niet ziet.

**Niet:** foto's schermvullend openen; namen van deelnemers

## Inhoud
| Onderdeel | Waarde | Status |
|---|---|---|
| Titel | Eerste editie: zomer 2025 | Akkoord |
| Periode en plaats | juli 2025, de Veluwe | Akkoord; exacte data kunnen later |
| Tekst | "Vijf dagen op de Veluwe, met meditatie, yoga, schilderen en veel tijd in de natuur." | Bestaande tekst |
| Kunstenaar | Jurriaan Wesselink | Daan; link volgt |
| Foto's | Govert van Loon | Daan |
| Klankenbad | Lotte Bulters | Daan |
| Foto's (bestanden) | Lunch in het bos, schilderen bij de vijver, handpan, portretten, ontbijt | Daan; een dubbele foto van de portretten is weggelaten |

## Acceptatiecriteria
1. De editie staat onder de komende retraites, begint dicht en opent met muis, toetsenbord en zonder JavaScript.
2. Alle aangeleverde foto's staan erin, elk kleiner dan ca. 200 kB, met beschrijving, en worden pas geladen als dat nodig is.
3. De drie namen staan er met hun rol, en met link waar die bekend is.
4. Werkt op 375 px zonder horizontaal scrollen; tekst en volgorde gelijk in alle opzetten.
5. Controle en stijlcontrole groen.

## Technische aanpak (kort)
- `edities.yaml`, een partial `vorige-edities.njk` met `<details>` (zoals bij de veelgestelde vragen), `kalender.njk`, foto's in `src/images/edities/2025-zomer/`

## Antwoorden van Daan (30 dec 2026)
1. Foto's aangeleverd. Eén was dubbel (0N4A0268 en een uitsnede daarvan); het volledige origineel staat op de site.
2. Iedereen heeft toestemming gegeven.
3. De links van de kunstenaars volgen later.

## Definition of Done
- [x] Alle acceptatiecriteria gehaald en per criterium gerapporteerd
- [x] Alleen bestanden binnen de scope gewijzigd
- [x] Geen echte persoonsgegevens, prijzen of data die niet bevestigd zijn
- [x] Op mobiel en desktop gecontroleerd
- [x] Status bijgewerkt naar `Gebouwd — ter review`

## Testresultaat (30 dec 2026)
| # | Resultaat |
|---|---|
| 1 | ✅ Onder de komende retraites, begint dicht, opent met muis en toetsenbord en zonder JavaScript |
| 2 | ✅ Vijf foto's, elk onder 200 kB, zonder extra gegevens in het bestand, met beschrijving; pas geladen als je de editie opent |
| 3 | ✅ Drie namen met rol. Links: één regel per persoon toevoegen in `edities.yaml` |
| 4 | ✅ Geen horizontaal scrollen; tekst en volgorde gelijk in alle opzetten. De stijlcontrole klapt nu ook uitklapblokken open, zodat die tekst wordt meegenomen |
| 5 | ✅ Beide controles groen |

Op de lunchfoto stond de naam van een deelnemer op een glas; dat plekje is vervaagd.
