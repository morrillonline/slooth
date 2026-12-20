import { expect, test } from "claude-code/testing";
import { MAX_CONTEXT, MAX_STEPS } from "./handoff.js";

// Every call runs, and no subagent is listed, so only the handoff rule decides.
function calls(on) {
  on("tool.call", () => ({ result: {} }));
  on("agent.list", () => ({ value: [] }));
}

const search = (agentId) => ({ tool: "WebFetch", url: "https://example.org/records/x", agentId });

test("a subagent's search is refused after MAX_STEPS searches, and its other calls still run", async ($, on) => {
  calls(on);
  for (let i = 0; i < MAX_STEPS; i += 1) expect((await $.tool.call(search("r1"))).deny).toBeUndefined();
  const refused = await $.tool.call(search("r1"));
  expect(refused.deny).toContain("Hand over now");
  expect((await $.tool.call({ tool: "Write", file_path: "findings/x.json", content: "{}", agentId: "r1" })).deny).toBeUndefined();
  expect((await $.tool.call({ tool: "Bash", command: "ls findings", agentId: "r1" })).deny).toBeUndefined();
  expect((await $.tool.call(search("r2"))).deny).toBeUndefined();
});

test("a subagent's search is refused once one of its turns reads MAX_CONTEXT tokens", async ($, on) => {
  calls(on);
  on("turn.step", async function* ($, e) {
    return { turnId: e.turnId, index: e.index, answer: "", toolUses: [], stopReason: "tool_use",
      usage: { input_tokens: 10, output_tokens: 5, cache_read_input_tokens: MAX_CONTEXT, cache_creation_input_tokens: 0 } };
  });
  expect((await $.tool.call(search("r3"))).deny).toBeUndefined();
  const stream = $.turn.step({ turnId: "t", index: 0, model: "claude-test", messageCount: 1, agentId: "r3" });
  let step = await stream.next();
  while (step.done !== true) step = await stream.next();
  expect((await $.tool.call(search("r3"))).deny).toContain(`${MAX_CONTEXT / 1000}k tokens a turn`);
});

test("the main session is never refused", async ($, on) => {
  calls(on);
  for (let i = 0; i < MAX_STEPS + 3; i += 1) expect((await $.tool.call({ tool: "WebFetch", url: "https://example.org/x" })).deny).toBeUndefined();
});
