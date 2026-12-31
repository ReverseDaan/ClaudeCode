// Foto's (story 055). Je zet één foto in de map "fotos" van een pagina; dit
// bestand maakt er bij het bouwen kleinere versies van in _site/fotos/.
// Afmetingen worden uitgelezen, de foto wordt rechtop gezet, en verborgen
// gegevens zoals de locatie gaan niet mee.
// Gebruikt in eleventy.config.js.
import fs from "node:fs";
import path from "node:path";
import Image from "@11ty/eleventy-img";

// De mappen met foto's, en hoe breed een foto daar minstens hoort te zijn.
// Een begeleider staat maar klein op de site, dus daar is minder genoeg.
const MAPPEN = [
  { map: "home/fotos", minimaal: 1000 },
  { map: "over-ons/kennismaken/fotos", minimaal: 320 },
  { map: "retraites/fotos", minimaal: 1000 },
];
const GOED = [".jpg", ".jpeg", ".png"];
const BREEDTES = [480, 800, 1200, 1600];       // in pixels
const MAX_BYTES = 200 * 1000;                  // zo groot mag een versie hooguit zijn
const KWALITEITEN = [78, 68, 58, 48, 38];  // van mooi naar klein; de eerste die past wint

function alleBestanden(dir) {
  if (!fs.existsSync(dir)) return [];
  return fs.readdirSync(dir, { withFileTypes: true }).flatMap((item) => {
    if (item.name.startsWith(".")) return []; // bijv. .DS_Store of .gitkeep
    const vol = path.join(dir, item.name);
    return item.isDirectory() ? alleBestanden(vol) : [vol];
  });
}

// Maakt de versies van één foto
async function verwerkFoto(bron, uitvoer) {
  const basis = {
    formats: ["webp"],
    outputDir: path.join(uitvoer, "fotos"),
    urlPath: "/fotos/",
    fixOrientation: true,
    // De code (id) verandert mee met de foto, zodat een browser nooit een oude versie toont
    filenameFormat: (id, src, breedte, soort) => {
      const naam = path.parse(src).name.toLowerCase().replace(/[^a-z0-9]+/g, "-");
      return `${naam}-${id}-${breedte}.${soort}`;
    },
  };

  const origineel = (await Image(bron, { ...basis, widths: ["auto"], dryRun: true })).webp[0];
  const grootste = Math.min(origineel.width, BREEDTES.at(-1));
  const breedtes = [...BREEDTES.filter((b) => b < grootste), grootste];

  const versies = [];
  for (const breedte of breedtes) {
    for (const quality of KWALITEITEN) {
      const opties = { ...basis, widths: [breedte], sharpWebpOptions: { quality } };
      const [proef] = (await Image(bron, { ...opties, dryRun: true })).webp;
      // Past hij nooit, dan vervalt deze breedte. De kleinste blijft altijd.
      const laatsteKans = versies.length === 0 && quality === KWALITEITEN.at(-1);
      if (proef.size > MAX_BYTES && !laatsteKans) continue;
      versies.push((await Image(bron, opties)).webp[0]);
      break;
    }
  }

  const groot = versies.at(-1);
  return {
    src: groot.url,
    srcset: versies.map((v) => `${v.url} ${v.width}w`).join(", "),
    breedte: groot.width,
    hoogte: groot.height,
    origineleBreedte: origineel.width,
  };
}

// Bij "npm start" wordt de site na elke wijziging opnieuw gebouwd. Een foto die
// niet veranderd is, hoeft dan niet nog een keer.
const klaar = new Map();

// Verwerkt alle foto's. Geeft een lijst terug: "home/fotos/lunch.jpg" → gegevens
export async function verwerkFotos(uitvoer) {
  const fotos = new Map();
  const fouten = [];

  for (const { map, minimaal } of MAPPEN) {
    for (const bron of alleBestanden(path.join("src", map))) {
      const pad = path.relative("src", bron).split(path.sep).join("/");
      const soort = path.extname(pad).toLowerCase();

      if (!GOED.includes(soort)) {
        const tip = [".heic", ".heif"].includes(soort) ? " Dit is een iPhone-foto." : "";
        fouten.push(`src/${pad}: dit soort bestand werkt niet als foto.${tip} Sla de foto op als JPG of PNG en upload hem opnieuw.`);
        continue;
      }

      try {
        const sleutel = `${uitvoer} ${pad} ${fs.statSync(bron).mtimeMs}`;
        if (!klaar.has(sleutel)) klaar.set(sleutel, await verwerkFoto(bron, uitvoer));
        const foto = klaar.get(sleutel);
        fotos.set(pad, foto);
        if (foto.origineleBreedte < minimaal) {
          console.warn(`Let op: src/${pad} is maar ${foto.origineleBreedte} pixels breed en kan wazig worden. Gebruik liefst minstens ${minimaal} pixels.`);
        }
      } catch (fout) {
        fouten.push(`src/${pad}: deze foto is niet te openen. Misschien is hij beschadigd, of is het eigenlijk een ander soort bestand (zoals HEIC). Sla hem opnieuw op als JPG. (${fout.message.split("\n")[0]})`);
      }
    }
  }

  if (fouten.length) {
    throw new Error("\n\nEr klopt iets niet met de foto's:\n- " + fouten.join("\n- ") + "\n");
  }
  return fotos;
}

// Zoekt een foto op; bestaat hij niet, dan stopt het bouwen met uitleg
export function zoekFoto(fotos, pad) {
  const foto = fotos.get(pad);
  if (foto) return foto;
  const map = path.posix.dirname(pad);
  const namen = [...fotos.keys()].filter((p) => path.posix.dirname(p) === map).map((p) => path.posix.basename(p));
  throw new Error(
    `\n\nDe foto "${path.posix.basename(pad)}" staat niet in src/${map}/.\n` +
    `Wel aanwezig: ${namen.join(", ") || "geen foto's"}.\n` +
    `Let op hoofdletters en op .jpg of .jpeg.\n`
  );
}

// "rechts boven" → "focus-rechts focus-boven" (klassen in style.css).
// Leeg betekent het midden.
export function focusKlassen(focus, bestand) {
  const woorden = String(focus || "midden").toLowerCase().trim().split(/\s+/);
  const goed = ["links", "midden", "rechts", "boven", "onder"];
  if (woorden.length > 2 || woorden.some((w) => !goed.includes(w))) {
    throw new Error(
      `\n\n"focus" van de foto "${bestand}" is "${focus}", en dat kent de site niet.\n` +
      `Gebruik links, midden of rechts, eventueel met boven, midden of onder; bijv. "rechts boven".\n`
    );
  }
  return woorden.filter((w) => w !== "midden").map((w) => `focus-${w}`).join(" ");
}
