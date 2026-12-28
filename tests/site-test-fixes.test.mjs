// Fixes for the weekly website test of 2026-12-22: grade filter, static copy,
// keyboard ratings, share tags, heading levels. Run: node --test "tests/*.test.mjs"
import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync, readdirSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { core, renderHome, renderDirectory, renderProfileBody } from "../api/_lib/pages.mjs";
import {
  groupSchools, normalizeSchool, renderCityPage, renderProfilePage, renderSchoolPage, renderSitemap, renderStatePage,
} from "../api/_lib/school-page.mjs";
import { staticSchools } from "../api/_lib/static-copy.mjs";
import schoolPage from "../api/school-page.mjs";
import seoPage from "../api/seo-page.mjs";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const read = (f) => readFileSync(path.join(ROOT, f), "utf8");
const SITE = "https://www.islamicschoolreview.com";
const COPY = JSON.parse(read("data/schools.json"));
const SCHOOLS = COPY.map(normalizeSchool);

// ---------- Grade filter ----------
const E = "elementary", M = "middle", H = "high";
const GRADES = {
  // Every wording in the live table on 2026-12-28.
  "PreK–12": [E, M, H], "VPK–12": [E, M, H], "K–12": [E, M, H], "K–12 (online)": [E, M, H], "1–12": [E, M, H],
  "3–12": [E, M, H], "5–12": [E, M, H], "7–12": [M, H], "Grades 6-12": [M, H], "K–9": [E, M, H], "PreK–10": [E, M, H],
  "PreK–8": [E, M], "K–8": [E, M], "PreK–7": [E, M], "K–7": [E, M], "PreK–5": [E], "PreK–4": [E], "PreK–2": [E],
  "Preschool–3": [E], "PreK–5, 9–12": [E, H], "K–8 (with 9–12 Learning Center)": [E, M, H],
  // Wordings schools use on the form or on their own sites.
  "Pre-K to 8th Grade": [E, M], "PK3–6th Grade": [E, M], "PreK3 - Grade 5": [E], "Kindergarten through 5th": [E],
  "K12": [E, M, H], "K-12": [E, M, H], "Grade K – Grade 5": [E], "Grades 1, 2 and 3": [E], "TK–8": [E, M],
  "Developmental Kindergarten–8": [E, M], "6th to 8th grade": [M], "Grade 9": [H], "Middle and high school": [M, H],
  "Junior high": [M], "Elementary": [E],
  // Nothing to go on: no level.
  "": [], "Hifz program": [], "Ages 3-5": [],
};
test("grade filter: a school matches every level its grades reach, and no other", () => {
  for (const [grades, want] of Object.entries(GRADES)) {
    assert.deepEqual([E, M, H].filter((level) => core.matchesGrade({ grades }, level)), want, JSON.stringify(grades));
  }
  assert.deepEqual([E, M, H].filter((level) => core.matchesGrade({ grades: null }, level)), []);
  assert.equal(core.matchesGrade({ grades: "" }, ""), true, "no filter: every school");
});

test("grade filter: every listed grade text can be read", () => {
  for (const s of SCHOOLS) {
    if (s.grades) assert.ok(core.gradeRanges(s.grades).length, `${s.id}: "${s.grades}"`);
  }
});

test("directory?grade=middle lists PreK–12 schools", () => {
  const html = renderDirectory(read("templates/directory.html"), { schools: SCHOOLS, ratings: [] }, new URLSearchParams("grade=middle"));
  for (const id of ["al-furqan-academy", "al-iman-school", "bayaan-academy"]) assert.match(html, new RegExp(`class="result" data-school-id="${id}"`));
  assert.doesNotMatch(html, /class="result" data-school-id="harmony-academy"/); // Preschool–3
});

// ---------- Static copy of the listings (used only while the database is down) ----------
test("static copy: no hidden listing, no email unless asked, sorted by id", () => {
  const rows = [
    { id: "b", name: "B", status: "pending", email: "office@example.org", photos: [], phone: null },
    { id: "hidden", name: "H", status: "rejected" },
    { id: "a", name: "A", status: null, image_url: "x" },
  ];
  assert.deepEqual(JSON.parse(staticSchools(rows)), [{ id: "a", name: "A" }, { id: "b", name: "B" }]);
  assert.equal(JSON.parse(staticSchools(rows, { email: true }))[1].email, "office@example.org");
});

test("static copy: the committed file is complete and holds no email address", () => {
  assert.ok(COPY.length >= 58);
  assert.equal(new Set(COPY.map((s) => s.id)).size, COPY.length);
  for (const s of COPY) assert.ok(s.id && s.name && s.city && s.state, s.id);
  assert.doesNotMatch(read("data/schools.json"), /[\w.]+@[\w.]+/);
});

function call(handler, url) {
  return new Promise((resolve) => {
    const headers = {};
    const res = { statusCode: 200, setHeader: (k, v) => { headers[k] = v; }, end: (body) => resolve({ status: res.statusCode, headers, body }) };
    handler({ url, headers: { host: "example.test" } }, res);
  });
}
test("database down: listed pages still open; an unknown school, state or city is 503, never a false 404", async (t) => {
  t.mock.method(console, "error", () => {});
  t.mock.method(globalThis, "fetch", async (url) => {
    if (String(url).includes("supabase.co")) throw new Error("down");
    return new Response(read("data/schools.json"));
  });
  assert.equal((await call(schoolPage, "/api/school-page?slug=al-nur-school-houston")).status, 200);
  assert.equal((await call(seoPage, "/api/seo-page?kind=state&state=MA")).status, 200);
  for (const [handler, url] of [
    [schoolPage, "/api/school-page?slug=added-after-the-last-build"],
    [seoPage, "/api/seo-page?kind=state&state=OH"],
    [seoPage, "/api/seo-page?kind=city&state=TX&city=el-paso"],
  ]) {
    const r = await call(handler, url);
    assert.equal(r.status, 503, url);
    assert.equal(r.headers["Cache-Control"], "no-store");
    assert.match(r.body, /temporarily unavailable/);
  }
});

