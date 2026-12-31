---
# ==================================================================
# Eén retraite = één bestand in deze map.
#
# Nieuwe retraite toevoegen?
#  1. Kopieer dit bestand en geef de kopie een nieuwe naam,
#     bijv. 2027-09-najaar.md (jaar-maand-korte-naam).
#  2. Pas hieronder de gegevens aan en schrijf onder de streepjes (---)
#     de beschrijving.
#  3. Sla op (in GitHub: "Commit changes"). De site wordt vanzelf
#     opnieuw gebouwd.
#
# Regels die met # beginnen zijn uitleg en komen niet op de site.
# Klopt er iets niet, dan stopt het bouwen en zie je in het tabblad
# "Actions" op GitHub precies welk veld je moet aanpassen.
# ==================================================================

# Naam van de retraite, zoals bezoekers hem zien.
titel: "Voorjaarsretraite"

# Eén à twee zinnen: waar gaat deze retraite over?
samenvatting: "Vier dagen vertragen in het voorjaar: schilderen, stilte en natuur rond 't Zonnehuis in Loenen."

# Kies één van: dag, weekend, meerdaags
formaat: meerdaags

# Begin- en einddatum, altijd als jaar-maand-dag (bijv. 2027-04-25).
start: 2027-04-25
eind: 2027-04-29

# Staat de datum vast? true = ja, false = nog onder voorbehoud.
bevestigd: true

# Waar is het?
locatie:
  naam: "'t Zonnehuis"
  plaats: "Loenen"

# Prijs per deelnemer, als getal zonder € (bijv. 495).
# De toelichting staat bij de prijs, bijv. wat erbij inbegrepen is.
prijs:
  bedrag: 650   # vraagprijs (Daan, 24 nov 2026)

# Kies één van: vrij, bijna-vol, vol, wachtlijst
status: vrij

# Wat is er inbegrepen? Elke regel begint met een streepje.
inbegrepen:
  - "Vier overnachtingen"
  - "Alle sessies: schilderen, meditatie en yoga"
  - "Schildermaterialen"
  - "Alle maaltijden, plantaardig"

# Wie begeleiden deze retraite? Gebruik de codes uit src/over-ons/kennismaken/begeleiders.yaml.
begeleiders:
  - daan
  - vincent

# Foto's van een komende retraite staan nog niet op de site. Laat dit leeg: []
fotos: []

# Hoe laat begint en eindigt de retraite? Optioneel. Laat je dit weg, dan
# staat er "volgt". Schrijf het zoals bezoekers het lezen, bijv.:
# aankomst: "zondag 25 april vanaf 16:00"
# vertrek: "donderdag 29 april rond 16:00"

# Eigen aanmeldformulier voor deze retraite? Optioneel. Laat je dit weg,
# dan gebruikt de site het algemene formulier uit src/_data/site.yaml.
# aanmeldlink: "https://forms.gle/..."

# De beschrijving van de retraite schrijf je ONDER de streepjes (---)
# hieronder, in gewone tekst: wat doe je, hoe ziet een dag eruit, voor wie
# is het? Een lege regel begint een nieuwe alinea. Die tekst staat op de
# pagina van de retraite onder "Over deze retraite".

# Is dit een voorbeeld dat niet echt doorgaat? true = ja (de site toont
# dan een label "Voorbeeld"), false = nee, dit is een echte retraite.
voorbeeld: false
---

*Beschrijving volgt.*
