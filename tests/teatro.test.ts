import { test } from "node:test";
import assert from "node:assert/strict";
import { planProject, TheatreError } from "../src/teatro.ts";
import { runDemo, DEMO_PROJECT } from "../src/demo.ts";
import { chartSvg } from "../src/grafico.ts";

test("demo plan: totals, intermission, budget split sums to budget", () => {
  const p = runDemo();
  assert.equal(p.sceneCount, 6);
  assert.equal(p.totalMinutes, 85);
  assert.equal(p.intermissions, 1);
  assert.equal(p.eveningMinutes, 100);
  assert.equal(p.peakActors, 9);
  assert.equal(p.stageAreaM2, 88);
  assert.equal(p.totals.lightingCues, 58);
  const sum = p.budgetSplit.reduce((a, b) => a + b.amount, 0);
  assert.ok(Math.abs(sum - p.budget) < 0.01);
  assert.ok(p.readiness >= 5 && p.readiness <= 100);
});

test("warnings fire for cast overflow, crowded stage and cue storm", () => {
  const p = planProject({ title: "Tiny", castSize: 2, stageWidthM: 3, stageDepthM: 3,
    rehearsalWeeks: 2, scenes: [{ name: "Mob", minutes: 40, actors: 12, lightingCues: 90, costumeChanges: 9 }] });
  const codes = p.warnings.map((w) => w.code);
  for (const c of ["cast-overflow", "crowded-stage", "long-scene", "quick-changes", "cue-storm"])
    assert.ok(codes.includes(c), c);
  assert.equal(p.verdict, "overloaded");
});

test("validation rejects bad input with TheatreError", () => {
  assert.throws(() => planProject(null), TheatreError);
  assert.throws(() => planProject({ title: "x", castSize: 1, stageWidthM: 5, stageDepthM: 5, scenes: [] }), TheatreError);
  assert.throws(() => planProject({ ...DEMO_PROJECT, castSize: 0 }), TheatreError);
  assert.throws(() => planProject({ ...DEMO_PROJECT, scenes: [{ name: "a", minutes: -1, actors: 1 }] }), TheatreError);
});

test("deterministic: same input, same plan and same chart bytes", () => {
  assert.deepEqual(runDemo(), runDemo());
  assert.equal(chartSvg(), chartSvg());
  assert.ok(chartSvg().startsWith("<svg"));
});

test("short single-act show gets no intermission and a suggestion", () => {
  const p = planProject({ title: "Solo", castSize: 1, stageWidthM: 6, stageDepthM: 5,
    scenes: [{ name: "Monologue", minutes: 50, actors: 1 }] });
  assert.equal(p.intermissions, 0);
  assert.ok(p.suggestions.length >= 1);
});
