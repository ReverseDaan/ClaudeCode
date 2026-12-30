# 051 — Retraites en aanmelden op één plek

**Status:** Concept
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
6. **Aanmeldformulier:** de tekst en knop staan er al, met een nepadres in `site.yaml`. Zolang dat er staat, zie je eronder: "Het formulier volgt binnenkort. Tot die tijd kun je ons mailen", met een werkende maillink.
7. **Weg:** "Praktische informatie" op de pagina van een retraite, "Verder kijken" onderaan Home, en de pagina's Aanmelden en Veelgestelde vragen, met alle links ernaartoe. De teksten van vragen en paklijst blijven bewaard in `src/_data/`.

**Niet:** het echte Google Form; de inhoud van "Over deze retraite" ("Beschrijving volgt")

## Acceptatiecriteria
1. Het menu heeft precies de vier items van punt 1; nergens is nog een link naar Aanmelden, Veelgestelde vragen of `/kalender/`.
2. Elke retraitekaart heeft één knop, "Bekijken".
3. Op 1280 px blijft het aanmeldblok volledig zichtbaar van boven tot onderaan de pagina, onder de vaste bovenbalk; ook bij een schermhoogte van 700 px.
4. Op 375 px blijft de knop in beeld en valt er geen tekst achter de balk.
5. De knop gaat naar het adres uit `site.yaml`; met het nepadres staat de melding met maillink erbij.
6. Een voorbije retraite toont geen aanmeldblok; een volle retraite toont "Zet me op de wachtlijst".
7. Agenda-bestand, gegevens voor zoekmachines en sitemap gebruiken de nieuwe adressen.
8. Controle en stijlcontrole groen.

## Open vragen voor Daan
1. **Nepadres:** voorstel `https://aanmelden-via-google-forms.example`. Adressen op `.example` kan niemand registreren. Een verzonnen `.nl` wel, en dan kan een ander er een formulier op zetten.
2. **Telefoon inleveren en gedeelde kamers:** dit staat nu alleen in Praktische informatie en Veelgestelde vragen, en verdwijnt dus van de site. Eén regel in het aanmeldblok houden, of alleen vertellen in het kennismakingsgesprek?
3. Is de oplossing voor de telefoon (punt 5) goed?

## Definition of Done
- [ ] Alle acceptatiecriteria gehaald en per criterium gerapporteerd
- [ ] Alleen bestanden binnen de scope gewijzigd
- [ ] Geen echte persoonsgegevens, prijzen of data die niet bevestigd zijn
- [ ] Op mobiel en desktop gecontroleerd
- [ ] Status bijgewerkt naar `Gebouwd — ter review`
