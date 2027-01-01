// skill/library.ts
import { readFileSync } from "node:fs";
import { parseArgs } from "node:util";

// ../packages/core/src/quran-search/normalize.ts
var DROP = new Set([65279, 1600, 1648]);
function isDropped(code) {
  return DROP.has(code) || code >= 1552 && code <= 1562 || code >= 1611 && code <= 1631 || code >= 1750 && code <= 1773;
}
var FOLD = {
  أ: "ا",
  إ: "ا",
  آ: "ا",
  ٱ: "ا",
  ٲ: "ا",
  ٳ: "ا",
  ٵ: "ا",
  ؤ: "و",
  ئ: "ي",
  ة: "ه",
  ى: "ي",
  ی: "ي",
  ک: "ك"
};
function isSpace(ch) {
  return ch === " " || ch === `
` || ch === "\t" || ch === " " || ch === "\r";
}
function normalizeWithMap(input) {
  const out = [];
  const map = [];
  let pendingSpace = -1;
  for (let i = 0;i < input.length; i++) {
    const ch = input[i];
    const code = ch.charCodeAt(0);
    if (isDropped(code))
      continue;
    if (isSpace(ch)) {
      if (out.length > 0 && pendingSpace < 0)
        pendingSpace = i;
      continue;
    }
    if (pendingSpace >= 0) {
      out.push(" ");
      map.push(pendingSpace);
      pendingSpace = -1;
    }
    out.push(FOLD[ch] ?? ch.toLowerCase());
    map.push(i);
  }
  return { text: out.join(""), map };
}
function normalizeArabic(input) {
  return normalizeWithMap(input).text;
}

// src/developers/search.ts
var fold = (s) => normalizeArabic(s.normalize("NFKD").replace(/[\u0300-\u036f]/g, "").replace(/[\u0660-\u0669\u06f0-\u06f9]/g, (d) => String(d.charCodeAt(0) & 15)));
var bare = (w) => w.replace(/^(?:وال|ال)(?=..)/, "");
var words = (s) => fold(s).split(/[^a-z0-9\u0621-\u064a]+/).filter(Boolean).map(bare);
var index = (...texts) => ` ${[...new Set(texts.flatMap(words).flatMap((w) => /^و...+/.test(w) ? [w, bare(w.slice(1))] : [w]))].join(" ")} `;
var SMALL = new Set(words("a an and the to of in on for with from how do i my is في من إلى على عن مع أو كيف هذا هذه"));
var hits = (text, asked) => asked.filter((w) => text.includes(` ${w}`)).length;
function choose(list, query) {
  const all = words(query);
  const asked = all.some((w) => !SMALL.has(w)) ? all.filter((w) => !SMALL.has(w)) : all;
  if (query.trim() && !asked.length)
    return [];
  const found = list.map((x) => hits(x.text, asked));
  const need = Math.min(asked.length, found.includes(asked.length) ? asked.length : 1);
  return list.flatMap((entry, i) => found[i] < need ? [] : [{ entry, order: (asked.length - found[i]) * 3 + (entry.pick ? 0 : asked.length && hits(entry.name, asked) ? 1 : 2) }]).sort((a, b) => a.order - b.order);
}
var passes = (s, a) => (!a.category || s.category === a.category) && (!a.platform || s.platforms.includes(a.platform)) && (!a.free || s.cost === "free") && (!a.noKey || s.key === "none") && (!a.language || !s.languages || s.languages.includes(a.language));
var entries = (c) => c.sources.map((s) => ({ s, text: searchText(["ar", "en"], s, c.categories.find((x) => x.id === s.category)), name: index(s.name.ar, s.name.en), pick: s.pick }));
var speaks = (c, language) => c.sources.some((s) => s.languages?.includes(language));
var ask = (all, a) => choose(all.filter((x) => passes(x.s, a)), a.query ?? "").map((x) => x.entry.s);
var RIWAYAT = {
  hafs: { ar: "حفص", en: "Hafs" },
  shubah: { ar: "شعبة", en: "Shubah" },
  warsh: { ar: "ورش", en: "Warsh" },
  qalun: { ar: "قالون", en: "Qalun" },
  duri: { ar: "الدوري", en: "Al-Duri" },
  susi: { ar: "السوسي", en: "Al-Susi" },
  bazzi: { ar: "البزي", en: "Al-Bazzi" }
};
function searchText(langs, s, c) {
  const said = Object.entries(RIWAYAT).filter(([id]) => s.riwayat?.includes(id) || s.keywords.some((k) => k.toLowerCase() === id)).flatMap(([, n]) => [n.ar, n.en]);
  return index(s.name.ar, s.name.en, s.owner, ...langs.map((l) => s.summary[l]), c.name.ar, c.name.en, ...said, ...s.keywords);
}

