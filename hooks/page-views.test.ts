import { expect, test } from "claude-code/testing";

// A project folder /p in memory: `files` holds what the mod writes, by path.
// The kit resolves a path as the platform does ("C:\p\x" on Windows), so each is read back as "/p/x".
const at = (path) => path.replace(/^[A-Za-z]:/, "").replace(/\\/g, "/");

function project(on) {
  const files = {};
  on("session.root", () => ({ value: "/p" }));
  on("clock.now", () => ({ value: Date.parse("2026-12-17T12:00:00Z") }));
  on("fs.exists", ($, e) => ({ value: at(e.path) in files }));
  on("fs.read", ($, e) => ({ value: files[at(e.path)] }));
  on("fs.write", ($, e) => { files[at(e.path)] = e.base64 !== undefined ? { base64: e.base64 } : e.text; return { value: undefined }; });
  return files;
}

const PNG = { type: "image", source: { type: "base64", media_type: "image/png", data: "iVBORw0KGgo=" } };
const JPEG = { type: "image", source: { type: "base64", media_type: "image/jpeg", data: "/9j/4AAQ" } };

test("each page image a searcher reads is saved with the address and film image it was looking at", async ($, on) => {
  const files = project(on);
  on("tool.run", ($, e) => (e.tool.endsWith("navigate") ? { result: "opened", content: [{ type: "text", text: "opened" }] }
    : { result: "ok", content: [{ type: "text", text: "two views" }, PNG, JPEG] }));
  const film = "https://www.familysearch.org/search/film/007704235";
  await $.tool.run({ tool: "mcp__Claude_Browser__navigate", url: film, agentId: "a1" });
  await $.tool.run({ tool: "mcp__Claude_Browser__browser_batch", agentId: "a1", actions: [
    { name: "act", input: { action: "type", text: "450" } },
    { name: "act", input: { action: "screenshot" } },
    { name: "act", input: { action: "zoom", region: [0, 0, 400, 300] } },
  ] });
  expect(files["/p/page-views/a1/001.png"]).toEqual({ base64: "iVBORw0KGgo=" });
  expect(files["/p/page-views/a1/002.jpg"]).toEqual({ base64: "/9j/4AAQ" });
  const { views } = JSON.parse(files["/p/page-views/a1/views.json"]);
  expect(views.map((v) => [v.file, v.address, v.image, v.region])).toEqual([
    ["001.png", film, 450, null],
    ["002.jpg", film, 450, [0, 0, 400, 300]],
  ]);
});

test("a call that returns no image, or fails, saves nothing and its result is unchanged", async ($, on) => {
  const files = project(on);
  on("tool.run", ($, e) => (e.tool.endsWith("find") ? { result: "x", isError: true, content: [PNG] } : { result: "text only", content: [{ type: "text", text: "a page" }] }));
  const plain = await $.tool.run({ tool: "mcp__Claude_Browser__get_page_text", agentId: "a2" });
  expect(plain.result).toBe("text only");
  await $.tool.run({ tool: "mcp__Claude_Browser__find", agentId: "a2" });
  expect(Object.keys(files)).toEqual([]);
});

test("a view that cannot be saved still gives the agent its page", async ($, on) => {
  on("session.root", () => ({ value: "/p" }));
  on("clock.now", () => ({ value: 0 }));
  on("fs.exists", () => ({ value: false }));
  on("fs.write", () => { throw new Error("disk full"); });
  on("tool.run", () => ({ result: "the page", content: [PNG] }));
  const result = await $.tool.run({ tool: "mcp__Claude_Browser__screenshot", agentId: "a3" });
  expect(result.result).toBe("the page");
});
