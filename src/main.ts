// main.ts — CLI: demo | plan <file.json> | grafico [out.svg] | serve | --version
import { readFileSync, writeFileSync } from "node:fs";
import { planProject, TheatreError } from "./teatro.ts";
import { runDemo, demoReport } from "./demo.ts";
import { chartSvg } from "./grafico.ts";
import { serve, PORT, VERSION } from "./servidor.ts";

const HELP = `ARA 1349 · Theatre Atelier ${VERSION}
A stage maquette for theatre-inspired projects — local and private.

Usage:
  ./bin/ara1349 demo [--json]           offline demo (fictional production)
  ./bin/ara1349 plan exemplo/projeto.json [--json]
  ./bin/ara1349 grafico [out.svg]       deterministic scene-load chart
  ./bin/ara1349 serve [--porta ${PORT}]  maquette at http://127.0.0.1:${PORT}/
  ./bin/ara1349 --version

Input JSON: {title, genre?, castSize, stageWidthM, stageDepthM, budget?,
currency?, rehearsalWeeks?, scenes:[{name, minutes, actors, setPieces?,
lightingCues?, costumeChanges?}]}
`;

export function main(argv: string[]): number {
  const [cmd, ...rest] = argv;
  try {
    if (cmd === "--version" || cmd === "-v") console.log(`ara1349 ${VERSION}`);
    else if (!cmd || cmd === "help" || cmd === "--help") console.log(HELP);
    else if (cmd === "demo") {
      const p = runDemo();
      console.log(rest.includes("--json") ? JSON.stringify(p, null, 2) : demoReport(p).trimEnd());
    } else if (cmd === "plan" || cmd === "planejar") {
      if (!rest[0]) throw new TheatreError("usage: plan <file.json>");
      const p = planProject(JSON.parse(readFileSync(rest[0], "utf-8")));
      console.log(rest.includes("--json") ? JSON.stringify(p, null, 2) : demoReport(p).trimEnd());
    } else if (cmd === "grafico") {
      const svg = chartSvg();
      if (rest[0]) writeFileSync(rest[0], svg); else process.stdout.write(svg);
    } else if (cmd === "serve") {
      const i = rest.indexOf("--porta");
      serve(i >= 0 ? Number(rest[i + 1]) : PORT);
    } else { console.error(`unknown command: ${cmd}\n${HELP}`); return 2; }
    return 0;
  } catch (e) {
    console.error(`error: ${e instanceof Error ? e.message : String(e)}`);
    return 1;
  }
}

if (import.meta.url === `file://${process.argv[1]}`) {
  const code = main(process.argv.slice(2));
  if (process.argv[2] !== "serve") process.exit(code);
}