// skill/library.ts
var LIVE = "https://tmaninah.com/developers/catalog.json";
var HELP = `Tmaninah's library for developers
  node library.mjs categories
  node library.mjs search "<words>" [--category id] [--platform android|ios|web|server] [--language ar] [--free] [--no-key] [--limit n]
  node library.mjs source <id>
  node library.mjs guide <id> [ar|en]`;
async function load() {
  try {
    const r = await fetch(process.env.TMANINAH_CATALOG ?? LIVE, { signal: AbortSignal.timeout(8000) });
    if (!r.ok)
      throw new Error(String(r.status));
    return await r.json();
  } catch {
    const c = JSON.parse(readFileSync(new URL("../references/catalog.json", import.meta.url), "utf8"));
    console.error(`(offline copy of ${c.updated}: check that a link still opens before you rely on it)`);
    return c;
  }
}
var show = (x) => console.log(JSON.stringify(x, null, 1));
var stop = (text) => {
  console.error(text);
  process.exit(1);
};
var PLATFORMS = ["android", "ios", "web", "server"];
function read() {
  try {
    return parseArgs({ allowPositionals: true, options: { category: { type: "string" }, platform: { type: "string" }, language: { type: "string" }, limit: { type: "string" }, free: { type: "boolean" }, "no-key": { type: "boolean" } } });
  } catch (e) {
    return stop(`${e.message}

${HELP}`);
  }
}
var { values: v, positionals: [command, ...rest] } = read();
if (!["categories", "search", "source", "guide"].includes(command))
  stop(HELP);
var limit = Number(v.limit ?? 10);
if (!Number.isInteger(limit) || limit < 1)
  stop(`--limit takes a number from 1, not "${v.limit}"`);
if (v.platform && !PLATFORMS.includes(v.platform))
  stop(`No platform "${v.platform}". They are: ${PLATFORMS.join(", ")}`);
var c = await load();
if (command === "categories")
  show({ updated: c.updated, categories: c.categories, guides: c.guides.map((g) => ({ id: g.id, title: g.title })) });
if (command === "search") {
  if (v.category && !c.categories.some((x) => x.id === v.category))
    stop(`No category "${v.category}". They are: ${c.categories.map((x) => x.id).join(", ")}`);
  if (v.language && !speaks(c, v.language))
    stop(`No source in "${v.language}". Use a short code, such as ar, en, ur or id.`);
  const found = ask(entries(c), { query: rest.join(" "), category: v.category, platform: v.platform, free: v.free, noKey: v["no-key"], language: v.language });
  show({ found: found.length, sources: found.slice(0, limit).map((s) => ({ id: s.id, name: s.name.en, owner: s.owner, summary: s.summary.en, category: s.category, cost: s.cost, key: s.key, usage: s.usage, limits: s.limits?.en, status: s.status, pick: s.pick })) });
}
if (command === "source") {
  const s = c.sources.find((x) => x.id === rest[0]);
  if (!s)
    stop(`No source "${rest[0]}". Use search to find its id.`);
  else {
    const { hosts: _h, keywords: _k, appSourceIds: _a, ...open } = s;
    show(open);
  }
}
if (command === "guide") {
  const g = c.guides.find((x) => x.id === rest[0]);
  const lang = rest[1] ?? v.language ?? "en";
  if (!["ar", "en"].includes(lang))
    stop(`The guides are in ar and en, not "${lang}"`);
  if (!g)
    stop(`No guide "${rest[0]}". They are: ${c.guides.map((x) => x.id).join(", ")}`);
  else
    console.log(`# ${g.title[lang]}

${g.body[lang]}`);
}
