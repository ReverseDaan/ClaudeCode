# 044 — De officiële naam: de StilteSmederij

**Status:** Gebouwd — ter review (goedgekeurd door Daan, 13 dec 2026)
**Bron:** Daan, 13 dec 2026: de naam van de organisatie is officieel "de StilteSmederij"
**Geldt voor:** alle vier de opzetten (de naam is inhoud)
**Afhankelijk van:** 040 (icoon) en 043 (paginakop); deze branch bevat die twee, omdat hun pull requests (#22 en #25) nog open stonden

## Story
Als **bezoeker**
wil ik **overal op de site dezelfde, echte naam zien**
zodat **ik weet bij wie ik ben en de naam onthoud**.

## Scope
**Wel:**
1. `site.yaml`: `naam: "de StilteSmederij"`. Het veld `proefnaam` en de proefconstructie (twee namen, per opzet één zichtbaar) verdwijnen.
2. Schrijfwijze: in lopende tekst "de StilteSmederij", aan het begin van een zin, als logo, in de titel van het tabblad, de deelkaart, de agenda-bestanden en de gegevens voor zoekmachines "De StilteSmederij", na "Stichting" zonder lidwoord ("Stichting StilteSmederij").
3. De hero van Daan opzet 1 en 2 toont "De StilteSmederij" met het icoon (de proefkop gebruikt nu de echte naam). In Vincent opzet 1 en 2 wordt de geschreven naam in de hero ook "De StilteSmederij".
4. CLAUDE.md: de naam is besloten; "Naam" verdwijnt uit "Nog te beslissen" (domein blijft open). README en de kop van `style.css` zonder de oude naam.
5. Het mailadres blijft stillnessandstrokes@gmail.com tot er hosting en een nieuw adres is (Daan, 13 dec 2026).

**Niet:**
- De foto's uit de moodboard op de site (de rechten zijn niet geregeld; zie de chat)
- Het mailadres, het domein of de naam van de repo

## Acceptatiecriteria
1. Nergens op de site staat nog "Stillness and Strokes" (tekst, titel, metagegevens, gegevens voor zoekmachines, agenda-bestanden), in geen enkele opzet; alleen het mailadres bevat nog de oude naam.
2. De naam staat met de juiste hoofdletter: "De StilteSmederij" aan het begin van een zin, in het logo en het tabblad; "de StilteSmederij" midden in een zin; "Stichting StilteSmederij" in de stichtingsgegevens.
3. Controle groen; 0 CSP-meldingen.

## Technische aanpak (kort)
- `eleventy.config.js`: filter `naam` (tekst) met de vormen `begin` en `stichting`; `naamHtml` blijft bestaan als dezelfde filter, zodat bestaande teksten blijven werken
- `base.njk`, `index.njk`, `lib/retraites.js` (gegevens voor zoekmachines), `agenda.njk`: de naam met hoofdletter
- `style.css`: sectie 20 (proefnaam) weg
- `lib/controle.js`: melding als de oude naam nog in een pagina staat (behalve in het mailadres)
- Testen: Controle; daarna de live site in de ingebouwde browser

## Definition of Done
- [x] Alle acceptatiecriteria gehaald en per criterium gerapporteerd
- [x] Alleen bestanden binnen de scope gewijzigd
- [x] Geen echte persoonsgegevens, prijzen of data die niet bevestigd zijn
- [ ] Op mobiel en desktop gecontroleerd
- [x] Status bijgewerkt naar `Gebouwd — ter review`

## Testresultaat (13 dec 2026)
| # | Resultaat |
|---|---|
| 1 | ✅ De workflow Controle (groen) controleert nu elke pagina op "Stillness and Strokes" (buiten het mailadres) en vond niets. In de code staat de oude naam alleen nog in het mailadres |
| 2 | ✅ In de code: logo, voettekst, tabblad, deelkaart, agenda en zoekmachines via `naam("begin")` ("De StilteSmederij"); lopende tekst via `naam` ("de StilteSmederij"); stichtingsgegevens via `naam("stichting")` ("StilteSmederij"). Na het mergen bekijkt Claude de live site |
| 3 | ✅ Controle groen; geen `style`-attributen of inline scripts toegevoegd |
