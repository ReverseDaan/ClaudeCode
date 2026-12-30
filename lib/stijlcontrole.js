// Controleert of de opzetten (stijlen) alleen in vormgeving verschillen
// (story 045). Gebruikt in de workflow Controle. Zelf draaien kan ook:
//   npx @11ty/eleventy --pathprefix=/ClaudeCode/
//   node lib/stijlcontrole.js _site /ClaudeCode/
//
// Het script opent elke pagina in Chrome, in elke opzet, op telefoon- en
// laptopbreedte, en vergelijkt die met de eerste opzet:
//  1. dezelfde zichtbare tekst en afbeeldingen;
//  2. dezelfde volgorde van de blokken op de pagina;
//  3. niets steekt buiten het scherm (geen horizontaal scrollen).
// Onderdelen met data-vorm in de HTML horen bij de vormgeving en tellen
// niet mee (bijv. de collage of de grote foto bovenaan Home).
//
// En in de stijlbestanden zelf:
//  4. elke regel in stijlen/<code>.css geldt alleen voor die opzet, en in
//     style.css (de gedeelde basis) staat geen regel voor één opzet;
//  5. een stijlbestand voegt geen tekst toe met content: "…".
import fs from "node:fs";
import http from "node:http";
import path from "node:path";
import { chromium } from "playwright-core";

const map = process.argv[2] || "_site";
const voorvoegsel = process.argv[3] || "/";
const BREEDTES = [375, 1280];

// ------------------------------------------------------------------
// Een kleine webserver voor de gebouwde site
// ------------------------------------------------------------------
const SOORTEN = {
  ".html": "text/html; charset=utf-8", ".css": "text/css", ".js": "text/javascript",
  ".svg": "image/svg+xml", ".jpg": "image/jpeg", ".png": "image/png", ".woff2": "font/woff2",
};
const server = http.createServer((vraag, antwoord) => {
  let pad = decodeURIComponent(vraag.url.split("?")[0]);
  pad = path.join(map, pad.startsWith(voorvoegsel) ? pad.slice(voorvoegsel.length) : pad);
  if (fs.existsSync(pad) && fs.statSync(pad).isDirectory()) pad = path.join(pad, "index.html");
  if (!fs.existsSync(pad)) return antwoord.writeHead(404).end();
  antwoord.writeHead(200, { "Content-Type": SOORTEN[path.extname(pad)] || "application/octet-stream" });
  antwoord.end(fs.readFileSync(pad));
});
await new Promise((klaar) => server.listen(0, "127.0.0.1", klaar));
const basis = `http://127.0.0.1:${server.address().port}${voorvoegsel}`;

const paginas = fs.readdirSync(map, { recursive: true })
  .filter((bestand) => bestand.endsWith(".html"))
  .map((bestand) => bestand.split(path.sep).join("/").replace(/index\.html$/, ""))
  .sort();

// ------------------------------------------------------------------
// Deze functies draaien in de browser
// ------------------------------------------------------------------

// Wat ziet een bezoeker: de tekst, de volgorde van de blokken en de breedte.
function leesPagina() {
  // Klap alles open, zodat ook de verborgen tekst wordt vergeleken
  document.querySelectorAll("details").forEach((blok) => { blok.open = true; });

  const telt = (el) =>
    el.checkVisibility({ visibilityProperty: true, opacityProperty: true }) &&
    !el.closest("[data-vorm], .stijlwisselaar, .landschap, .overgang-penseel");
  const alles = [...document.querySelectorAll("body *")].filter(telt);

  const tekst = [];
  for (const el of alles) {
    if (el.tagName === "IMG") tekst.push(`afbeelding ${el.getAttribute("src").split("/").pop()}`);
    const eigen = [...el.childNodes].filter((n) => n.nodeType === Node.TEXT_NODE)
      .map((n) => n.textContent).join(" ").replace(/\s+/g, " ").trim();
    if (eigen) tekst.push(eigen);
  }

  // De blokken en koppen in de volgorde waarin ze onder elkaar staan
  const volgorde = alles
    .filter((el) => el.matches("header, main, footer, section, article, h2, h3"))
    .map((el) => ({
      boven: Math.round(el.getBoundingClientRect().top),
      naam: `${el.tagName.toLowerCase()} "${el.textContent.replace(/\s+/g, " ").trim().slice(0, 40)}"`,
    }))
    .sort((a, b) => a.boven - b.boven)
    .map((blok) => blok.naam);

  return { tekst, volgorde, uitsteek: document.documentElement.scrollWidth - window.innerWidth };
}

