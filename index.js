export default {
  async fetch(request) {
    const url = new URL(request.url);
    if (request.method === "GET" && url.pathname === "/health") {
      return Response.json({ status: "ok" });
    }

    return new Response("ScorFinal test: am reusit!\nTest Codex OK", {
      headers: { "content-type": "text/plain; charset=UTF-8" }
    });
  }
};
