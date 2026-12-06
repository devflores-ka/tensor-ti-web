// Worker de tensorti.cl.
//
// El sitio es estático (Astro genera dist/) y Cloudflare lo sirve directamente.
// Este Worker solo atiende /api/* (ver "run_worker_first" en wrangler.jsonc);
// cualquier otra ruta se entrega desde los archivos estáticos.

import { onRequestPost, type Env as EnvCotizar } from "./cotizar";

interface Env extends EnvCotizar {
  ASSETS: { fetch(request: Request): Promise<Response> };
}

export default {
  async fetch(request: Request, env: Env): Promise<Response> {
    const { pathname } = new URL(request.url);

    if (pathname === "/api/cotizar") {
      if (request.method === "POST") return onRequestPost({ request, env });
      return new Response("Método no permitido", { status: 405, headers: { Allow: "POST" } });
    }
    if (pathname.startsWith("/api/")) return new Response("No encontrado", { status: 404 });

    return env.ASSETS.fetch(request);
  },
};
