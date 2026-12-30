# 051 — "Lees verder" weg

**Status:** Concept
**Bron:** Daan, 30 dec 2026: "Op alle plekken mag 'verder lezen' weg"
**Geldt voor:** alle vier de opzetten
**Afhankelijk van:** 043, 045 en 047 ("Verder lezen" op Even kennismaken is daar al verwijderd)

## Story
Als **bezoeker**
wil ik **een bio in één keer kunnen lezen**
zodat **ik niet hoef te klikken om Daan en Vincent te leren kennen**.

## Scope
**Wel:**
1. De knop "Lees verder" / "Minder tonen" bij de bio's verdwijnt, op Even kennismaken en op de pagina van de voorjaarsretraite. De hele bio staat er meteen.
2. De CSS en de uitleg in `personen.yaml` die erbij hoorden, gaan ook weg.

**Niet:**
- De tekst van de bio's inkorten
- Het blok "Verder kijken" onderaan Home, tenzij Daan dat ook bedoelt (vraag 1)
- Uitklappen bij Veelgestelde vragen en Vorige edities

## Acceptatiecriteria
1. "Lees verder", "Verder lezen" en "Minder tonen" staan nergens meer op de site.
2. Alle alinea's van een bio zijn direct zichtbaar, ook op 375 px.
3. Controle en stijlcontrole groen.

## Technische aanpak (kort)
- `personen-lijst.njk`: alle alinea's onder elkaar; `.lees-verder` uit `style.css`

## Open vragen voor Daan
1. Moet "Verder kijken" onderaan Home (de links naar Over ons en Kalender) ook weg?

## Definition of Done
- [ ] Alle acceptatiecriteria gehaald en per criterium gerapporteerd
- [ ] Alleen bestanden binnen de scope gewijzigd
- [ ] Geen echte persoonsgegevens, prijzen of data die niet bevestigd zijn
- [ ] Op mobiel en desktop gecontroleerd
- [ ] Status bijgewerkt naar `Gebouwd — ter review`
