# 049 — Links in gewone teksten, en Daans aanbod afmaken

**Status:** Gebouwd — ter review (goedgekeurd door Daan, 30 dec 2026)
**Bron:** Daan, 30 dec 2026: een klikbare link naar https://meditatieinstituut.nl/LIVE/ in zijn persoonlijke aanbod
**Geldt voor:** alle vier de opzetten (inhoud)
**Afhankelijk van:** 047

## Story
Als **Daan of Vincent**
wil ik **in een tekst zelf een link kunnen typen**
zodat **bezoekers kunnen doorklikken, zonder dat ik code hoef aan te passen**.

## Scope
**Wel:**
1. In deze teksten wordt `[tekst](https://adres)` een klikbare link: het losse aanbod (`aanbod.yaml`), de bio's (`personen.yaml`), de antwoorden (`vragen.yaml`) en de tekst van een vorige editie (`edities.yaml`).
2. Alleen links met `https://`, `mailto:` of een pagina van de site zelf (`/kalender/`) werken; andere code blijft gewone tekst.
3. Daans aanbod in `aanbod.yaml`:
   - tekst volgens de tabel hieronder, met de link;
   - `voorbeeld: false`, zodat de melding "Dit aanbod is er nog niet" verdwijnt.
4. Uitleg met een voorbeeld bovenin die vier bestanden en in de README.

**Niet:** andere opmaak in YAML (vet, lijstjes); links in koppen, knoppen en het menu

## Inhoud
| Onderdeel | Tekst | Status |
|---|---|---|
| Titel | "Live meditaties" (nu: "Persoonlijk begeleide meditatie") | Akkoord Daan, 30 dec 2026 |
| Alinea 1 | "Ik geef live meditaties in de LIVE-serie van het Nederlands Meditatie Instituut." | Tekst van Daan, typfout hersteld |
| Alinea 2 | "Bekijk mijn pagina op de [website van het Nederlands Meditatie Instituut](https://meditatieinstituut.nl/LIVE/)." | Tekst van Daan, met link |

## Acceptatiecriteria
1. In Daans aanbod op Even kennismaken is "website van het Nederlands Meditatie Instituut" klikbaar en gaat naar het juiste adres.
2. De voorbeeldmelding staat er niet meer.
3. Een link in een bio, een antwoord en een editietekst werkt ook; HTML in zo'n tekst blijft zichtbaar als tekst.
4. Controle en stijlcontrole groen.

## Technische aanpak (kort)
- Eén filter `metLinks` in `eleventy.config.js`, gebruikt in de vier templates

## Definition of Done
- [x] Alle acceptatiecriteria gehaald en per criterium gerapporteerd
- [x] Alleen bestanden binnen de scope gewijzigd
- [x] Geen echte persoonsgegevens, prijzen of data die niet bevestigd zijn
- [x] Op mobiel en desktop gecontroleerd
- [x] Status bijgewerkt naar `Gebouwd — ter review`

## Testresultaat (30 dec 2026)
| # | Resultaat |
|---|---|
| 1 | ✅ De link staat in Daans aanbod en gaat naar https://meditatieinstituut.nl/LIVE/ |
| 2 | ✅ De voorbeeldmelding is weg |
| 3 | ✅ Met proefteksten getest in een bio, een antwoord en een editie: links werken, HTML en `javascript:` blijven gewone tekst |
| 4 | ✅ Beide controles groen |

## Gezien, niet gewijzigd
- Op de site van het instituut staat de naam "Meditatie Instituut Nederland", en Daan heeft er een eigen pagina: https://meditatieinstituut.nl/daan/.
