import assert from "node:assert/strict";
import test from "node:test";
import worker from "./index.js";

test("GET /health returns an OK JSON response", async () => {
  const response = await worker.fetch(new Request("https://example.com/health"));

  assert.equal(response.status, 200);
  assert.match(response.headers.get("content-type"), /^application\/json\b/);
  assert.deepEqual(await response.json(), { status: "ok" });
});

test("other requests retain the existing plain-text response", async () => {
  for (const request of [
    new Request("https://example.com/"),
    new Request("https://example.com/health", { method: "POST" }),
    new Request("https://example.com/unknown")
  ]) {
    const response = await worker.fetch(request);

    assert.equal(response.status, 200);
    assert.equal(response.headers.get("content-type"), "text/plain; charset=UTF-8");
    assert.equal(await response.text(), "ScorFinal test: am reusit!\nTest Codex OK");
  }
});
