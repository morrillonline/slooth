// Keeps a copy of every page image a searcher reads. A film page, a register or a gravestone reaches the agent as browser
// screenshots and zoomed views, which live only in the session's transcript. This saves each one to the project's
// page-views folder as it arrives, so a later reader can check a reading without opening the source again, and a research
// report can show it as a figure. It costs no model turn.
//
// page-views/<agent>/<NNN>.<ext>, listed in page-views/<agent>/views.json:
//   { "views": [ { "file", "at", "agent", "address", "image", "region" } ] }
// address is the last web address the agent opened before the view; image is the image number last typed into a film
// viewer since then; region is the zoomed region, or null for a whole view.

const FOLDER = "page-views";
const EXTENSIONS = { "image/jpeg": "jpg", "image/png": "png", "image/webp": "webp", "image/gif": "gif" };

// The actions of one browser call: a batch's, or the call itself.
const actionsOf = (e) => (Array.isArray(e.actions) ? e.actions : [e]).map((a) => a.input ?? a.args ?? a);

// What each image the call returns was looking at, and the agent's place after the call.
export function looksOf(e, state) {
  const looks = [];
  for (const action of actionsOf(e)) {
    if (typeof action.url === "string" && action.url) { state.address = action.url; state.image = null; }
    if (action.action === "type" && /^\d+\s*$/.test(String(action.text ?? ""))) state.image = Number(String(action.text).trim());
    if (action.action === "zoom" || action.action === "screenshot") looks.push({ address: state.address, image: state.image, region: Array.isArray(action.region) ? action.region : null });
  }
  return looks;
}

// The base64 images of a result: Messages API blocks ({ source: { data, media_type } }) or MCP blocks ({ data, mimeType }).
export function imagesOf(value, out = []) {
  if (Array.isArray(value)) { for (const v of value) imagesOf(v, out); return out; }
  if (!value || typeof value !== "object") return out;
  if (value.type === "image") {
    const data = value.source?.data ?? value.data;
    const type = value.source?.media_type ?? value.mimeType;
    if (typeof data === "string" && EXTENSIONS[type]) out.push({ data, ext: EXTENSIONS[type] });
    return out;
  }
  for (const v of Object.values(value)) imagesOf(v, out);
  return out;
}

// Each agent's place in the pages it reads, and the views saved. A reload starts a new count, so names never repeat: a
// view's number is the count of views already listed.
const agents = new Map();

export const registerPageViews = (on) => {
  on("tool.run", { tool: /browser/i }, async ($, e, next) => {
    const result = await next(e);
    // A view that cannot be saved is lost; the call's result never is.
    try { await save($, e, result); } catch { /* the page stays in the transcript */ }
    return result;
  });
};

async function save($, e, result) {
  if (result.deny || result.isError) return;
  const agent = e.agentId ?? "main";
  if (!agents.has(agent)) agents.set(agent, { address: null, image: null });
  const state = agents.get(agent);
  const looks = looksOf(e, state);
  const images = imagesOf(result.content ?? result.result);
  if (images.length === 0) return;
  const folder = `${await $.session.root()}/${FOLDER}/${agent}`;
  const listFile = `${folder}/views.json`;
  const list = (await $.fs.exists(listFile)) ? JSON.parse(await $.fs.read(listFile)) : { views: [] };
  const at = new Date(await $.clock.now()).toISOString();
  for (const [i, image] of images.entries()) {
    const look = looks.length === images.length ? looks[i] : { address: state.address, image: state.image, region: null };
    const file = `${String(list.views.length + 1).padStart(3, "0")}.${image.ext}`;
    await $.fs.write(`${folder}/${file}`, { base64: image.data });
    list.views.push({ file, at, agent, address: look.address, image: look.image, region: look.region });
  }
  await $.fs.write(listFile, JSON.stringify(list, null, 2) + "\n");
}
