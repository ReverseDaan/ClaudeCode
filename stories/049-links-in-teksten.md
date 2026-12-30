# 049 — Links in gewone teksten, en Daans aanbod afmaken

**Status:** Concept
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
| Titel | "Live meditaties" (nu: "Persoonlijk begeleide meditatie") | Voorstel, zie vraag 1 |
| Alinea 1 | "Ik geef live meditaties in de LIVE-serie van het Nederlands Meditatie Instituut." | Tekst van Daan, typfout hersteld |
| Alinea 2 | "Bekijk mijn pagina op de [website van het Nederlands Meditatie Instituut](https://meditatieinstituut.nl/LIVE/)." | Tekst van Daan, met link |

## Acceptatiecriteria
1. In Daans aanbod op Even kennismaken is "website van het Nederlands Meditatie Instituut" klikbaar en gaat naar het juiste adres.
2. De voorbeeldmelding staat er niet meer.
3. Een link in een bio, een antwoord en een editietekst werkt ook; HTML in zo'n tekst blijft zichtbaar als tekst.
4. Controle en stijlcontrole groen.

## Technische aanpak (kort)
- Eén filter `metLinks` in `eleventy.config.js`, gebruikt in de vier templates

## Open vragen voor Daan
1. De titel is nu nog "Persoonlijk begeleide meditatie", maar de tekst gaat over live meditaties. Is "Live meditaties" goed?

## Definition of Done
- [ ] Alle acceptatiecriteria gehaald en per criterium gerapporteerd
- [ ] Alleen bestanden binnen de scope gewijzigd
- [ ] Geen echte persoonsgegevens, prijzen of data die niet bevestigd zijn
- [ ] Op mobiel en desktop gecontroleerd
- [ ] Status bijgewerkt naar `Gebouwd — ter review`
