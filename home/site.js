// emkay.ai/home/ and its guides: the language, the texts, the copy button.
//
// Every page under home/ loads texts.js (all their texts, by language) and
// this. An element shows the text of its data-t key; <body data-page="pi">
// takes its title and description from pi_title / pi_description (the start
// page from title / description). The language is the one on the front page:
// ?lang=, then the one picked before ("emkay-site-lang"), then the browser's.
const LANGS = Object.keys(TEXTS);
function pickLang() {
  const q = new URLSearchParams(location.search).get("lang");
  let saved = null;
  try { saved = localStorage.getItem("emkay-site-lang"); } catch {}
  for (const want of [q, saved, ...(navigator.languages || [navigator.language])]) {
    if (!want) continue;
    // Norwegian as "no" or "nn" reads the Bokmål texts
    const w = want.toLowerCase().replace(/^(no|nn)(?=-|$)/, "nb");
    const hit = LANGS.find((l) => l.toLowerCase() === w) || LANGS.find((l) => l.split("-")[0].toLowerCase() === w.split("-")[0]);
    if (hit) return hit;
  }
  return "en";
}
let lang = pickLang();
const t = (key) => TEXTS[lang][key] ?? TEXTS.en[key] ?? "";
const page = document.body.dataset.page;
const onLang = [];          // what else a page does when the language changes

function render() {
  document.documentElement.lang = lang;
  document.title = t(page ? `${page}_title` : "title") + (page ? " – Emkay Home" : "");
  const desc = document.querySelector('meta[name="description"]');
  if (desc) desc.content = t(page ? `${page}_description` : "description");
  // texts may hold <b>, <code> and links: they are ours, from texts.js
  document.querySelectorAll("[data-t]").forEach((el) => { el.innerHTML = t(el.dataset.t); });
  onLang.forEach((f) => f());
}

const picker = document.getElementById("lang");
for (const l of LANGS) picker.append(new Option(TEXTS[l]._name, l));
picker.value = lang;
picker.onchange = () => {
  lang = picker.value;
  try { localStorage.setItem("emkay-site-lang", lang); } catch {}
  render();
};
render();

// Copy the one line (and say so for a moment).
const copy = document.getElementById("copy");
if (copy) copy.onclick = async () => {
  try {
    await navigator.clipboard.writeText(document.getElementById("cmd").textContent);
    copy.textContent = t("copied");
    setTimeout(() => { copy.textContent = t("copy"); }, 1800);
  } catch {}
};
