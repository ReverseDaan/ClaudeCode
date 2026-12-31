# 053 — "Snelle links" weg uit de voettekst

**Status:** Gebouwd — ter review (goedgekeurd door Daan op 31 dec 2026)
**Bron:** Daan, 31 dec 2026
**Geldt voor:** alle vier de stijlen
**Afhankelijk van:** 052

## Story
Als **bezoeker**
wil ik **onderaan de pagina alleen zien wat niet al in het menu staat**
zodat **de voettekst rustig is**.

## Context
De links onder "Snelle links" zijn dezelfde als in het menu, en het menu blijft bij het scrollen in beeld.

## Scope
**Wel:**
- Het kopje "Snelle links" met de links eronder verdwijnt op elke pagina.
- Op de laptop staan de naam (links) en het mailadres (rechts) daarna naast elkaar, zonder leeg gat ertussen. Op de telefoon staan ze onder elkaar.
- De uitleg in `site.yaml` die "Snelle links" noemt, wordt bijgewerkt.

**Niet:** de naam, de zin eronder, het mailadres, het jaartal, privacybeleid en algemene voorwaarden. Die blijven staan. Dit wijkt af van `docs/siteplan.md`, dat snelle links noemt; het siteplan is een momentopname en blijft ongewijzigd.

## Acceptatiecriteria
1. Op geen enkele pagina staat nog "Snelle links" of de lijst met menulinks in de voettekst.
2. De naam, het mailadres, privacybeleid en algemene voorwaarden staan er nog en werken.
3. De voettekst ziet er in de vier stijlen verzorgd uit op 375 en 1280 px, zonder horizontaal scrollen.
4. Controle en stijlcontrole zijn groen.

## Technische aanpak (kort)
`footer.njk` (blok weg), `style.css` (twee kolommen in plaats van drie), `site.yaml` (commentaar).

## Open vragen voor Daan
Geen.

## Definition of Done
- [x] Alle acceptatiecriteria gehaald en per criterium gerapporteerd
- [x] Alleen bestanden binnen de scope gewijzigd
- [x] Geen echte persoonsgegevens, prijzen of data die niet bevestigd zijn
- [x] Op mobiel en desktop gecontroleerd
- [x] Status bijgewerkt naar `Gebouwd — ter review`
