// demo.ts — deterministic offline demo (fictional production, fixed data).
import { planProject, type Plan, type Project } from "./teatro.ts";

export const DEMO_PROJECT: Project = {
  title: "The Coral Lighthouse", genre: "comedy-drama", castSize: 9,
  stageWidthM: 11, stageDepthM: 8, budget: 42000, currency: "USD", rehearsalWeeks: 7,
  scenes: [
    { name: "Arrival at the harbour", minutes: 14, actors: 7, setPieces: 5, lightingCues: 9, costumeChanges: 1 },
    { name: "The keeper's kitchen", minutes: 18, actors: 4, setPieces: 7, lightingCues: 6, costumeChanges: 2 },
    { name: "Storm rehearsal", minutes: 12, actors: 9, setPieces: 4, lightingCues: 16, costumeChanges: 3 },
    { name: "Letters never sent", minutes: 16, actors: 3, setPieces: 3, lightingCues: 5, costumeChanges: 1 },
    { name: "Festival of lamps", minutes: 15, actors: 9, setPieces: 8, lightingCues: 14, costumeChanges: 4 },
    { name: "First light", minutes: 10, actors: 6, setPieces: 4, lightingCues: 8, costumeChanges: 1 },
  ],
};

export function runDemo(): Plan { return planProject(DEMO_PROJECT); }

export function demoReport(plan: Plan): string {
  const lines = [
    `ARA 1349 · Theatre Atelier — demo (fictional production, offline)`,
    `"${plan.title}" (${plan.genre}) — ${plan.sceneCount} scenes, ${plan.totalMinutes} min on stage, ` +
      `${plan.intermissions} intermission(s), evening ${plan.eveningMinutes} min`,
    `Cast ${plan.castSize}, peak ${plan.peakActors} on stage, utilisation ${plan.castUtilisationPct}% · stage ${plan.stageAreaM2} m²`,
    `Cues: ${plan.totals.lightingCues} lighting (${plan.cuesPerMinute}/min), ${plan.totals.setPieces} set pieces, ${plan.totals.costumeChanges} costume changes`,
    `Rehearsal estimate: ${plan.rehearsalHours} h over ${plan.rehearsalWeeks} weeks (${plan.hoursPerWeek} h/week)`,
    `Budget ${plan.budget} ${plan.currency} (${plan.budgetPerMinute}/min): ` +
      plan.budgetSplit.map((b) => `${b.area} ${b.pct}%`).join(", "),
    `Readiness ${plan.readiness}/100 — ${plan.verdict}`,
    ``, `Scenes:`,
    ...plan.scenes.map((s) => `  - ${s.name}: ${s.minutes} min, ${s.actors} actors, load ${s.load}/100`),
    ``, `Warnings: ${plan.warnings.length ? "" : "none"}`,
    ...plan.warnings.map((w) => `  ! [${w.code}]${w.scene ? " " + w.scene + ":" : ""} ${w.detail}`),
    `Suggestions:`,
    ...plan.suggestions.map((s) => `  * ${s}`),
    ``,
    `Honest limits: a planning heuristic over the brief you type — it reads no`,
    `script, books no venue and replaces no director, producer or stage manager.`,
  ];
  return lines.join("\n") + "\n";
}
