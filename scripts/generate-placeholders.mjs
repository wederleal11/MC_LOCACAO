/**
 * Gera placeholders SVG institucionais para o site enquanto as
 * fotografias e a logomarca definitivas não são adicionadas.
 *
 * Uso: node scripts/generate-placeholders.mjs
 * (Não é necessário rodar de novo depois de substituir as imagens reais.)
 */
import { writeFileSync, mkdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const NAVY = "#062A5E";
const BRAND = "#075DA8";
const ACCENT = "#0788D1";
const SOLAR = "#F2B619";

function esc(text) {
  return text.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
}

/** Placeholder de fotografia (paisagem) com rótulo. */
function photo({ w = 1200, h = 800, label, sub = "Foto institucional • substituir", accent = SOLAR }) {
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}" role="img" aria-label="${esc(label)}">
  <defs>
    <linearGradient id="g" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="${NAVY}"/>
      <stop offset="0.55" stop-color="${BRAND}"/>
      <stop offset="1" stop-color="${ACCENT}"/>
    </linearGradient>
    <pattern id="dots" width="46" height="46" patternUnits="userSpaceOnUse">
      <circle cx="3" cy="3" r="2.4" fill="#ffffff" opacity="0.06"/>
    </pattern>
  </defs>
  <rect width="${w}" height="${h}" fill="url(#g)"/>
  <rect width="${w}" height="${h}" fill="url(#dots)"/>
  <path d="M0 ${h * 0.72} Q ${w * 0.25} ${h * 0.62}, ${w * 0.5} ${h * 0.72} T ${w} ${h * 0.7} V ${h} H 0 Z" fill="#ffffff" opacity="0.05"/>
  <g transform="translate(${w / 2}, ${h / 2 - 40})" text-anchor="middle" font-family="'Barlow Condensed', Arial, sans-serif">
    <circle cx="0" cy="-6" r="46" fill="${accent}" opacity="0.9"/>
    <path d="M0 -34 C 14 -14, 22 -6, 22 6 a 22 22 0 1 1 -44 0 c 0 -12, 8 -20, 22 -40 Z" fill="${NAVY}"/>
    <text x="0" y="86" fill="#ffffff" font-size="52" font-weight="700" letter-spacing="1">${esc(label)}</text>
    <text x="0" y="124" fill="#ffffff" font-size="24" opacity="0.75" font-family="Arial, sans-serif">${esc(sub)}</text>
  </g>
</svg>`;
}

/** Placeholder Open Graph (1200x630). */
function og() {
  return `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630" role="img" aria-label="MC Locações e Serviços">
  <defs>
    <linearGradient id="g" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="${NAVY}"/>
      <stop offset="1" stop-color="${BRAND}"/>
    </linearGradient>
  </defs>
  <rect width="1200" height="630" fill="url(#g)"/>
  <rect x="0" y="0" width="1200" height="10" fill="${SOLAR}"/>
  <g font-family="'Barlow Condensed', Arial, sans-serif">
    <text x="80" y="250" fill="#ffffff" font-size="78" font-weight="700">MC LOCAÇÕES</text>
    <text x="80" y="330" fill="${SOLAR}" font-size="78" font-weight="700">E SERVIÇOS</text>
    <text x="80" y="400" fill="#ffffff" font-size="34" font-family="Arial, sans-serif" opacity="0.9">Bombas • Poços artesianos • Bombeamento solar</text>
    <text x="80" y="470" fill="#ffffff" font-size="30" font-family="Arial, sans-serif" opacity="0.75">Ituiutaba – MG • (34) 9 9973-3499</text>
  </g>
</svg>`;
}

/** Placeholder da logomarca (substituir pela original). */
function logo({ dark = false } = {}) {
  const textColor = dark ? "#ffffff" : NAVY;
  const subColor = dark ? "#cfe3f5" : BRAND;
  return `<svg xmlns="http://www.w3.org/2000/svg" width="384" height="96" viewBox="0 0 384 96" role="img" aria-label="MC Locações e Serviços">
  <g transform="translate(2,6)">
    <rect x="0" y="0" width="84" height="84" rx="16" fill="${BRAND}"/>
    <path d="M42 12 C 58 40, 68 52, 68 66 a 26 26 0 1 1 -52 0 c 0 -14, 10 -26, 26 -54 Z" fill="#ffffff"/>
    <text x="42" y="62" text-anchor="middle" font-family="Arial, sans-serif" font-size="30" font-weight="700" fill="${BRAND}">MC</text>
  </g>
  <g font-family="Arial, sans-serif" font-weight="700">
    <text x="100" y="44" font-size="35" fill="${textColor}">MC LOCAÇÃO</text>
    <text x="100" y="76" font-size="19" fill="${subColor}" letter-spacing="3.5" font-weight="600">E SERVIÇOS</text>
  </g>
</svg>`;
}

const files = [
  ["public/images/bombas-submersas-mc-locacoes.svg", photo({ label: "BOMBAS SUBMERSAS", accent: ACCENT })],
  ["public/images/assistencia-poco-artesiano.svg", photo({ label: "ASSISTÊNCIA EM POÇOS", accent: ACCENT })],
  ["public/images/perfuracao-poco-artesiano.svg", photo({ label: "PERFURAÇÃO DE POÇOS", accent: SOLAR })],
  ["public/images/painel-solar-bombeamento-agua.svg", photo({ label: "BOMBEAMENTO SOLAR", accent: SOLAR })],
  ["public/images/og-mc-locacoes.svg", og()],
  ["public/logo/mc-locacoes-logo.svg", logo({ dark: false })],
  ["public/logo/mc-locacoes-logo-branca.svg", logo({ dark: true })],
];

for (const [rel, content] of files) {
  const full = join(root, rel);
  mkdirSync(dirname(full), { recursive: true });
  writeFileSync(full, content, "utf8");
  console.log("gerado:", rel);
}
console.log(`\n${files.length} placeholders gerados.`);
