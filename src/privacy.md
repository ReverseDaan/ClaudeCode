---
# Pagina "Privacybeleid". Pas de tekst hieronder gewoon aan.
# Naam en e-mailadres komen uit src/_data/site.yaml, de KvK-gegevens uit
# src/_data/stichting.yaml.
#
# concept: true   → bovenaan staat een melding dat dit een concept is.
# bijgewerkt      → de datum onderaan de pagina ("Laatst bijgewerkt").
# Nog niet bekend? Schrijf <span class="volgt">volgt</span>: dat wordt gemarkeerd.
layout: layouts/pagina.njk
title: "Privacybeleid"
description: "Welke gegevens we vragen, waarom, hoe lang we ze bewaren en wat je rechten zijn."
intro: "Wat we met je gegevens doen."
concept: true
conceptTekst: "Dit privacybeleid is nog een concept. We laten het controleren voordat de aanmeldingen opengaan."
bijgewerkt: "3 november 2026"
---

## Wie wij zijn

{{ site | naamHtml("begin") | safe }} organiseert retraites. Wij zijn verantwoordelijk voor de gegevens die je ons geeft. Je bereikt ons via [{{ site.contact.email }}](mailto:{{ site.contact.email }}).{% if stichting.tonen and stichting.kvk %} KvK-nummer: {{ stichting.kvk }}{% if stichting.voorbeeld %} (voorbeeld){% endif %}.{% endif %}

## Welke gegevens en waarom

We vragen alleen wat we nodig hebben om je aanvraag te behandelen en de retraite goed voor te bereiden. We verkopen je gegevens nooit en gebruiken ze niet voor reclame.

| Waarvoor | Welke gegevens | Hoe lang |
|---|---|---|
| Houd me op de hoogte | Naam en e-mailadres | Tot je je afmeldt |
| Aanmelden | Naam, e-mailadres, telefoonnummer en eetwensen | Tot 1 jaar na de retraite |
| Aanmelden: gezondheid | Contra-indicaties en andere gezondheidsklachten | Tot de retraite voorbij is |
| Mail aan ons | Wat je ons stuurt | Zolang nodig om je vraag te beantwoorden |

### Gezondheidsgegevens

Bij het aanmelden vragen we of er contra-indicaties of andere gezondheidsklachten zijn waar we rekening mee moeten houden. Zo kunnen we je veilig laten meedoen aan yoga, meditatie en de rest van het programma. Gezondheidsgegevens zijn extra gevoelig. Daarom:

- vul je ze alleen in als je wilt, en alleen met je uitdrukkelijke toestemming;
- zien alleen de begeleiders van de retraite ze;
- verwijderen we ze als de retraite voorbij is;
- kun je je toestemming altijd intrekken met een mail aan ons.

## Waar je gegevens staan

De formulieren werken met Google Forms. De antwoorden komen in een Google-account dat alleen wij gebruiken. Mail staat in onze gedeelde mailbox. Betalen gaat via een betaallink van <span class="volgt">betaaldienst volgt</span>.

## Delen met anderen

We geven je gegevens niet aan anderen. De enige uitzondering is de locatie, als dat nodig is voor je verblijf, bijvoorbeeld een eetwens voor de kok. Dan delen we alleen wat daarvoor nodig is.

## Je rechten

Je mag altijd vragen welke gegevens we van je hebben, en vragen om ze aan te passen of te verwijderen. Stuur een mail naar [{{ site.contact.email }}](mailto:{{ site.contact.email }}); je krijgt binnen een maand antwoord. Ben je het niet eens met hoe we met je gegevens omgaan, dan kun je een klacht indienen bij de Autoriteit Persoonsgegevens.

## Cookies

Deze site gebruikt geen cookies om je te volgen en geen advertenties. Ook de lettertypes komen van onze eigen site. Bij een bezoek gaan er dus geen gegevens naar andere partijen. Kies je een andere stijl voor de site, dan onthoudt je eigen browser die keuze. Dat blijft op je eigen apparaat.

## Contact

Vragen over je privacy? Mail ons op [{{ site.contact.email }}](mailto:{{ site.contact.email }}).
