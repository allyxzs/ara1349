// grafico.ts — deterministic SVG chart: scene load + minutes (demo project).
import { runDemo } from "./demo.ts";

const esc = (s: string): string => s.replace(/&/g, "&amp;").replace(/</g, "&lt;");

export function chartSvg(): string {
  const plan = runDemo();
  const W = 880, rowH = 44, H = 96 + plan.scenes.length * rowH + 30;
  const maxMin = Math.max(...plan.scenes.map((s) => s.minutes));
  const rows = plan.scenes.map((s, i) => {
    const y = 92 + i * rowH;
    const wMin = Math.round((s.minutes / maxMin) * 300);
    const wLoad = Math.round(s.load * 2.2);
    return [
      `<text x="28" y="${y + 16}" fill="#ffe9e2" font-size="14">${esc(s.name)}</text>`,
      `<rect x="300" y="${y}" width="${wMin}" height="13" rx="6" fill="#ff7a59"/>`,
      `<rect x="300" y="${y + 17}" width="${wLoad}" height="13" rx="6" fill="#ffb35c"/>`,
      `<text x="${308 + Math.max(wMin, wLoad)}" y="${y + 14}" fill="#ffd9cf" font-size="12">${s.minutes} min · load ${s.load}</text>`,
    ].join("\n");
  }).join("\n");
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}">
<rect width="${W}" height="${H}" fill="#1d0f14"/>
<text x="28" y="40" fill="#fff3ee" font-size="22" font-family="sans-serif" font-weight="bold">ARA 1349 · Theatre Atelier — scene load</text>
<text x="28" y="64" fill="#ffb59d" font-size="13" font-family="sans-serif">"${esc(plan.title)}" · coral = minutes · amber = production load (0–100) · readiness ${plan.readiness}/100</text>
${rows}
</svg>
`;
}
