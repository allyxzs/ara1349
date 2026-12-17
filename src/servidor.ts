// servidor.ts — local-only HTTP server (127.0.0.1:13490), stdlib only.
import { createServer, type Server } from "node:http";
import { planProject, TheatreError } from "./teatro.ts";
import { runDemo } from "./demo.ts";
import { pageHtml } from "./pagina.ts";

export const PORT = 13490;
export const VERSION = "1.0.0";

export function createApp(): Server {
  return createServer((req, res) => {
    const send = (code: number, type: string, body: string): void => {
      res.writeHead(code, { "content-type": type }); res.end(body);
    };
    const url = new URL(req.url ?? "/", "http://127.0.0.1");
    if (req.method === "GET" && url.pathname === "/") return send(200, "text/html; charset=utf-8", pageHtml());
    if (req.method === "GET" && url.pathname === "/api/health")
      return send(200, "application/json", JSON.stringify({ ok: true, agente: "ara1349", porta: PORT }));
    if (req.method === "GET" && url.pathname === "/api/demo")
      return send(200, "application/json", JSON.stringify(runDemo()));
    if (req.method === "POST" && url.pathname === "/api/project") {
      let body = "";
      req.on("data", (c) => { body += c; if (body.length > 1_000_000) req.destroy(); });
      req.on("end", () => {
        try { send(200, "application/json", JSON.stringify(planProject(JSON.parse(body)))); }
        catch (e) {
          const msg = e instanceof TheatreError || e instanceof SyntaxError ? e.message : "invalid project";
          send(400, "application/json", JSON.stringify({ error: msg }));
        }
      });
      return;
    }
    send(404, "application/json", JSON.stringify({ error: "not found" }));
  });
}

export function serve(port: number = PORT): Server {
  const s = createApp();
  s.listen(port, "127.0.0.1", () =>
    console.log(`ARA 1349 Theatre Atelier at http://127.0.0.1:${port}/ (local only)`));
  return s;
}
