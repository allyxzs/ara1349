# ARA 1349 · Ateliê de Teatro

[English](README.md) · [Português](README.pt-BR.md) · [Español](README.es.md)

![Demonstração do ARA 1349](assets/demo.gif)

<img src="assets/logo.svg" width="120" alt="Logo do ARA 1349">

**Uma maquete de palco coral que transforma uma ideia inspirada em teatro num plano de produção honesto — cenas, elenco, deixas, ensaio e orçamento, tudo na sua máquina.**

Família ARA 13xx (Cultura, Memória & Futuro) · TypeScript, Node 22+, zero dependências · local e privado

## O que faz

Descreva uma produção — título, tamanho do elenco, dimensões do palco, orçamento, semanas de ensaio e a lista de cenas (minutos, atores, peças de cenário, deixas de luz, trocas de figurino) — e o ateliê calcula:

- duração, intervalos e tamanho total da noite;
- pico de atores em cena, uso do elenco e densidade do palco por cena;
- totais de deixas de luz, peças de cenário e trocas de figurino, com **carga** de produção 0–100 por cena;
- estimativa de horas de ensaio distribuída pelas semanas;
- divisão do orçamento (cenário 32%, figurino 20%, luz 14%, ensaio 18%, divulgação 8%, reserva 8%);
- nota de **prontidão** 0–100 com alertas explícitos (elenco insuficiente, palco apertado, cena longa, trocas rápidas, tempestade de deixas, ensaio espremido, orçamento fino) e sugestões.

A página é um proscênio em miniatura: cortinas coral emolduram as tábuas e cada cena fica em pé no palco como um bloco cuja altura é a carga de produção. A interface é trilíngue completa — **inglês (padrão), português, espanhol** — com seletor visível e preferência salva em `localStorage`.

## Demonstração (offline, determinística, fictícia)

```console
$ ./bin/ara1349 demo
"The Coral Lighthouse" (comedy-drama) — 6 cenas, 85 min de palco, 1 intervalo, noite de 100 min
Elenco 9, pico 9 em cena, uso 68% · palco de 88 m²
Deixas: 58 de luz (0,68/min), 31 peças de cenário, 12 trocas de figurino
Ensaio estimado: 232,1 h em 7 semanas (33,2 h/semana) · Prontidão 71/100 — viável
```

![Interface do ARA 1349](assets/print.png)

![Gráfico de carga das cenas](assets/grafico.svg)

## Como rodar

```console
./bin/ara1349 demo                              # demonstração offline
./bin/ara1349 plan exemplo/projeto.json         # planeje seu projeto (--json para JSON)
./bin/ara1349 grafico assets/grafico.svg        # gráfico determinístico de carga
./bin/ara1349 serve                             # http://127.0.0.1:13490/
make check                                      # testes + diff do gráfico + demo + exemplo
```

JSON de entrada: `{title, genre?, castSize, stageWidthM, stageDepthM, budget?, currency?, rehearsalWeeks?, scenes:[{name, minutes, actors, setPieces?, lightingCues?, costumeChanges?}]}` — veja `exemplo/projeto.json`.

## API local

| Rota | O quê |
|---|---|
| `GET /api/health` | `{"ok":true,"agente":"ara1349","porta":13490}` |
| `GET /api/demo` | o plano da demonstração em JSON |
| `POST /api/project` | planeja um projeto (corpo JSON) |

## Testes

```console
node --test tests/*.test.ts   # ou: make test
```

Planejamento e alertas do núcleo, demo/gráfico determinísticos, API HTTP local e cobertura trilíngue: chaves idênticas EN/PT/ES, seletor + `localStorage` + inglês padrão no HTML servido e os três READMEs se linkando.

## Privacidade

Local e privado por desenho: o servidor escuta só em `127.0.0.1:13490`, sem requisições externas, sem CDN, sem telemetria e sem dependências — só a biblioteca padrão do Node. Seu projeto não sai desta máquina.

## Limites honestos

É uma heurística de planejamento sobre os números que você digita. Não lê texto teatral, não escala elenco, não reserva teatro, não confere direitos nem segurança e não substitui direção, produção ou contrarregra. Ensaio e orçamento são ponto de partida para conversa, não orçamento fechado.

## Licença

MIT © 2026 allyxzs — veja [LICENSE](LICENSE).
