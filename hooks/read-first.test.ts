import { expect, test } from "claude-code/testing";

const FAMILYSEARCH = "skills/record-research/references/sources/familysearch.md";
const FILM = "skills/record-research/references/film-images.md";

// Every call runs, and no subagent is listed, so only the read-first rule decides.
function calls(on) {
  on("tool.call", () => ({ result: {} }));
  on("agent.list", () => ({ value: [] }));
}

test("a call to a record source is refused until its reference is read, then runs", async ($, on) => {
  calls(on);
  const search = { tool: "WebFetch", url: "https://www.familysearch.org/search/catalog", agentId: "r1" };

  const refused = await $.tool.call(search);
  expect(refused.deny).toContain(FAMILYSEARCH);

  await $.tool.call({ tool: "Read", file_path: `C:\\plugins\\slooth\\${FAMILYSEARCH.replace(/\//g, "\\")}`, agentId: "r1" });
  expect((await $.tool.call(search)).deny).toBeUndefined();
});

test("a film image needs its own reference too, and each agent reads for itself", async ($, on) => {
  calls(on);
  await $.tool.call({ tool: "Read", file_path: `/plugin/${FAMILYSEARCH}`, agentId: "r2" });

  const film = await $.tool.call({ tool: "mcp__Claude_Browser__navigate", url: "https://www.familysearch.org/search/film/008123456", agentId: "r2" });
  expect(film.deny).toContain(FILM);
  expect(film.deny).not.toContain(FAMILYSEARCH);

  const other = await $.tool.call({ tool: "mcp__Claude_Browser__navigate", url: "https://www.familysearch.org/", agentId: "r3" });
  expect(other.deny).toContain(FAMILYSEARCH);
});

test("a call that reaches no listed source, or only names one, runs", async ($, on) => {
  calls(on);
  expect((await $.tool.call({ tool: "WebFetch", url: "https://example.org/", agentId: "r4" })).deny).toBeUndefined();
  expect((await $.tool.call({ tool: "Bash", command: "echo https://www.familysearch.org/ >> notes.txt", agentId: "r4" })).deny).toBeUndefined();
  expect((await $.tool.call({ tool: "Bash", command: "curl -s https://www.familysearch.org/", agentId: "r4" })).deny).toContain(FAMILYSEARCH);
});

test("each tested site is held until its reference is read", async ($, on) => {
  calls(on);
  const sites = [
    ["https://fultonhistory.com/Fulton.html", "sources/state-newspapers.md"],
    ["https://obituaries.rootsweb.com/obits/searchObits", "sources/usgenweb.md"],
  ];
  for (const [url, file] of sites) {
    const refused = await $.tool.call({ tool: "mcp__Claude_Browser__navigate", url, agentId: "r5" });
    expect(refused.deny).toContain(file);
  }
});