// Alle selectors en content-teksten per stijlbestand.
function leesStijlen() {
  const gevonden = [];
  const loop = (regels, bestand) => {
    for (const regel of regels) {
      if (regel instanceof CSSKeyframesRule) continue;
      if (regel instanceof CSSStyleRule) {
        // Splits op komma's, maar niet binnen haakjes zoals :is(a, b)
        const delen = [];
        let diepte = 0, deel = "";
        for (const teken of regel.selectorText) {
          if (teken === "(") diepte++;
          if (teken === ")") diepte--;
          if (teken === "," && diepte === 0) { delen.push(deel.trim()); deel = ""; } else deel += teken;
        }
        delen.push(deel.trim());
        gevonden.push({ bestand, delen, content: regel.style.content });
      }
      if (regel.cssRules) loop(regel.cssRules, bestand);
    }
  };
  for (const blad of document.styleSheets) loop(blad.cssRules, blad.href.split("/css/")[1]);
  return gevonden;
}

// ------------------------------------------------------------------
// Vergelijken
// ------------------------------------------------------------------
const fouten = new Set();

// Het eerste verschil tussen twee lijsten, in gewone taal.
function eersteVerschil(lijst, voorbeeld) {
  const i = lijst.findIndex((regel, n) => regel !== voorbeeld[n]);
  const n = i === -1 ? lijst.length : i;
  const kort = (regel) => (regel === undefined ? "(niets)" : `"${regel.slice(0, 80)}"`);
  return `${kort(lijst[n])} in plaats van ${kort(voorbeeld[n])}`;
}

// Chrome staat op de computers van GitHub al klaar. Een andere Chrome
// gebruiken? Zet het pad in de omgevingsvariabele CHROME.
const browser = await chromium.launch(
  process.env.CHROME ? { executablePath: process.env.CHROME } : { channel: "chrome" }
);

const start = await browser.newPage();
await start.goto(basis);
const opzetten = await start.evaluate(() =>
  (document.documentElement.dataset.themas || document.documentElement.dataset.thema).split(" "));

for (const { bestand, delen, content } of await start.evaluate(leesStijlen)) {
  const eigen = bestand.match(/^stijlen\/(.+)\.css$/)?.[1];
  for (const deel of delen) {
    const voor = [...deel.matchAll(/\[data-thema="?([^"\]]+)"?\]/g)].map((m) => m[1]);
    if (!eigen && voor.length) fouten.add(`${bestand}: "${deel}" geldt voor één opzet; zet die regel in stijlen/${voor[0]}.css`);
    if (eigen && !(voor.length && voor.every((code) => code === eigen))) {
      fouten.add(`${bestand}: "${deel}" moet beginnen met [data-thema="${eigen}"], en mag geen andere opzet raken`);
    }
  }
  if (eigen && /["'][^"']*\p{L}[^"']*["']|attr\(/u.test(content || "")) {
    fouten.add(`${bestand}: content: ${content} voegt tekst toe; teksten horen in src/_data/ of in de pagina`);
  }
}
await start.close();

for (const breedte of BREEDTES) {
  const gelezen = {};
  for (const opzet of opzetten) {
    const context = await browser.newContext({
      viewport: { width: breedte, height: 900 }, reducedMotion: "reduce",
    });
    await context.addInitScript((code) => localStorage.setItem("stijl", code), opzet);
    const blad = await context.newPage();
    for (const pagina of paginas) {
      await blad.goto(basis + pagina);
      await blad.evaluate(() => document.fonts.ready);
      const nu = await blad.evaluate(leesPagina);
      const waar = `/${pagina} in opzet "${opzet}" (${breedte} px breed)`;
      const eerste = (gelezen[pagina] ??= nu);
      if (nu.tekst.join("\n") !== eerste.tekst.join("\n")) {
        fouten.add(`${waar}: andere tekst of onderdelen dan "${opzetten[0]}": ${eersteVerschil(nu.tekst, eerste.tekst)}`);
      } else if (nu.volgorde.join("\n") !== eerste.volgorde.join("\n")) {
        fouten.add(`${waar}: andere volgorde dan "${opzetten[0]}": ${eersteVerschil(nu.volgorde, eerste.volgorde)}`);
      }
      if (nu.uitsteek > 0) fouten.add(`${waar}: de pagina is ${nu.uitsteek} px te breed`);
    }
    await context.close();
  }
}

await browser.close();
server.close();

if (fouten.size) {
  console.error(`\nDe opzetten lopen uit elkaar (${fouten.size} keer):\n- ` + [...fouten].join("\n- ") + "\n");
  process.exit(1);
}
console.log(`Alles in orde: ${paginas.length} pagina's gelijk in ${opzetten.length} opzet(ten): ${opzetten.join(", ")}.`);
