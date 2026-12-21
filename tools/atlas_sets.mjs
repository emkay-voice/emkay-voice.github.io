// atlas-sets/*.json: Emkay as seen on OVOS Atlas' map. The atlas knows nothing about Emkay; a link
// https://emkay.ai/atlas/#set=/atlas-sets/emkay.json asks its map for the repos in one of these files
// (emkay-voice/atlas: "A map of some of it"). Made every night from Emkay's own lists:
//
//   node tools/atlas_sets.mjs atlas-sets
//
//   emkay.json             what Emkay comes with (emkay-voice/emkay, requirements/browser.txt)
//   emkay-home.json        what Emkay Home runs (emkay-voice/emkay-home: its skills.list and image/requirements.txt)
//   emkay-everything.json  Emkay, and every skill and plugin emkay-voice makes (the games, the adventures,
//                          the readings, the teachers …), as the atlas lists them
//
// A file is written only when what it holds changed, so the commit is too.
import fs from "node:fs";
import path from "node:path";

const out = process.argv[2] || "atlas-sets";
const RAW = "https://raw.githubusercontent.com/emkay-voice";
const ATLAS = "https://emkay.ai/atlas/api/repos.json";

async function text(url) {
  const r = await fetch(url);
  if (!r.ok) throw new Error(`${url}: ${r.status}`);
  return r.text();
}

/** The package names in a requirements file or a skills.list: no comments, options, URLs or versions. A
 * package's extras ("ovos-core[skills-essential]") bring what PyPI says they install: the skills, mostly. */
async function names(body) {
  const out = [];
  for (let line of body.split("\n")) {
    line = line.replace(/#.*/, "").trim();
    if (!line || line.startsWith("-") || /:\/\//.test(line)) continue;
    const name = line.replace(/\[.*$/, "").replace(/[<>=!~;@ ].*$/, "").trim().toLowerCase();
    if (!name) continue;
    out.push(name);
    const extras = (/\[([^\]]*)\]/.exec(line) || [, ""])[1].split(",").map((x) => x.trim()).filter(Boolean);
    if (extras.length) out.push(...await extrasOf(name, extras));
  }
  return out;
}
async function extrasOf(name, extras) {
  try {
    const r = await fetch(`https://pypi.org/pypi/${encodeURIComponent(name)}/json`);
    const req = (await r.json()).info.requires_dist || [];
    return req.filter((x) => extras.some((e) => new RegExp(`extra\\s*==\\s*["']${e}["']`).test(x)))
      .map((x) => x.replace(/\[.*$/, "").replace(/[<>=!~;@ (].*$/, "").trim().toLowerCase()).filter(Boolean);
  } catch { return []; }
}

const uniq = (a) => [...new Set(a)].sort();

function write(file, data) {
  const path_ = path.join(out, file);
  const body = JSON.stringify(data, null, 1) + "\n";
  let old = "";
  try { old = fs.readFileSync(path_, "utf8"); } catch {}
  if (old !== body) { fs.writeFileSync(path_, body); console.log(`${file}: ${data.only.length} names`); }
  else console.log(`${file}: unchanged`);
}

fs.mkdirSync(out, { recursive: true });
const emkay = await names(await text(`${RAW}/emkay/main/requirements/browser.txt`));
const home = (await names(await text(`${RAW}/emkay-home/main/emkay_home/profile/skills.list`)))
  .concat(await names(await text(`${RAW}/emkay-home/main/image/requirements.txt`)));
const atlas = (await (await fetch(ATLAS)).json()).repos || {};
const made = Object.entries(atlas)
  .filter(([, r]) => /^emkay-voice\//i.test(r.full) && /skill|plugin/i.test(r.kind || ""))
  .map(([name, r]) => (r.package || name).toLowerCase());

write("emkay.json", { title: "Emkay", about: "What Emkay comes with", only: uniq(emkay) });
write("emkay-home.json", { title: "Emkay Home", about: "What Emkay Home runs", only: uniq(home) });
write("emkay-everything.json", { title: "Emkay, with everything",
  about: "Emkay, and every skill and plugin emkay-voice makes", only: uniq(emkay.concat(made)) });
