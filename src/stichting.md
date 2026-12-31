---
# Pagina "Over de stichting". Pas de tekst hieronder gewoon aan.
# Staat alleen op de site als "tonen" in src/_data/stichting.yaml op true staat.
# De personen komen uit src/over-ons/kennismaken/begeleiders.yaml, de gegevens uit
# src/_data/stichting.yaml.
layout: layouts/pagina.njk
boven: "Over ons"
permalink: /over-ons/stichting/
title: "Over de stichting"
description: "Wie er achter de retraites zitten, waarom we dit doen en de gegevens van de stichting."
intro: "Wie er achter de retraites zit, en waarom we dit doen."
---

## Missie

We geloven dat er in deze snel veranderende wereld een tegenbeweging nodig is. Een beweging die ruimte biedt voor vertraging, verstilling en bewuste aandacht. Met {{ site | naamHtml | safe }} maken we die ruimte: retraites waarin stilte, creativiteit en natuurlijke verbinding samenkomen, toegankelijk voor iedereen, ook zonder ervaring.

## Wie wij zijn

{% include "partials/personen-lijst.njk" %}

## Gegevens

{% if stichting.voorbeeld %}<p class="melding" role="note"><strong>Let op: voorbeeldgegevens.</strong> Er is nog geen stichting opgericht. De gegevens hieronder zijn gegenereerd om de opzet van de pagina te laten zien en zijn niet echt.</p>{% endif %}

| Gegeven | Waarde |
|---|---|
| Naam | Stichting {{ site | naamHtml("stichting") | safe }} |
| KvK-nummer | {{ stichting.kvk }} |
| RSIN | {{ stichting.rsin }} |
| Statutaire zetel | {{ stichting.zetel }} |
| Contact | [{{ site.contact.email }}](mailto:{{ site.contact.email }}) |
