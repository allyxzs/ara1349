// teatro.ts — core of ARA 1349 Theatre Atelier (Ateliê de Teatro).
// Turns a stage-project brief into a production plan: running time, cast and
// stage load, cue totals, a rehearsal estimate, a budget split and honest
// warnings. Pure functions, zero dependencies, nothing leaves the machine.

export interface Scene {
  name: string;
  minutes: number;
  actors: number;
  setPieces?: number;
  lightingCues?: number;
  costumeChanges?: number;
}

export interface Project {
  title: string;
  genre?: string;
  castSize: number;
  stageWidthM: number;
  stageDepthM: number;
  budget?: number;
  currency?: string;
  rehearsalWeeks?: number;
  scenes: Scene[];
}

export interface ScenePlan extends Required<Scene> {
  stageDensity: number; // actors per 10 m² of stage
  load: number; // 0-100 production load of the scene
}

export interface Warning { code: string; scene?: string; detail: string; }

export interface Plan {
  title: string;
  genre: string;
  sceneCount: number;
  totalMinutes: number;
  intermissions: number;
  eveningMinutes: number;
  castSize: number;
  peakActors: number;
  castUtilisationPct: number;
  stageAreaM2: number;
  totals: { setPieces: number; lightingCues: number; costumeChanges: number };
  cuesPerMinute: number;
  rehearsalHours: number;
  rehearsalWeeks: number;
  hoursPerWeek: number;
  budget: number;
  currency: string;
  budgetSplit: { area: string; pct: number; amount: number }[];
  budgetPerMinute: number;
  readiness: number; // 0-100
  verdict: "ready" | "workable" | "overloaded";
  scenes: ScenePlan[];
  warnings: Warning[];
  suggestions: string[];
}

export class TheatreError extends Error {}

function num(v: unknown, field: string, min: number, max: number): number {
  if (typeof v !== "number" || !Number.isFinite(v) || v < min || v > max) {
    throw new TheatreError(`${field} must be a number between ${min} and ${max}`);
  }
  return v;
}
const r1 = (x: number): number => Math.round(x * 10) / 10;
const r2 = (x: number): number => Math.round(x * 100) / 100;

export function validateProject(raw: unknown): Project {
  if (typeof raw !== "object" || raw === null) throw new TheatreError("project must be a JSON object");
  const p = raw as Record<string, unknown>;
  if (typeof p.title !== "string" || !p.title.trim()) throw new TheatreError("title is required");
  if (!Array.isArray(p.scenes) || p.scenes.length === 0) throw new TheatreError("scenes must be a non-empty array");
  if (p.scenes.length > 60) throw new TheatreError("scenes: at most 60");
  const scenes: Scene[] = p.scenes.map((s, i) => {
    if (typeof s !== "object" || s === null) throw new TheatreError(`scenes[${i}] must be an object`);
    const o = s as Record<string, unknown>;
    if (typeof o.name !== "string" || !o.name.trim()) throw new TheatreError(`scenes[${i}].name is required`);
    return {
      name: o.name.trim(),
      minutes: num(o.minutes, `scenes[${i}].minutes`, 0.5, 180),
      actors: Math.round(num(o.actors, `scenes[${i}].actors`, 0, 200)),
      setPieces: Math.round(num(o.setPieces ?? 0, `scenes[${i}].setPieces`, 0, 100)),
      lightingCues: Math.round(num(o.lightingCues ?? 0, `scenes[${i}].lightingCues`, 0, 200)),
      costumeChanges: Math.round(num(o.costumeChanges ?? 0, `scenes[${i}].costumeChanges`, 0, 100)),
    };
  });
  return {
    title: p.title.trim(),
    genre: typeof p.genre === "string" && p.genre.trim() ? p.genre.trim() : "drama",
    castSize: Math.round(num(p.castSize, "castSize", 1, 300)),
    stageWidthM: num(p.stageWidthM, "stageWidthM", 2, 60),
    stageDepthM: num(p.stageDepthM, "stageDepthM", 2, 60),
    budget: num(p.budget ?? 0, "budget", 0, 1e9),
    currency: typeof p.currency === "string" && p.currency.trim() ? p.currency.trim().slice(0, 8) : "USD",
    rehearsalWeeks: num(p.rehearsalWeeks ?? 6, "rehearsalWeeks", 1, 52),
    scenes,
  };
}

const SPLIT: [string, number][] = [
  ["set", 32], ["costumes", 20], ["lighting", 14],
  ["rehearsal", 18], ["publicity", 8], ["contingency", 8],
];

