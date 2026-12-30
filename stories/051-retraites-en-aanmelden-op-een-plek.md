# 051 — Retraites en aanmelden op één plek

**Status:** Gebouwd — ter review (goedgekeurd door Daan, 30 dec 2026)
**Bron:** Daan, 30 dec 2026
**Geldt voor:** alle vier de opzetten
**Afhankelijk van:** 047, 050. Vervangt het eerdere concept "Lees verder weg" (misverstand; "Lees verder" bij de bio blijft).

## Story
Als **bezoeker die mee wil**
wil ik **een retraite bekijken en me daar meteen kunnen aanmelden**
zodat **ik niet hoef te zoeken in het menu of op een aparte aanmeldpagina**.

## Scope
**Wel:**
1. **Menu:** Home · Over ons · Retraites · Contact. "Aanmelden" en "Veelgestelde vragen" verdwijnen, ook uit de voettekst. "Kalender" heet voortaan "Retraites".
2. **Pagina Retraites:** verder gelijk aan de huidige Kalender, met Vorige edities. Het adres wordt `/retraites/`; de pagina van een retraite wordt `/retraites/<naam>/`. Teksten als "Bekijk de kalender" worden "Bekijk de retraites".
3. **Kaart van een retraite** (Retraites en Home): één knop "Bekijken", in plaats van "Meer informatie" en "Aanmelden".
4. **Pagina van een retraite, laptop:** rechts een blok "Zo werkt aanmelden" met de drie stappen en de knop "Vraag een plek aan via het formulier". Het blok blijft in beeld bij het scrollen.
5. **Pagina van een retraite, telefoon:** er is geen ruimte rechts. De stappen staan boven de beschrijving, en een smalle balk met de knop blijft onderaan in beeld.
6. **Aanmeldformulier:** de tekst en knop staan er al, met het nepadres `https://aanmelden-via-google-forms.nl` in `site.yaml`. Er komt geen melding of maillink bij.
7. **Weg:** "Praktische informatie" op de pagina van een retraite, "Verder kijken" onderaan Home, en de pagina's Aanmelden en Veelgestelde vragen, met alle links ernaartoe.

8. **Opruimen** (Daan: "Ruim ook alle dingen op die na deze story niet worden gebruikt"): pagina's, teksten, velden, opmaak en code die nergens meer voor dienen.

**Niet:** het echte Google Form; de inhoud van "Over deze retraite" ("Beschrijving volgt")

## Acceptatiecriteria
1. Het menu heeft precies de vier items van punt 1; nergens is nog een link naar Aanmelden, Veelgestelde vragen of `/kalender/`.
2. Elke retraitekaart heeft één knop, "Bekijken".
3. Op 1280 px blijft het aanmeldblok volledig zichtbaar zolang je op de pagina scrolt, onder de vaste bovenbalk. Bij de voettekst schuift het mee omhoog; de knop blijft dan zichtbaar; ook bij een schermhoogte van 700 px.
4. Op 375 px blijft de knop in beeld en valt er geen tekst achter de balk.
5. De knop gaat naar het adres uit `site.yaml`; nu het nepadres.
6. Een voorbije retraite toont geen aanmeldblok; een volle retraite toont "Zet me op de wachtlijst".
7. Agenda-bestand, gegevens voor zoekmachines en sitemap gebruiken de nieuwe adressen.
8. Controle en stijlcontrole groen.

## Antwoorden van Daan (30 dec 2026)
1. Nepadres: gewoon `aanmelden-via-google-forms.nl`. Vervangen vóór de lancering.
2. Geen regel over telefoon inleveren en gedeelde kamers, en geen melding "formulier volgt".
3. De oplossing voor de telefoon (punt 5) is goed.

## Definition of Done
- [x] Alle acceptatiecriteria gehaald en per criterium gerapporteerd
- [x] Alleen bestanden binnen de scope gewijzigd
- [x] Geen echte persoonsgegevens, prijzen of data die niet bevestigd zijn
- [x] Op mobiel en desktop gecontroleerd
- [x] Status bijgewerkt naar `Gebouwd — ter review`

## Testresultaat (30 dec 2026)
| # | Resultaat |
|---|---|
| 1 | ✅ Vier menu-items; geen links meer naar de verdwenen pagina's |
| 2 | ✅ Eén knop "Bekijken" op Retraites en Home |
| 3 | ✅ In alle opzetten op 1280 × 700 en 1024 × 700 px, op vijf scrollposities gemeten |
| 4 | ✅ Knop altijd in beeld op 375 × 667 px; de voettekst valt niet achter de balk |
| 5 | ✅ Knop gaat naar het nepadres |
| 6 | ✅ Vol: "Zet me op de wachtlijst"; voorbij: geen blok |
| 7 | ✅ Agenda-bestand, zoekmachinegegevens en sitemap gebruiken `/retraites/` |
| 8 | ✅ Beide controles groen |

## Opgeruimd
- Pagina's Aanmelden en Veelgestelde vragen, met `vragen.yaml`; paklijst, voorbereiding, digitale rust en bereikbaarheid; "Verder kijken" uit `home.yaml`
- Retraitevelden `verblijf`, `digitale_rust` en `bereikbaarheid`, en hun controle
- Opmaak die nergens meer bij hoort, en vijf ongebruikte kleurvariabelen

Bewust gehouden, want nu alleen verborgen: Over de stichting (`tonen: false`) en de interesselijst (wacht op een link).
