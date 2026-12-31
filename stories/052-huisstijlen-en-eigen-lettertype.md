# 052 — Drie nieuwe huisstijlen, eigen lettertype en nieuwe homepage

**Status:** Gebouwd — ter review (goedgekeurd door Daan op 31 dec 2026, ook namens Vincent)
**Bron:** Daan, 31 dec 2026, met `Stile-smederij_huisstijl.html` (Jasje, Krullen, Aambeeld), het artifact "Stilte-smederij Hand" en een afbeelding "Smidse"
**Geldt voor:** alle vier de stijlen
**Afhankelijk van:** 045 (gelijk vertrekpunt), 051

## Story
Als **Daan en Vincent**
willen we **onze nieuwe huisstijlen op de echte site zien, met ons eigen handschrift en ons eigen verhaal**
zodat **we samen kunnen kiezen welke stijl het wordt**.

## Scope
**Wel:**
1. **Namen:** Stijl 1, Stijl 2, Stijl 3 en Stijl 4. Het onderscheid tussen Daan en Vincent vervalt, ook in de werkafspraken in CLAUDE.md en README.
2. **Stijl 1 = Jasje, Stijl 2 = Krullen, Stijl 3 = Aambeeld.** De vier vervangen alle oude opzetten, op alle pagina's: kleuren, letters, vlakken en knoppen. **Stijl 4 = Smidse**, naar de afbeelding: as, gloeiend rood, roet, eikenhout en blauw. Ook met de teksten uit de HTML, dus zonder slogan, knop en retraiteblok.
3. **Homepage uit de HTML:** de naam, vijf tekstblokken en één quote, met de indeling en foto's per stijl. De huidige onderdelen van Home vervallen: de slogan, de knop "Bekijk de retraites", "Even uit de drukte", de eerstvolgende retraite en de vier quotes.
4. **Stijl 2, collage bovenaan:** middenonder komt de foto van de twee mannen op het bankje, in plaats van de twee schilders bij de vijver.
5. **Eigen lettertype** "Stilte-smederij Hand" in alle stijlen: naam, koppen, quotes en grote zinnen. Langere tekst staat in Alegreya Sans (uit de HTML), omdat handschrift klein en lang minder leesbaar is.
6. **"Contact" weg** uit het menu en de snelle links onderaan, in alle stijlen. Het mailadres blijft onderaan elke pagina staan. De contactpagina blijft bestaan, omdat "Is dit iets voor mij?" en de pagina "niet gevonden" ernaar verwijzen.
7. **Regel uit story 045 aangepast:** teksten en volgorde blijven in alle stijlen gelijk; op Home mogen foto's, kleurvlakken en indeling per stijl verschillen. De stijlcontrole gaat daarin mee.
8. **Opruimen:** oude stijlen, hun lettertypes, animaties, tekeningen, foto's en teksten die niemand meer gebruikt.

**Niet:** de kleurbalk met kleurnamen boven elke schets; de inhoud van de andere pagina's

## Inhoud van Home
| Blok | Tekst |
|---|---|
| 1 | De Stilte-smederij organiseert retraites in Nederland voor iedereen die zich even **wil** onttrekken aan de waan van de dag. |
| 2 | Wij creëren ervaringsplekken die uitnodigen om te vertragen, **uit te zoomen, te verdiepen, te experimenteren en te verbinden**. |
| 3 | Het maakt niet uit wat jouw reden is om deel te nemen, of je nou met levensvraagstukken zit of gewoon lekker **wil** onthaasten. |
| 4 | Als basisingrediënten voor jouw ervaring brengen we **stilte, creativiteit, yoga** en gezonde voeding samen op een mooie plek in de natuur. |
| 5 | De Stilte-smederij werkt samen met kunstenaars en creatieve geesten die hun makerschap delen. Daarmee is geen retraite hetzelfde. Afhankelijk van de samenwerking, kunstvorm, plek en seizoen wordt het programma gesmeed. |
| 6 | We zijn ervan overtuigd dat wie zijn creatieve kracht omarmt, gegrond en levendig in de wereld staat! |
| Quote | Wat ik mooi vond, was vooral dat het totaal niet ongemakkelijk voelde om niets te zeggen. Dat voelde heel vertrouwd. |

**Vet** = taalfoutje verbeterd ten opzichte van de HTML (voorstel).

## Acceptatiecriteria
1. Stijl 1, 2 en 3 zien er op Home op 1280 px uit zoals de HTML, met de wijzigingen van punt 4, 5 en 6; op de telefoon volgen ze de mobiele indeling uit de HTML.
2. De andere pagina's gebruiken in elke stijl dezelfde kleuren en letters.
3. De wisselknop toont Stijl 1 tot en met 4; nergens staat nog "opzet" met een naam.
4. Naam, koppen en quotes staan in het eigen lettertype, ook met de wisselknop uit.
5. Tekst en volgorde zijn gelijk in de vier stijlen; nergens een menu-item of snelle link "Contact".
6. Tekst is overal goed leesbaar (contrast minstens 4,5 : 1; grote letters 3 : 1).
7. Foto's elk kleiner dan ca. 200 kB, met beschrijving; geen horizontaal scrollen op 320, 375 en 1280 px.
8. Controle en stijlcontrole groen; niets ongebruikts meer in de repo.

## Besluiten van Daan (31 dec 2026)
1. Het blok met de eerstvolgende retraite komt niet terug op Home: Home vertelt de visie en verkoopt niets.
2. De afbeelding "Smidse" is bedoeld voor Stijl 4.
3. De taalfoutjes zijn verbeterd zoals in de tabel.
4. Vincent is het eens met deze story.

## Definition of Done
- [x] Alle acceptatiecriteria gehaald en per criterium gerapporteerd
- [x] Alleen bestanden binnen de scope gewijzigd
- [x] Geen echte persoonsgegevens, prijzen of data die niet bevestigd zijn
- [x] Op mobiel en desktop gecontroleerd
- [x] Status bijgewerkt naar `Gebouwd — ter review`
