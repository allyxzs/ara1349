# ARA 1349 · Taller de Teatro

[English](README.md) · [Português](README.pt-BR.md) · [Español](README.es.md)

![Demostración de ARA 1349](assets/demo.gif)

<img src="assets/logo.svg" width="120" alt="Logo de ARA 1349">

**Una maqueta de escenario coral que convierte una idea inspirada en el teatro en un plan de producción honesto: escenas, elenco, pies de luz, ensayo y presupuesto, todo en tu máquina.**

Familia ARA 13xx (Cultura, Memoria y Futuro) · TypeScript, Node 22+, cero dependencias · local y privado

## Qué hace

Describe una producción —título, tamaño del elenco, dimensiones del escenario, presupuesto, semanas de ensayo y la lista de escenas (minutos, actores, piezas de escenografía, pies de luz, cambios de vestuario)— y el taller calcula:

- duración, intermedios y duración total de la velada;
- pico de actores en escena, uso del elenco y densidad del escenario por escena;
- totales de pies de luz, escenografía y vestuario, con **carga** de producción 0–100 por escena;
- estimación de horas de ensayo repartidas en tus semanas;
- reparto del presupuesto (escenografía 32%, vestuario 20%, luz 14%, ensayo 18%, difusión 8%, reserva 8%);
- nota de **preparación** 0–100 con avisos explícitos (elenco insuficiente, escenario apretado, escena larga, cambios rápidos, tormenta de pies, ensayo apretado, presupuesto justo) y sugerencias.

La página es un proscenio en miniatura: cortinas coral enmarcan las tablas y cada escena se alza como un bloque cuya altura es su carga de producción. La interfaz es trilingüe completa —**inglés (predeterminado), portugués, español**— con selector visible y preferencia guardada en `localStorage`.

## Demostración (sin conexión, determinista, ficticia)

```console
$ ./bin/ara1349 demo
"The Coral Lighthouse" (comedy-drama) — 6 escenas, 85 min en escena, 1 intermedio, velada de 100 min
Elenco 9, pico 9 en escena, uso 68% · escenario de 88 m²
Pies: 58 de luz (0,68/min), 31 piezas de escenografía, 12 cambios de vestuario
Ensayo estimado: 232,1 h en 7 semanas (33,2 h/semana) · Preparación 71/100 — viable
```

![Interfaz de ARA 1349](assets/print.png)

![Gráfico de carga de escenas](assets/grafico.svg)

## Cómo ejecutarlo

```console
./bin/ara1349 demo                              # demostración sin conexión
./bin/ara1349 plan exemplo/projeto.json         # planifica tu proyecto (--json para JSON)
./bin/ara1349 grafico assets/grafico.svg        # gráfico determinista de carga
./bin/ara1349 serve                             # http://127.0.0.1:13490/
make check                                      # pruebas + diff del gráfico + demo + ejemplo
```

JSON de entrada: `{title, genre?, castSize, stageWidthM, stageDepthM, budget?, currency?, rehearsalWeeks?, scenes:[{name, minutes, actors, setPieces?, lightingCues?, costumeChanges?}]}` — ver `exemplo/projeto.json`.

## API local

| Ruta | Qué |
|---|---|
| `GET /api/health` | `{"ok":true,"agente":"ara1349","porta":13490}` |
| `GET /api/demo` | el plan de demostración en JSON |
| `POST /api/project` | planifica un proyecto (cuerpo JSON) |

## Pruebas

```console
node --test tests/*.test.ts   # o: make test
```

Planificación y avisos del núcleo, demo/gráfico deterministas, API HTTP local y cobertura trilingüe: claves idénticas EN/PT/ES, selector + `localStorage` + inglés predeterminado en el HTML servido y los tres README enlazándose.

## Privacidad

Local y privado por diseño: el servidor escucha solo en `127.0.0.1:13490`, sin peticiones externas, sin CDN, sin telemetría y sin dependencias, solo la biblioteca estándar de Node. Tu proyecto no sale de esta máquina.

## Límites honestos

Es una heurística de planificación sobre los números que escribes. No lee el texto, no elige elenco, no reserva sala, no verifica derechos ni seguridad y no sustituye a dirección, producción ni regiduría. Ensayo y presupuesto son un punto de partida, no una cotización.

## Licencia

MIT © 2026 allyxzs — ver [LICENSE](LICENSE).
