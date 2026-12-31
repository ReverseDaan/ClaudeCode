// Eleventy-configuratie.
// Eleventy leest alles uit de map src/ en bouwt de website in de map _site/.
import fs from "node:fs";
import yaml from "js-yaml";
import { HtmlBasePlugin } from "@11ty/eleventy";
import {
  controleerRetraite, sorteerOpStart, komende, STATUSSEN,
  datumBereik, isoDatum, perMaand, prijsTekst, isVoorbij, personenMetCodes, icsBestand, aanmeldUrl,
  jsonLd, eventGegevens, organisatieGegevens,
  naamVorm,
} from "./lib/retraites.js";
import { verwerkFotos, zoekFoto, focusKlassen } from "./lib/fotos.js";

// Teksten die in de map van een pagina staan (story 055): de naam die de
// templates gebruiken, en het bestand.
const TEKSTEN = {
  home: "src/home/teksten.yaml",
  personen: "src/over-ons/kennismaken/begeleiders.yaml",
  aanbod: "src/over-ons/kennismaken/los-aanbod.yaml",
  pastbijmij: "src/over-ons/wat-kun-je-verwachten/is-dit-iets-voor-mij.yaml",
  ervaringen: "src/over-ons/wat-kun-je-verwachten/quotes.yaml",
  retraitesTeksten: "src/retraites/teksten.yaml",
  aanmelden: "src/retraites/aanmelden.yaml",
  edities: "src/retraites/vorige-edities.yaml",
};

// Leest een YAML-bestand; bij een typfout zegt de melding welk bestand het is.
function leesYaml(bestand) {
  try {
    return yaml.load(fs.readFileSync(bestand, "utf8"));
  } catch (fout) {
    throw new Error(`\n\nEr klopt iets niet in ${bestand}:\n${fout.message}\n`);
  }
}

