// news.json: what's new in Emkay Discussions, for "what's new in Emkay?"
// (ovos-skill-about-emkay). Emkay cannot read Discussions itself – GitHub
// wants a token for that – so this runs every hour, here, and the skill
// reads https://emkay.ai/news.json.
//
//   GITHUB_TOKEN=… node tools/news.mjs news.json
//
// Each thread: its number, its group (the category's slug), title, link and
// when it was started. A post can carry what Emkay says about it, and its
// title, per language, in a comment GitHub does not show:
//
//   <!-- emkay
//   en: Emkay Blocks is here: …
//   da: Emkay Blocks er her: …
//   title.da: Emkay Blocks er her
//   -->
//
// The file holds no time of its own, so it only changes when the news does.
import fs from "node:fs";

const out = process.argv[2] || "news.json";
const query = `{
  repository(owner: "emkay-voice", name: "emkay") {
    discussionCategories(first: 30) { nodes { slug name } }
    discussions(first: 50, orderBy: {field: CREATED_AT, direction: DESC}) {
      nodes { number title url createdAt body category { slug } }
    }
  }
}`;

const r = await fetch("https://api.github.com/graphql", {
  method: "POST",
  headers: { Authorization: `bearer ${process.env.GITHUB_TOKEN}`, "Content-Type": "application/json" },
  body: JSON.stringify({ query }),
});
const j = await r.json();
if (!r.ok || j.errors) throw new Error(JSON.stringify(j.errors || j));
const repo = j.data.repository;

/** What Emkay says about a post, and its title, per language, from its
 *  <!-- emkay … --> comment: {speak, titles}, each undefined when not there. */
function said(body) {
  const m = /<!--\s*emkay\s*\n([\s\S]*?)-->/.exec(body || "");
  const out = { speak: {}, titles: {} };
  for (const line of m ? m[1].split("\n") : []) {
    const l = /^\s*(title\.)?([a-z]{2}(?:-[A-Z]{2})?)\s*:\s*(.+?)\s*$/.exec(line);
    if (l) out[l[1] ? "titles" : "speak"][l[2]] = l[3];
  }
  const some = (o) => (Object.keys(o).length ? o : undefined);
  return { speak: some(out.speak), titles: some(out.titles) };
}

const news = {
  groups: repo.discussionCategories.nodes.map((c) => ({ id: c.slug, name: c.name })),
  items: repo.discussions.nodes.map((d) => ({
    id: d.number, group: d.category.slug, title: d.title, url: d.url,
    created: d.createdAt, ...said(d.body),
  })),
};
fs.writeFileSync(out, JSON.stringify(news, null, 1) + "\n");
console.log(`${out}: ${news.items.length} threads in ${news.groups.length} groups`);
