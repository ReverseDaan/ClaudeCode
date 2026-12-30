# 047 — Pagina's herschikken, vast menu en de stichting verborgen

**Status:** Concept
**Bron:** Daan, 30 dec 2026
**Geldt voor:** alle vier de opzetten
**Afhankelijk van:** 046 (naam en "Wat kun je verwachten")

## Story
Als **bezoeker die overweegt mee te gaan**
wil ik **eerst lezen wat de retraite is en wat anderen ervan vonden, met het menu altijd bij de hand**
zodat **ik makkelijk rondkijk en niets lees over een stichting die er nog niet is**.

## Scope
**Wel:**
1. **Wat kun je verwachten:** "Zo kan een dag eruitzien" gaat naar onder de quotes. De volgorde wordt: Retraites · Is dit iets voor mij? · Wat deelnemers zeggen · Zo kan een dag eruitzien.
2. **Individueel aanbod** verhuist naar onderaan Even kennismaken, onder "Wie wij zijn". De intro van Wat kun je verwachten verwijst er niet meer naar.
3. **Even kennismaken:** het deel "Verder lezen" verdwijnt.
4. **Vast menu:** de bovenbalk blijft in beeld bij het scrollen, op laptop en telefoon. Een opengeklapt menu op de telefoon blijft helemaal bereikbaar.
5. **Stichting verborgen** met één schakelaar in `stichting.yaml` (`tonen: false`). Zolang die uit staat:
   - geen "Over de stichting" in het menu, bij de snelle links onderaan en bij "Verder kijken" op Home;
   - geen KvK, RSIN en zetel in de voettekst (dat zijn nu verzonnen voorbeeldgegevens);
   - de pagina zelf wordt niet gepubliceerd. De tekst blijft bewaard in de repo.

**Niet:**
- De tekst van het individuele aanbod (die is nog voorbeeldtekst, en blijft zo gemarkeerd)
- De vormgeving per opzet

## Acceptatiecriteria
1. De volgorde op Wat kun je verwachten is zoals bij punt 1; het individuele aanbod staat daar niet meer.
2. Even kennismaken eindigt met het individuele aanbod; "Verder lezen" is weg.
3. Bij scrollen blijft de bovenbalk bovenaan staan, op 375 en 1280 px, in alle opzetten. Kopjes vallen niet achter de balk als je naar een plek op de pagina springt.
4. Op 375 × 667 px is elk item in het opengeklapte menu bereikbaar.
5. Nergens op de site staat nog een link naar de stichting, of een KvK- of RSIN-nummer. Met `tonen: true` komt alles terug.
6. Controle en stijlcontrole groen.

## Technische aanpak (kort)
- `aanbod.md`, `kennismaken.md`: volgorde; `routes.njk` vervalt als niets hem meer gebruikt
- `stichting.yaml`: schakelaar; `header.njk`, `footer.njk`, `index.njk`, `stichting.md` en `sitemap.njk` kijken ernaar
- `style.css`: `position: sticky` voor de bovenbalk (geen JavaScript nodig)

## Inhoud
| Onderdeel | Tekst | Status |
|---|---|---|
| Intro Wat kun je verwachten | "Een paar dagen vertragen, in een kleine groep in de natuur. Zo ziet dat eruit." | Voorstel |

## Open vragen voor Daan
1. Is de nieuwe intro hierboven goed?
2. Op de stichtingspagina staat ook "Hoe het begon" (je reis door India en de houtskoolcursus). Dat verdwijnt nu mee. Wil je dat stukje op Even kennismaken? Voorstel: nog niet, tenzij je het zegt.

## Definition of Done
- [ ] Alle acceptatiecriteria gehaald en per criterium gerapporteerd
- [ ] Alleen bestanden binnen de scope gewijzigd
- [ ] Geen echte persoonsgegevens, prijzen of data die niet bevestigd zijn
- [ ] Op mobiel en desktop gecontroleerd
- [ ] Status bijgewerkt naar `Gebouwd — ter review`
