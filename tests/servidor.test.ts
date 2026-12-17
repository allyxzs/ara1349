import { test } from "node:test";
import assert from "node:assert/strict";
import { createApp, PORT } from "../src/servidor.ts";
import { DEMO_PROJECT } from "../src/demo.ts";

test("health, demo, project POST and 400/404 over local HTTP", async () => {
  assert.equal(PORT, 13490);
  const server = createApp();
  await new Promise<void>((r) => server.listen(0, "127.0.0.1", r));
  const addr = server.address();
  const base = `http://127.0.0.1:${typeof addr === "object" && addr ? addr.port : 0}`;
  try {
    const health = await (await fetch(`${base}/api/health`)).json();
    assert.deepEqual(health, { ok: true, agente: "ara1349", porta: 13490 });
    const demo = await (await fetch(`${base}/api/demo`)).json();
    assert.equal(demo.title, "The Coral Lighthouse");
    const ok = await fetch(`${base}/api/project`, { method: "POST",
      headers: { "content-type": "application/json" }, body: JSON.stringify(DEMO_PROJECT) });
    assert.equal(ok.status, 200);
    assert.equal((await ok.json()).sceneCount, 6);
    const bad = await fetch(`${base}/api/project`, { method: "POST",
      headers: { "content-type": "application/json" }, body: "{}" });
    assert.equal(bad.status, 400);
    assert.equal((await fetch(`${base}/nope`)).status, 404);
    const home = await (await fetch(`${base}/`)).text();
    assert.ok(home.includes("Theatre Atelier"));
  } finally { server.close(); }
});
