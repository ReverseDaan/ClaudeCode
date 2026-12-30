# 045 — Gelijk vertrekpunt: stijlen verschillen alleen in vormgeving

**Status:** Gebouwd — ter review (goedgekeurd door Daan, 30 dec 2026)
**Bron:** Daan, 30 dec 2026: "De stijlen zouden alleen een andere look & feel moeten geven, maar geen andere teksten of andere flow/structuur." Akkoord op het voorstel, met de keuzes hieronder.
**Geldt voor:** alle vier de opzetten
**Afhankelijk van:** 037 (stijlen per persoon), 039, 041 en 043 (de proeven die nu gelijk worden getrokken)

## Story
Als **Daan en Vincent, die samen een huisstijl gaan kiezen**
willen we **vier opzetten met precies dezelfde teksten, onderdelen en volgorde**
zodat **we alleen de vormgeving vergelijken en los van elkaar aan onze eigen opzetten kunnen werken**.

## Context
De inhoud was al gedeeld, maar door proeven in Daan opzet 1 en 2 waren er verschillen ontstaan in de zin onder de naam, de bio van Daan, de link naar de kalender en het kopje "Over ons".

## Scope
**Wel:**
1. Onder de naam op Home staat overal: "Waar stilte, natuur en verbinding samenkomen tot een groter geheel".
2. Daans bio is overal de langere versie uit Daan opzet 2, met "Lees verder" en de bijbehorende foto. De vorige versie vervalt.
3. Het kopje "Over ons" boven de titel staat in alle opzetten.
4. De link "Alle retraites in de kalender" staat in alle opzetten.
5. Elke opzet krijgt een eigen bestand: `src/css/stijlen/<code>.css`. `style.css` is alleen nog de gedeelde basis.
6. Een automatische controle in de workflow Controle: hij wordt rood als tekst, onderdelen of volgorde per opzet verschillen, of als een stijlbestand buiten zijn eigen opzet werkt.
7. Wat een opzet nodig heeft (lettertypes, het penseel bij de overgang) werkt ook als de stijlwisselaar uit staat.

**Mag verschillen (vormgeving):** kleuren, lettertypes, uitlijning, animaties, en de vormgeving bovenaan Home: collage of grote foto (met bijschrift), het icoon, de penseelstreek en het landschap. In de HTML staat daar `data-vorm` bij.

**Niet:**
- De vormgeving van een opzet veranderen
- De melding uit story 038 (wie wijzigt wiens opzet)

## Acceptatiecriteria
1. Op alle pagina's is de zichtbare tekst in de vier opzetten gelijk, op 375 en 1280 px; de volgorde van de blokken ook.
2. Pagina's waar de inhoud niet wijzigt, zien er in alle opzetten pixel voor pixel hetzelfde uit als voor deze story.
3. Met de stijlwisselaar uit heeft elke opzet, als eerste in de lijst, zijn eigen lettertype en kleuren.
4. De controle wordt rood bij: een tekst die in één opzet verborgen is, een blok dat in één opzet op een andere plek staat, tekst in een stijlbestand, en een regel voor de verkeerde opzet.
5. Geen horizontaal scrollen op 375 px; 0 CSP-meldingen; Controle groen.

## Technische aanpak (kort)
- `style.css` splitsen; de regels die Daan opzet 1 en 2 deelden staan nu in allebei de bestanden, zodat elke opzet op zichzelf staat
- `fonts-themas.css` gaat op in `fonts.css` (een browser haalt alleen de lettertypes op die een pagina gebruikt)
- `lib/stijlcontrole.js` bekijkt de gebouwde site in Chrome, via `playwright-core`

## Aannames (Daan kan dit terugdraaien)
- "De bio van mijn versie" is de langere bio uit Daan opzet 2.
- Over de kalenderlink is niets gezegd; die staat nu overal, net als "Over ons".
- Het icoon hoort bij de vormgeving en blijft dus alleen in Daan opzet 1 en 2.

## Definition of Done
- [x] Alle acceptatiecriteria gehaald en per criterium gerapporteerd
- [x] Alleen bestanden binnen de scope gewijzigd
- [x] Geen echte persoonsgegevens, prijzen of data die niet bevestigd zijn
- [x] Op mobiel en desktop gecontroleerd
- [x] Status bijgewerkt naar `Gebouwd — ter review`

## Testresultaat (30 dec 2026)
| # | Resultaat |
|---|---|
| 1 | ✅ 12 pagina's × 4 opzetten × 375 en 1280 px: zelfde tekst, onderdelen en volgorde (`lib/stijlcontrole.js`) |
| 2 | ✅ Voor en na vergeleken met schermafbeeldingen: na het splitsen verschilden alleen pagina's waar de inhoud wijzigt (70 van 96 gelijk). Daarna is in Daan opzet 1 de paginatitel op de telefoon iets kleiner gemaakt, zie 5 |
| 3 | ✅ Gebouwd met de wisselaar uit en elke opzet om de beurt als eerste: eigen kleuren en koplettertype, en het penseel bij Vincent opzet 1 |
| 4 | ✅ Vijf fouten expres gemaakt (verborgen tekst, andere volgorde, tekst in CSS, regel voor de verkeerde opzet, regel voor één opzet in de basis): vijf keer rood |
| 5 | ✅ Geen horizontaal scrollen, 0 fouten in de browser. De retraitepagina was in Daan opzet 1 op de telefoon al 10 px te breed door de lange titel; dat is hersteld |

## Gezien, niet gewijzigd (vormgeving)
- Vincent opzet 1: de blauwe naam op de donkere foto is slecht leesbaar.
- Daan opzet 1: op een smalle telefoon breekt de naam af als "StilteSmeder-ij".
