# 048 — Vorige edities in de kalender

**Status:** Concept (wacht op de foto's)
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
| Titel | Eerste editie: zomer 2025 | Voorstel |
| Periode en plaats | juli 2025, de Veluwe | Exacte data en plek: zie vraag 3 |
| Tekst | "Vijf dagen op de Veluwe, met meditatie, yoga, schilderen en veel tijd in de natuur." | Bestaande tekst |
| Kunstenaar | Jurriaan Wesselink, https://www.jurriaanwesselink.com/ | Daan; link uit Miro |
| Foto's | Govert van Loon | Daan |
| Klankenbad | Lotte Bulters | Daan |
| Foto's (bestanden) | — | Nog niet ontvangen |

## Acceptatiecriteria
1. De editie staat onder de komende retraites, begint dicht en opent met muis, toetsenbord en zonder JavaScript.
2. Alle aangeleverde foto's staan erin, elk kleiner dan ca. 200 kB, met beschrijving, en worden pas geladen als dat nodig is.
3. De drie namen staan er met hun rol, en met link waar die bekend is.
4. Werkt op 375 px zonder horizontaal scrollen; tekst en volgorde gelijk in alle opzetten.
5. Controle en stijlcontrole groen.

## Technische aanpak (kort)
- `edities.yaml`, een partial `vorige-edities.njk` met `<details>` (zoals bij de veelgestelde vragen), `kalender.njk`, foto's in `src/images/edities/2025-zomer/`

## Open vragen voor Daan
1. **Foto's:** ze zijn niet meegekomen met je bericht. Wil je ze opnieuw bijvoegen?
2. **Toestemming per foto:** op het aanmeldformulier van 2025 kon je kiezen tussen "ja", "alleen groepsfoto's op afstand" en "nee". Klopt dat bij iedereen die herkenbaar in beeld is? En zijn Jurriaan, Govert en Lotte akkoord met hun naam op de site, en Govert met het gebruik van zijn foto's?
3. Exacte data en naam van de locatie erbij, of alleen "juli 2025, de Veluwe"?
4. Willen Govert en Lotte ook een link?

## Definition of Done
- [ ] Alle acceptatiecriteria gehaald en per criterium gerapporteerd
- [ ] Alleen bestanden binnen de scope gewijzigd
- [ ] Geen echte persoonsgegevens, prijzen of data die niet bevestigd zijn
- [ ] Op mobiel en desktop gecontroleerd
- [ ] Status bijgewerkt naar `Gebouwd — ter review`