export function planProject(raw: unknown): Plan {
  const p = validateProject(raw);
  const stageAreaM2 = r1(p.stageWidthM * p.stageDepthM);
  const scenes: ScenePlan[] = p.scenes.map((s) => {
    const density = r2((s.actors / stageAreaM2) * 10);
    const load = Math.min(100, Math.round(
      (s.actors / Math.max(1, p.castSize)) * 40 +
      Math.min(25, (s.lightingCues ?? 0) * 1.6) +
      Math.min(20, (s.setPieces ?? 0) * 2.2) +
      Math.min(15, (s.costumeChanges ?? 0) * 3),
    ));
    return { ...s, setPieces: s.setPieces ?? 0, lightingCues: s.lightingCues ?? 0,
      costumeChanges: s.costumeChanges ?? 0, stageDensity: density, load };
  });
  const totalMinutes = r1(scenes.reduce((a, s) => a + s.minutes, 0));
  const intermissions = totalMinutes > 100 ? 2 : totalMinutes > 55 ? 1 : 0;
  const peakActors = Math.max(...scenes.map((s) => s.actors));
  const avgActors = scenes.reduce((a, s) => a + s.actors * s.minutes, 0) / totalMinutes;
  const totals = {
    setPieces: scenes.reduce((a, s) => a + s.setPieces, 0),
    lightingCues: scenes.reduce((a, s) => a + s.lightingCues, 0),
    costumeChanges: scenes.reduce((a, s) => a + s.costumeChanges, 0),
  };
  // Rehearsal estimate: 2.2 h per stage minute, + cue/set complexity, spread
  // over the weeks available. A planning heuristic, stated as such.
  const rehearsalHours = r1(totalMinutes * 2.2 + totals.lightingCues * 0.35 + totals.setPieces * 0.8);
  const weeks = p.rehearsalWeeks ?? 6;
  const hoursPerWeek = r1(rehearsalHours / weeks);
  const budget = p.budget ?? 0;

  const warnings: Warning[] = [];
  const suggestions: string[] = [];
  for (const s of scenes) {
    if (s.actors > p.castSize) warnings.push({ code: "cast-overflow", scene: s.name,
      detail: `${s.actors} actors on stage but cast is ${p.castSize}` });
    if (s.stageDensity > 2.5) warnings.push({ code: "crowded-stage", scene: s.name,
      detail: `${s.stageDensity} actors per 10 m² — blocking will feel cramped` });
    if (s.minutes > 35) warnings.push({ code: "long-scene", scene: s.name,
      detail: `${s.minutes} min without a break risks losing the audience` });
    if (s.costumeChanges > 6) warnings.push({ code: "quick-changes", scene: s.name,
      detail: `${s.costumeChanges} costume changes need dressers and quick-change booths` });
    if (s.lightingCues / s.minutes > 2) warnings.push({ code: "cue-storm", scene: s.name,
      detail: `${r1(s.lightingCues / s.minutes)} lighting cues per minute is hard to call live` });
  }
  if (hoursPerWeek > 30) warnings.push({ code: "rehearsal-crunch",
    detail: `${hoursPerWeek} rehearsal h/week over ${weeks} weeks is a crunch schedule` });
  if (budget > 0 && budget / totalMinutes < 40) warnings.push({ code: "thin-budget",
    detail: `${r2(budget / totalMinutes)} ${p.currency} per stage minute is very thin` });
  if (peakActors < p.castSize * 0.4) suggestions.push("Much of the cast is rarely on stage together — consider doubling roles or a chorus moment.");
  if (intermissions === 0 && totalMinutes > 45) suggestions.push("A single act over 45 minutes works, but warn the audience there is no intermission.");
  if (totals.setPieces > scenes.length * 6) suggestions.push("Set changes dominate: a unit set with movable pieces would cut scene-change time.");
  if (suggestions.length === 0) suggestions.push("Balance looks healthy — lock the cue sheet and schedule a technical rehearsal.");

  let readiness = 100 - warnings.length * 11 - Math.max(0, hoursPerWeek - 18) * 1.2;
  readiness = Math.max(5, Math.min(100, Math.round(readiness)));
  return {
    title: p.title, genre: p.genre ?? "drama", sceneCount: scenes.length,
    totalMinutes, intermissions, eveningMinutes: r1(totalMinutes + intermissions * 15),
    castSize: p.castSize, peakActors,
    castUtilisationPct: Math.round((avgActors / p.castSize) * 100),
    stageAreaM2, totals,
    cuesPerMinute: r2(totals.lightingCues / totalMinutes),
    rehearsalHours, rehearsalWeeks: weeks, hoursPerWeek,
    budget, currency: p.currency ?? "USD",
    budgetSplit: SPLIT.map(([area, pct]) => ({ area, pct, amount: r2((budget * pct) / 100) })),
    budgetPerMinute: totalMinutes ? r2(budget / totalMinutes) : 0,
    readiness,
    verdict: readiness >= 75 ? "ready" : readiness >= 50 ? "workable" : "overloaded",
    scenes, warnings, suggestions,
  };
}
