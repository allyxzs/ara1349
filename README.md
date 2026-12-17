# ARA 1349 · Theatre Atelier

[English](README.md) · [Português](README.pt-BR.md) · [Español](README.es.md)

![ARA 1349 demo](assets/demo.gif)

<img src="assets/logo.svg" width="120" alt="ARA 1349 logo">

**A coral stage maquette that turns a theatre-inspired idea into an honest production plan — scenes, cast, cues, rehearsal and budget, all on your own machine.**

Family ARA 13xx (Culture, Memory & Future) · TypeScript, Node 22+, zero dependencies · local & private

## What it does

Describe a production — title, cast size, stage dimensions, budget, rehearsal weeks and a list of scenes (minutes, actors, set pieces, lighting cues, costume changes) — and the atelier computes:

- running time, intermissions and full evening length;
- peak actors on stage, cast utilisation and stage density per scene;
- totals for lighting cues, set pieces and costume changes, plus a 0–100 production **load** per scene;
- a rehearsal-hours estimate spread over your weeks;
- a budget split (set 32%, costumes 20%, lighting 14%, rehearsal 18%, publicity 8%, contingency 8%);
- a 0–100 **readiness** score with explicit warnings (cast overflow, crowded stage, long scene, quick changes, cue storm, rehearsal crunch, thin budget) and suggestions.

The web page is a miniature proscenium: coral curtains frame the boards, and each scene stands on stage as a block whose height is its production load. The interface is fully trilingual — **English (default), Português, Español** — with a visible selector and the preference saved in `localStorage`.

## Demo (offline, deterministic, fictional)

```console
$ ./bin/ara1349 demo
ARA 1349 · Theatre Atelier — demo (fictional production, offline)
"The Coral Lighthouse" (comedy-drama) — 6 scenes, 85 min on stage, 1 intermission(s), evening 100 min
Cast 9, peak 9 on stage, utilisation 68% · stage 88 m²
Cues: 58 lighting (0.68/min), 31 set pieces, 12 costume changes
Rehearsal estimate: 232.1 h over 7 weeks (33.2 h/week)
Budget 42000 USD (494.12/min): set 32%, costumes 20%, lighting 14%, rehearsal 18%, publicity 8%, contingency 8%
Readiness 71/100 — workable
```

![ARA 1349 interface](assets/print.png)

![Scene load chart](assets/grafico.svg)

## Run it

```console
./bin/ara1349 demo                              # offline demo
./bin/ara1349 plan exemplo/projeto.json         # plan your own brief (add --json for JSON)
./bin/ara1349 grafico assets/grafico.svg        # deterministic scene-load chart
./bin/ara1349 serve                             # http://127.0.0.1:13490/
make check                                      # tests + chart diff + demo + example
```

Input JSON: `{title, genre?, castSize, stageWidthM, stageDepthM, budget?, currency?, rehearsalWeeks?, scenes:[{name, minutes, actors, setPieces?, lightingCues?, costumeChanges?}]}` — see `exemplo/projeto.json`.

## Local API

| Route | What |
|---|---|
| `GET /api/health` | `{"ok":true,"agente":"ara1349","porta":13490}` |
| `GET /api/demo` | the demo plan as JSON |
| `POST /api/project` | plan a project brief (JSON body) |

## Tests

```console
node --test tests/*.test.ts   # or: make test
```

Core planning and warnings, deterministic demo/chart, local HTTP API, and trilingual coverage: identical EN/PT/ES dictionary keys, selector + `localStorage` + English default in the served HTML, and the three READMEs linking each other.

## Privacy

Local and private by design: the server binds only to `127.0.0.1:13490`, there are no external requests, no CDN, no telemetry and no dependencies — only the Node standard library. Your production brief never leaves this machine.

## Honest limits

This is a planning heuristic over the numbers you type. It reads no script, casts no actors, books no venue, checks no rights or safety rules, and replaces no director, producer or stage manager. Rehearsal and budget figures are starting points for a conversation, not quotes.

## License

MIT © 2026 allyxzs — see [LICENSE](LICENSE).
