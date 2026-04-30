const UPSTREAM_BASE = (Netlify.env.get("UPSTREAM_BASE") || "").replace(/\/$/, "");

const IGNORED_HEADERS = new Set([
  "host",
  "connection",
  "keep-alive",
  "proxy-authenticate",
  "proxy-authorization",
  "te",
  "trailer",
  "transfer-encoding",
  "upgrade",
  "forwarded",
  "x-forwarded-host",
  "x-forwarded-proto",
  "x-forwarded-port",
]);

export default async function handler(request) {
  if (!UPSTREAM_BASE) {
    return new Response("Configuration error: missing upstream", { status: 500 });
  }

  try {
    const url = new URL(request.url);
    const target = UPSTREAM_BASE + url.pathname + url.search;

    const headers = new Headers();
    let clientIP = null;

    for (const [key, value] of request.headers) {
      const lower = key.toLowerCase();

      if (IGNORED_HEADERS.has(lower)) continue;
      if (lower.startsWith("x-nf-") || lower.startsWith("x-netlify-")) continue;

      if (lower === "x-real-ip" || lower === "x-forwarded-for") {
        clientIP = clientIP || value;
        continue;
      }

      headers.set(key, value);
    }

    if (clientIP) headers.set("x-forwarded-for", clientIP);

    const options = {
      method: request.method,
      headers,
      redirect: "manual",
    };

    if (!["GET", "HEAD"].includes(request.method)) {
      options.body = request.body;
    }

    const response = await fetch(target, options);

    const cleanHeaders = new Headers();
    for (const [key, value] of response.headers) {
      if (key.toLowerCase() === "transfer-encoding") continue;
      cleanHeaders.set(key, value);
    }

    return new Response(response.body, {
      status: response.status,
      headers: cleanHeaders,
    });

  } catch (err) {
    return new Response("Upstream request failed", { status: 502 });
  }
}