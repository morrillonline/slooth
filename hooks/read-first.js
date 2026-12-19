// A searcher reads a record source's instructions before its first call to that source. A skill can say "read this
// first", and a searcher can skip the line; it cannot skip a refused call. This refuses a call that reaches a source
// until the agent has opened every record-research reference that governs the call, then lets it run.
//
// A call reaches a source when it is a browser call or a web fetch that names the address, or a shell command that
// fetches (curl, wget and the like) and names it. A file counts as read when any call by the same agent names its path.

const REFERENCES = "skills/record-research/references/";

// Which reference file governs which call: a call to a host, or a host under it, and with `paths` only an address
// whose path holds one of them.
export const RULES = [
  { file: "sources/familysearch.md", hosts: ["familysearch.org"] },
  { file: "film-images.md", hosts: ["familysearch.org"], paths: ["/search/film/", "/search/image/", "/ark:/61903/3:1:"] },
  { file: "page-readers.md", hosts: ["familysearch.org"], paths: ["/search/record/", "/ark:/61903/1:1:"] },
  { file: "sources/find-a-grave.md", hosts: ["findagrave.com"] },
  { file: "page-readers.md", hosts: ["findagrave.com"] },
  { file: "sources/internet-archive.md", hosts: ["archive.org", "hathitrust.org"] },
  { file: "sources/chronicling-america.md", hosts: ["loc.gov"] },
  { file: "sources/nara-dpla.md", hosts: ["archives.gov", "dp.la"] },
  { file: "nara-catalog.md", hosts: ["catalog.archives.gov"] },
  { file: "sources/google-books.md", hosts: ["books.google.com"] },
  { file: "sources/google-books.md", hosts: ["googleapis.com", "google.com"], paths: ["/books"] },
  { file: "sources/modern-obituaries.md", hosts: ["legacy.com"] },
  { file: "sources/registry-of-deeds.md", hosts: ["masslandrecords.com", "salemdeeds.com", "nhdeeds.com"] },
  { file: "sources/state-newspapers.md", hosts: ["fultonhistory.com"] },
  { file: "sources/tree-sites.md", hosts: ["wikitree.com", "cyndislist.com", "genealogycenter.info"] },
  { file: "sources/new-brunswick-archives.md", hosts: ["archives.gnb.ca"] },
  { file: "sources/library-archives-canada.md", hosts: ["bac-lac.gc.ca"] },
  { file: "sources/usgenweb.md", hosts: ["usgenweb.org", "usgenwebsites.org", "usgwarchives.net", "rootsweb.com"] },
  { file: "sources/blm-glo.md", hosts: ["glorecords.blm.gov", "glo-entry-prod.blm.gov"] },
  { file: "sources/library-of-virginia.md", hosts: ["lva.virginia.gov"] },
  { file: "sources/ancestry.md", hosts: ["ancestry.com"] },
  { file: "sources/american-ancestors.md", hosts: ["americanancestors.org"] },
  { file: "sources/billiongraves.md", hosts: ["billiongraves.com"] },
  { file: "sources/newspaper-subscriptions.md", hosts: ["genealogybank.com", "newspapers.com"] },
];

const FILES = [...new Set(RULES.map((rule) => rule.file))];
const SHELLS = new Set(["Bash", "PowerShell"]);
// The calls that can read a reference or reach a source.
const TOOLS = ["Read", "Grep", "Glob", "Bash", "PowerShell", "WebFetch",
  "mcp__Claude_Browser__navigate", "mcp__Claude_Browser__browser_batch", "mcp__Claude_Browser__tabs_create"];
const FETCHES = /\b(curl|wget|Invoke-WebRequest|Invoke-RestMethod)\b|\bfetch\(/i;
const ADDRESS = /((?:[a-z0-9-]+\.)+[a-z]{2,})(\/[^\s"'<>\\]*)?/gi;

// Every web address a text names, as { host, path }, the host in lower case and without "www.".
const addresses = (text) => [...String(text).matchAll(ADDRESS)].map((m) => ({ host: m[1].toLowerCase().replace(/^www\./, ""), path: m[2] || "/" }));

const governs = (rule, found) => found.some((a) =>
  rule.hosts.some((h) => a.host === h || a.host.endsWith(`.${h}`)) && (!rule.paths || rule.paths.some((part) => a.path.includes(part))));

// What one call means: the governed files it names, and the governed files it still needs.
export function decide(e, hasRead) {
  const tool = String(e.tool ?? "");
  const text = JSON.stringify(e).replace(/\\\\/g, "/");
  const reads = FILES.filter((file) => text.includes(REFERENCES + file));
  const shell = SHELLS.has(tool);
  const command = shell ? String(e.command ?? "") : "";
  const reaches = /browser/i.test(tool) || tool === "WebFetch" || (shell && FETCHES.test(command));
  const found = reaches ? addresses(shell ? command : text) : [];
  const needed = [...new Set(RULES.filter((rule) => governs(rule, found)).map((rule) => rule.file))];
  return { reads, refuse: needed.filter((file) => !reads.includes(file) && !hasRead(file)) };
}

export function refusal(files, root) {
  const many = files.length > 1;
  const paths = files.map((file) => `${root ? `${root}/` : ""}${REFERENCES}${file}`).join(" and ");
  return `Read ${paths} before this call. ${many ? "They give" : "It gives"} this source's access rules, its search and reading method and its citation form. ` +
    `Read ${many ? "them" : "it"}, then make this call again as ${many ? "they direct" : "it directs"}. Read in the same call the file of each other source you mean to use, so that no later call is refused.`;
}

// The files each agent has read; the main session is "main". A reload only means reading them again.
const read = new Map();

export const registerReadFirst = (on) => {
  on("tool.call", { tool: TOOLS }, async ($, e, next) => {
    const agent = e.agentId ?? "main";
    if (!read.has(agent)) read.set(agent, new Set());
    const seen = read.get(agent);
    const action = decide(e, (file) => seen.has(file));
    for (const file of action.reads) seen.add(file);
    if (action.refuse.length > 0) return { deny: refusal(action.refuse, $.plugin.root) };
    return next(e);
  }).catch(($, e, next) => next(e)); // An error here must never stop a call.
};
