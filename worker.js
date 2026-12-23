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
    if (result.status === 200 && /\.(mp4|webm)$/i.test(url.pathname)) {
      response.headers.set("Accept-Ranges", "bytes");
      const range = request.headers.get("Range") || "";
      const match = /^bytes=(\d*)-(\d*)$/i.exec(range);
      if (request.method === "GET" && match && (match[1] || match[2]) && !request.headers.has("If-Range")) {
        const bytes = await response.arrayBuffer();
        const size = bytes.byteLength;
        const start = match[1] ? Number(match[1]) : Math.max(0, size - Number(match[2]));
        const end = match[1] && match[2] ? Math.min(Number(match[2]), size - 1) : size - 1;
        const headers = new Headers(response.headers);
        if (start > end || start >= size) {
          headers.set("Content-Range", "bytes */" + size);
          headers.set("Content-Length", "0");
          return new Response(null, {status:416, headers});
        }
        headers.set("Content-Range", "bytes " + start + "-" + end + "/" + size);
        headers.set("Content-Length", String(end - start + 1));
        return new Response(bytes.slice(start, end + 1), {status:206, headers});
      }
    }
    return response;
  }
};