// ---------- Keyboard ----------
test("rating stars and choice pills can be reached with the keyboard", () => {
  for (const f of ["write-review.html", "contact.html"]) {
    assert.doesNotMatch(read(f), /(star-input|role-pill|radio-pill) input \{ display: none/, f);
    assert.match(read(f), /input:focus-visible/, f);
  }
  const review = read("write-review.html");
  for (const name of ["rating", "sub-academics", "sub-islamic", "sub-community", "sub-comm", "sub-value"]) {
    const values = [...review.matchAll(new RegExp(`name="${name}" id="\\w+" value="(\\d)"[^>]* aria-label="\\d stars?, `, "g"))].map((m) => m[1]);
    assert.deepEqual(values, ["1", "2", "3", "4", "5"], `${name}: low to high, so the right arrow adds a star`);
  }
});
test("the compare search box on a profile has a name and a visible focus", () => {
  const tag = read("templates/school.html").match(/<input id="compareSearch"[\s\S]*?\/>/)[0];
  assert.match(tag, /aria-label="Search schools to compare"/);
  assert.doesNotMatch(tag, /outline:\s*none/);
});

// ---------- Search and sharing ----------
const PRIVATE = ["account.html", "admin.html", "confirmation.html", "signin.html", "signup.html", "write-review.html"];
const PAGES = [...readdirSync(ROOT).filter((f) => f.endsWith(".html")), "templates/home.html", "templates/directory.html", "templates/school.html"];
test("every page that can be shared has a full preview, with an image social sites can show", () => {
  for (const f of PAGES.filter((p) => !["404.html", "admin.html"].includes(p))) {
    const html = read(f);
    for (const tag of ["type", "title", "description", "image"]) assert.match(html, new RegExp(`<meta property="og:${tag}" content="[^"]+"`), `${f}: og:${tag}`);
    if (f !== "confirmation.html") assert.match(html, /<meta property="og:url" content="https:/, `${f}: og:url`);
    assert.doesNotMatch(html, /og-image\.svg/, f);
  }
  const png = readFileSync(path.join(ROOT, "assets/og-image.png"));
  assert.deepEqual([png.readUInt32BE(16), png.readUInt32BE(20)], [1200, 630]);
});
test("sign-in and account pages stay out of search; public pages are in the sitemap", () => {
  for (const f of PRIVATE) assert.match(read(f), /<meta name="robots" content="noindex, nofollow"/, f);
  const sitemap = renderSitemap(SCHOOLS);
  for (const f of PAGES.filter((p) => !p.includes("/") && !PRIVATE.includes(p) && p !== "404.html")) {
    assert.ok(sitemap.includes(`<loc>${SITE}/${f.replace(".html", "")}</loc>`), `${f} is missing from the sitemap`);
  }
});
test("the privacy policy names only services the site uses", () => {
  assert.doesNotMatch(read("privacy.html"), /prayer|aladhan/i);
});

// ---------- Headings ----------
function assertHeadings(html, label) {
  const levels = [...html.replace(/<(script|style|noscript)[\s\S]*?<\/\1>/g, "").matchAll(/<h([1-6])\b/g)].map((m) => Number(m[1]));
  assert.equal(levels[0], 1, `${label}: starts with h1`);
  levels.forEach((n, i) => { if (i) assert.ok(n <= levels[i - 1] + 1, `${label}: h${levels[i - 1]} is followed by h${n} (${levels.join(" ")})`); });
}
test("no page skips a heading level", () => {
  for (const f of PAGES.filter((p) => !p.includes("/"))) assertHeadings(read(f), f);
  const data = { schools: SCHOOLS, ratings: [] };
  assertHeadings(renderHome(read("templates/home.html"), data), "home");
  assertHeadings(renderDirectory(read("templates/directory.html"), data, new URLSearchParams()), "directory");
  const groups = groupSchools(SCHOOLS);
  for (const state of groups.byState.keys()) assertHeadings(renderStatePage(state, groups).html, state);
  for (const key of groups.byCity.keys()) assertHeadings(renderCityPage(key, groups).html, key);
  for (const s of SCHOOLS) {
    assertHeadings(renderSchoolPage(s).html, `${s.id} (plain)`);
    const review = { id: "r", rating: 5, title: "t", content: "c", rating_academics: 5, created_at: "2026-12-01" };
    assertHeadings(renderProfileBody(renderProfilePage(s, read("templates/school.html")), s, { reviews: [review], all: SCHOOLS }), s.id);
  }
});

// ---------- Finalize round 1 (2026-12-28) ----------
test("zip search: matches the zip in the address, never a house number", () => {
  const list = [
    { id: "a", name: "A", address: "10917 N. 56th Street, Temple Terrace, FL 33617" },
    { id: "b", name: "B", address: "33617 Main St, Houston, TX 77083-1200 (Southwest campus)" },
    { id: "c", name: "C", address: null },
  ];
  const ids = (q) => core.filter(list, { q }).map((s) => s.id).join();
  assert.equal(ids("33617"), "a");
  assert.equal(ids(" 77083 "), "b");
  assert.equal(ids("10917"), "");
});

test("no page says the site is in preview or that something is coming soon", () => {
  const pages = readdirSync(ROOT).filter((f) => f.endsWith(".html")).concat(["templates/home.html", "templates/school.html", "templates/directory.html"]);
  for (const f of pages) assert.doesNotMatch(read(f), /in preview|during preview|coming soon/i, f);
});
