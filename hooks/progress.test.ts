import { expect, mock, test } from "claude-code/testing";

const BAND = { plugin: "slooth", component: "AbovePrompt", props: { hasSurvey: false, isCollapsed: false, isWorking: true, maxRows: 6, bodyColumns: 120 } } as const;

test("a running subagent has a line until its turn ends", async ($, on) => {
  const clock = mock.clock(on);
  on("agent.spawn", () => ({ model: "m", agentId: "a1" }));
  on("agent.list", () => ({ value: [] }));
  on("tool.call", () => ({ result: {} }));
  on("turn.complete", () => ({ text: "" }));
  on("ui.render", ($, e) => h($.ui.resolve(e).Text, {}, "engine"));

  await $.agent.spawn({ prompt: "p", description: "Research Samuel Morrill", subagentType: "researcher" });
  await $.tool.call({ tool: "Bash", command: "node write-finding.js --spec s.json", description: "Save the census finding", agentId: "a1" });
  await clock.advance(120_000);

  const ui = await $.ui.mount({ ...BAND, surface: "desktop" });
  expect((await ui.find({ type: "Text" }))?.text).toBe("Research Samuel Morrill · 2m · 1 finding · Save the census finding (2m ago)");
  await ui.unmount();

  await $.turn.complete({ agentId: "a1", answer: "", durationMs: 1, isAborted: false, turnId: "t", reason: "answer" });
  const after = await $.ui.mount({ ...BAND, surface: "desktop" });
  expect((await after.find({ type: "Text" }))?.text).toBe("engine");
  await after.unmount();
});
