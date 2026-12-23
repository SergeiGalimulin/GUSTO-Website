export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    if (!["gusto.ltd", "www.gusto.ltd"].includes(url.hostname)) return new Response("Not found", {status:404});
    if (url.origin !== "https://gusto.ltd") {
      url.host = "gusto.ltd";
      url.protocol = "https:";
      url.port = "";
      return Response.redirect(url.href, 301);
    }
    if (!["GET", "HEAD"].includes(request.method)) return new Response(null, {status:405,headers:{Allow:"GET, HEAD"}});
    if (url.pathname === "/") url.pathname = "/index.html";
    const result = await env.ASSETS.fetch(new Request(url, request));
    if (result.status === 404) return new Response("Страница не найдена", {status:404,headers:{"Content-Type":"text/plain; charset=utf-8"}});
    const response = new Response(result.body, result);
    response.headers.set("X-Content-Type-Options","nosniff");
    response.headers.set("Referrer-Policy","strict-origin-when-cross-origin");
    return response;
  }
};
