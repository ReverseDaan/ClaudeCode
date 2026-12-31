# 054 — Quote van een deelnemer, en alle tekst in ons handschrift bij Stijl 1 en 3

**Status:** Gebouwd — ter review (goedgekeurd door Daan op 31 dec 2026, met de quote op Home)
**Bron:** Daan, 31 dec 2026
**Afhankelijk van:** 052 (huisstijlen en eigen lettertype)
**Geldt voor:** de quote in alle vier de stijlen (teksten zijn overal gelijk); het lettertype alleen in Stijl 1 (`jasje`) en Stijl 3 (`aambeeld`)

## Story
Als **bezoeker**
wil ik **de woorden van een echte deelnemer lezen, en in Stijl 1 en 3 alles in het handschrift van de Stilte-smederij**
zodat **de site persoonlijk en ambachtelijk aanvoelt**.

## Context
Op Home staat op het gekleurde vlak een eigen zin: "We zijn ervan overtuigd dat wie zijn creatieve kracht omarmt, …". Daan wil daar de tweede quote uit zijn lijst. In Stijl 1 en 3 staat de lopende tekst nu nog in Alegreya Sans.

## Scope
**Wel:**
- Home: de zin "We zijn ervan overtuigd dat wie zijn creatieve kracht omarmt, …" wordt vervangen door de tweede quote uit Daans lijst.
- Stijl 1 en 3: alle letters op alle pagina's in Stilte-smederij Hand, ook menu, knoppen, lopende tekst en voettekst. "volgt" staat daar rechtop, want ons handschrift is nooit cursief.
- De regel over typografie in CLAUDE.md krijgt deze uitzondering.
- Stijl 1 en 3: lange woorden in tabellen en het mailadres mogen afbreken, omdat het handschrift breder is en de pagina op de telefoon moet passen (criterium 5; gevonden bij het bouwen).

**Niet (expliciet buiten deze story):**
- Stijl 2 en 4, lettergroottes, kleuren en indeling.
- De andere quotes uit de lijst, de quote onderaan Home, en de quotes op Wat kun je verwachten en Retraites.
- De quote "Wie zijn creatieve kracht omarmt, …" op Even kennismaken. Die blijft staan.

## Acceptatiecriteria
1. **Gegeven** Home, **wanneer** je bij het gekleurde vlak met de grote zin komt, **dan** staat daar in alle stijlen de nieuwe quote, en de oude zin niet meer. Op Even kennismaken staat de quote er nog.
2. In Stijl 1 en 3 staat op elke pagina geen letter meer in Alegreya Sans.
3. Stijl 2 en 4 zien er, op de quote na, precies hetzelfde uit als nu.
4. Geen andere tekst op de site is gewijzigd.
5. Werkt op 375 en 1280 px zonder horizontaal scrollen; Controle en stijlcontrole zijn groen.

## Inhoud en placeholders
| Onderdeel | Tekst/waarde | Definitief of placeholder? |
|---|---|---|
| Quote | "Nieuwe vorm van aandacht of verdieping van aandacht, doorbraak in hoe mn gedachten werken (…)" | Letterlijk uit de lijst |

## Technische aanpak (kort)
`src/_data/home.yaml` en `src/index.njk` (quote), `src/css/stijlen/jasje.css` en `aambeeld.css` (lettertype van de lopende tekst), `CLAUDE.md` (regel en voortgang).

## Besluiten van Daan (31 dec 2026)
1. De quote komt op Home; Even kennismaken blijft zoals het is.
2. Op "mn" of "mijn" kwam geen antwoord. De quote staat er daarom letterlijk ("mn"), zoals in de goedgekeurde tabel. Op Retraites staat dezelfde quote met "mijn".

## Definition of Done
- [x] Alle acceptatiecriteria gehaald en per criterium gerapporteerd
- [x] Alleen bestanden binnen de scope gewijzigd
- [x] Geen echte persoonsgegevens, prijzen of data die niet bevestigd zijn
- [x] Op mobiel en desktop gecontroleerd
- [x] Status bijgewerkt naar `Gebouwd — ter review`
