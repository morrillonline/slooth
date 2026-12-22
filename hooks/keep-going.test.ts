import { expect, test } from "claude-code/testing";

// Every call runs, and no subagent is listed.
function calls(on) {
  on("tool.call", () => ({ result: {} }));
  on("agent.list", () => ({ value: [] }));
  on("classic.Stop", () => ({}));
}

const stop = ($, active = false) => $.classic.Stop({ stop_hook_active: active });

test("an open case sends the first stop of a turn back, lets the second end it, and closes with its report", async ($, on) => {
  calls(on);
  expect((await stop($)).block).toBeUndefined();
  await $.tool.call({ tool: "WebFetch", url: "https://example.org/records/1" });
  await $.tool.call({ tool: "mcp__plugin_slooth_gedfire__validate_finding", write: { folder: "findings/I1-a" } });
  expect((await stop($)).block).toContain("after 1 search in this session");
  expect((await stop($, true)).block).toBeUndefined();
  await $.tool.call({ tool: "Write", file_path: "C:\\p\\research-reports\\ann-1800-1850-01\\report.md", content: "x" });
  expect((await stop($)).block).toBeUndefined();
});

test("an open case does not send a stop back while an agent is still at work", async ($, on) => {
  const agents = [{ id: "a1", status: "running" }];
  on("tool.call", () => ({ result: {} }));
  on("agent.list", () => ({ value: agents }));
  on("classic.Stop", () => ({}));
  await $.tool.call({ tool: "mcp__plugin_slooth_gedfire__validate_finding", write: { folder: "findings/I1-a" } });
  expect((await stop($)).block).toBeUndefined();
  agents[0].status = "completed";
  expect((await stop($)).block).toContain("this case is still open");
});