export default function (eleventyConfig) {
  // Databestanden in src/_data/ mogen YAML zijn (.yaml of .yml).
  eleventyConfig.addDataExtension("yaml,yml", (inhoud) => yaml.load(inhoud));

  // De teksten uit de map van elke pagina
  for (const [naam, bestand] of Object.entries(TEKSTEN)) {
    eleventyConfig.addGlobalData(naam, () => leesYaml(bestand));
    eleventyConfig.addWatchTarget(bestand);
  }

  // Foto's: vóór het bouwen worden van alle foto's kleinere versies gemaakt
  // (zie lib/fotos.js).
  // {% set f = "home/fotos/lunch.jpg" | foto %} → f.src, f.srcset, f.breedte, f.hoogte
  let fotos = new Map();
  eleventyConfig.on("eleventy.before", async ({ directories }) => {
    fotos = await verwerkFotos(directories.output);
  });
  eleventyConfig.addWatchTarget("src/**/fotos/**");
  eleventyConfig.addFilter("foto", (pad) => zoekFoto(fotos, pad));
  // {{ "rechts boven" | focusKlassen("lunch.jpg") }}: welk deel blijft in beeld
  eleventyConfig.addFilter("focusKlassen", focusKlassen);

  // Deze mappen worden ongewijzigd naar de website gekopieerd.
  eleventyConfig.addPassthroughCopy("src/css");
  eleventyConfig.addPassthroughCopy("src/js");
  eleventyConfig.addPassthroughCopy("src/images");
  // Icoontjes voor het browsertabblad en het beginscherm van een telefoon
  eleventyConfig.addPassthroughCopy("src/favicon.svg");
  eleventyConfig.addPassthroughCopy("src/favicon.png");
  eleventyConfig.addPassthroughCopy("src/apple-touch-icon.png");

  // Lettertypes: ons eigen handschrift uit src/fonts/, en van Alegreya Sans
  // alleen de bestanden die de site gebruikt (npm-pakket van Fontsource).
  eleventyConfig.addPassthroughCopy("src/fonts");
  const alegreya = "node_modules/@fontsource/alegreya-sans/files/";
  eleventyConfig.addPassthroughCopy({
    [alegreya + "alegreya-sans-latin-400-normal.woff2"]: "fonts/alegreya-sans-latin-400-normal.woff2",
    [alegreya + "alegreya-sans-latin-400-italic.woff2"]: "fonts/alegreya-sans-latin-400-italic.woff2",
    [alegreya + "alegreya-sans-latin-700-normal.woff2"]: "fonts/alegreya-sans-latin-700-normal.woff2",
  });

  // Zorgt dat links als "/css/style.css" ook werken als de site in een
  // submap staat (zoals bij GitHub Pages: /ClaudeCode/). Lokaal verandert er niets.
  eleventyConfig.addPlugin(HtmlBasePlugin);

  // Het huidige jaartal, voor de copyright-regel in de footer.
  eleventyConfig.addGlobalData("jaar", new Date().getFullYear());

  // ----------------------------------------------------------------
  // Retraites: één bestand per retraite in src/retraites/komende-retraites/.
  // ----------------------------------------------------------------

  // Alle retraites, gecontroleerd en gesorteerd op startdatum.
  // Klopt er iets niet in een bestand, dan stopt het bouwen met een
  // duidelijke melding, zodat er geen kapotte gegevens online komen.
  eleventyConfig.addCollection("retraites", (collectionApi) => {
    const retraites = collectionApi.getFilteredByTag("retraite");
    const fouten = [];

    for (const retraite of retraites) {
      const personen = retraite.data.personen || [];
      const codes = personen.map((persoon) => persoon.code);
      const bestand = retraite.inputPath.replace(/^\.\//, "");
      fouten.push(...controleerRetraite(retraite.data, bestand, codes));
    }

    if (fouten.length > 0) {
      throw new Error(
        "\n\nEr klopt iets niet in de retraites:\n- " + fouten.join("\n- ") +
        "\n\nPas het bestand aan en probeer het opnieuw.\n"
      );
    }

    return sorteerOpStart(retraites);
  });

  // Retraites die vandaag of later beginnen. De eerste hiervan is de
  // "eerstvolgende retraite": collections.komendeRetraites[0].
  eleventyConfig.addCollection("komendeRetraites", (collectionApi) =>
    komende(collectionApi.getFilteredByTag("retraite"))
  );

  // Zet een status om naar leesbare tekst: {{ retraite.data.status | statusTekst }}
  eleventyConfig.addFilter("statusTekst", (status) => STATUSSEN[status] || status);

  // Weergave van retraites (zie lib/retraites.js):
  // {{ retraite.data.start | datumBereik(retraite.data.eind) }} → "25 – 29 april 2027"
  eleventyConfig.addFilter("datumBereik", (start, eind) => datumBereik(start, eind));
  // {{ retraite.data.start | isoDatum }} → "2027-04-25" (voor <time datetime="…">)
  eleventyConfig.addFilter("isoDatum", isoDatum);
  // {% for maand in collections.komendeRetraites | perMaand %} → maand.kop, maand.retraites
  eleventyConfig.addFilter("perMaand", perMaand);
  // {{ retraite.data.prijs.bedrag | prijsTekst }} → "€ 495"
  eleventyConfig.addFilter("prijsTekst", prijsTekst);

  // Is een retraite voorbij? {% if retraite.data.eind | isVoorbij %}
  eleventyConfig.addFilter("isVoorbij", (eind) => isVoorbij(eind));
  // Alleen de personen met deze codes: {{ personen | personenMetCodes(begeleiders) }}
  eleventyConfig.addFilter("personenMetCodes", personenMetCodes);

  // Link naar het aanmeldformulier (of "" als er geen is):
  // {% set knopLink = retraite.data | aanmeldUrl(site) %}
  eleventyConfig.addFilter("aanmeldUrl", (gegevens, site) => aanmeldUrl(gegevens, site.aanmeldformulier));

  // Gestructureerde gegevens voor zoekmachines (zie lib/retraites.js):
  // {{ gegevens | jsonLd | safe }} in een <script type="application/ld+json">
  eleventyConfig.addFilter("jsonLd", jsonLd);
  eleventyConfig.addFilter("eventGegevens", (d, site, paginaUrl) =>
    eventGegevens(d, site, paginaUrl));
  eleventyConfig.addFilter("organisatieGegevens", organisatieGegevens);

  // Agenda-bestand voor een retraite (zie src/agenda.njk)
  eleventyConfig.addFilter("icsBestand", (retraite, site) =>
    icsBestand(retraite, { naam: naamVorm(site, "begin"), email: site.contact.email, adres: site.adres })
  );

  // De naam van de organisatie in de juiste vorm (story 044). In site.yaml
  // staat hij zoals midden in een zin ("de Stilte-smederij").
  // {{ site | naam }}               midden in een zin: de Stilte-smederij
  // {{ site | naam("begin") }}      begin van een zin, logo, titel: De Stilte-smederij
  // {{ site | naam("stichting") }}  na "Stichting": Stilte-smederij
  // naamHtml is dezelfde filter onder de oude naam (story 042), zodat
  // bestaande teksten met {{ site | naamHtml | safe }} blijven werken.
  eleventyConfig.addFilter("naam", naamVorm);
  eleventyConfig.addFilter("naamHtml", naamVorm);

  // Een tekst met alinea's (gescheiden door een nieuwe regel) als lijst,
  // zonder lege regels (story 043, bio met "Lees verder")
  eleventyConfig.addFilter("alineas", (tekst) =>
    String(tekst || "").split("\n").map((a) => a.trim()).filter((a) => a !== "")
  );

  // De stichting is verborgen zolang "tonen" in stichting.yaml op false
  // staat (story 047): dan wordt de pagina niet gemaakt, en haalt deze
  // filter links ernaartoe uit menu's en lijsten.
  // {% for sub in item.sub | zichtbaar %}
  const stichting = leesYaml("src/_data/stichting.yaml");
  if (!stichting.tonen) eleventyConfig.ignores.add("src/stichting.md");
  eleventyConfig.addFilter("zichtbaar", (lijst) =>
    (lijst || []).filter((item) => stichting.tonen || item.url !== "/over-ons/stichting/")
  );

  // Links in gewone teksten uit de databestanden (story 049):
  // "Kijk bij [onze retraites](/retraites/)." wordt een zin met een link.
  // Eerst wordt alle code in de tekst onschadelijk gemaakt; daarna worden
  // alleen links naar https://, mailto: of een eigen pagina (/...) gemaakt.
  // Gebruik: {{ tekst | metLinks | safe }}
  eleventyConfig.addFilter("metLinks", (tekst) =>
    String(tekst || "")
      .replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;")
      .replace(/\[([^\]]+)\]\((https:\/\/[^\s)]+|mailto:[^\s)]+|\/(?!\/)[^\s)]*)\)/g, '<a href="$2">$1</a>')
  );

  // Vorige edities (story 050). Een webadres kort opgeschreven:
  // "https://www.instagram.com/naam/" wordt "instagram.com/naam"
  eleventyConfig.addFilter("kortAdres", (adres) =>
    String(adres || "").replace(/^https?:\/\/(www\.)?/, "").replace(/\/$/, "")
  );
  // De foto's met een quote, verdeeld over twee kolommen: om en om links en rechts
  eleventyConfig.addFilter("quoteKolommen", (fotos) => {
    const metQuote = (fotos || []).filter((foto) => foto.quote);
    const links = metQuote.filter((_, i) => i % 2 === 0);
    const rechts = metQuote.filter((_, i) => i % 2 === 1);
    return [links, rechts].filter((kolom) => kolom.length > 0);
  });

  // Menu: staat de huidige pagina in deze lijst met subitems? (story 035)
  // {% if item.sub | bevatUrl(page.url) %} ... {% endif %}
  eleventyConfig.addFilter("bevatUrl", (lijst, url) =>
    (lijst || []).some((item) => item.url === url)
  );

  // Aanbod: alleen de blokken waar tekst in staat (story 035)
  eleventyConfig.addFilter("metTekst", (lijst) =>
    (lijst || []).filter((blok) => Array.isArray(blok.tekst) && blok.tekst.length > 0)
  );

  return {
    dir: {
      input: "src",
      output: "_site",
    },
    // Zodat je in Markdown-pagina's ook {{ site.naam }} kunt gebruiken.
    markdownTemplateEngine: "njk",
    htmlTemplateEngine: "njk",
  };
}
