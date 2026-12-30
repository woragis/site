/** As rotas de admin só existem em desenvolvimento e só atendem a própria máquina. */
const LOCAL = new Set(["localhost", "127.0.0.1", "::1"]);

export function isLocalAdminRequest(request: Request): boolean {
  if (process.env.NODE_ENV !== "development") return false;
  const host = request.headers.get("host");
  if (!host) return false;
  try {
    if (!LOCAL.has(new URL(`http://${host}`).hostname.replace(/^\[|\]$/g, ""))) return false;
    // escrita só a partir da própria página (bloqueia formulários de outros sites)
    const origin = request.headers.get("origin");
    if (request.method !== "GET" && (!origin || new URL(origin).host !== host)) return false;
    return true;
  } catch {
    return false;
  }
}
