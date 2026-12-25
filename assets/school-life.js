/* School Life Snapshot: how a school handles prayer, Quran, Arabic, Ramadan,
 * Eid, food and uniform. Shared by the server (school pages) and the browser
 * (compare page), like school-core.js. Sets globalThis.ISR_SCHOOL_LIFE.
 *
 * Rules for the data below:
 *   - Facts only, in our own words, from what the school itself publishes.
 *   - Every answer has a source. No source found: leave the field out, and the
 *     page says "Not yet confirmed". Never guess, and never read a missing
 *     answer as "the school doesn't offer it".
 *   - confirmedBySchool: "YYYY-MM-DD" only after an authorized person at the
 *     school has confirmed the whole Snapshot.
 *   - No scores or rankings.
 * After changing this file run: node scripts/stamp-assets.mjs
 */
(function (root) {
  "use strict";

  var FIELDS = [
    { key: "prayer", label: "Daily prayer", ask: "Ask the school how prayer fits into the day." },
    { key: "quran", label: "Quran and hifz", ask: "Ask what is taught in your child's grade." },
    { key: "arabic", label: "Arabic", ask: "Ask what is taught in your child's grade." },
    { key: "ramadan", label: "Ramadan", ask: "Ask whether school hours change." },
    { key: "eid", label: "Eid", ask: "Ask which days the school closes." },
    { key: "food", label: "Halal food", ask: "Ask about lunch and food from home." },
    { key: "uniform", label: "Uniform", ask: "Ask what students wear." },
  ];

  var AFA = "https://www.alfurqanacademy.org/";
  var BAYAAN_HANDBOOK = "https://irp.cdn-website.com/d60665c3/files/uploaded/Student-Parent+Handbook+2026-2027v2.pdf";
  var BAYAAN_CALENDAR = "https://irp.cdn-website.com/d60665c3/files/uploaded/2026-2027+Calendar.pdf";
  var BHA_HANDBOOK = "https://www.bhaprep.org/wp-content/uploads/2025/09/Parent-Student-Handbook-Updated-9-16.pdf";
  var NUI = "https://www.nuischool.org/";
  var NUI_CALENDAR = { text: "2026–27 school calendar", url: NUI + "calendar.cfm" };
  var GIS_HANDBOOK = { text: "Parent/Student Handbook, revised 2025–26", url: "https://docs.google.com/document/d/1QsN_Lb0-_0YxkUJLjef7-yc33TvU8TX3Zh4BHjMqa7s/edit" };
  var GIS_CALENDAR = { text: "2026–27 school calendar", url: "https://www.granadaschool.org/calendar" };

  var DATA = {
    "al-furqan-academy": {
      checked: "2026-12-24",
      quran: { answer: "Quran classes", detail: "Listed for elementary and high school. A yearly competition covers memorization and tajweed.", source: { text: "School website, Quran Competition page", url: AFA + "quran-competition.html" } },
      arabic: { answer: "Arabic classes", detail: "Listed for elementary and high school.", source: { text: "School website, Elementary page", url: AFA + "elementary.html" } },
      eid: { answer: "Closed for both Eids last year", detail: "March 12 to 20 and May 25 to 28, 2026. We haven't found this year's dates.", source: { text: "2025–26 school calendar", url: AFA + "annual-calendar.html" } },
      uniform: { answer: "Uniform in every grade", detail: "Navy to grade 5, maroon in grades 6 to 8, green in grades 9 to 12. The girls' uniform includes a hijab.", source: { text: "Uniform and Dress Code Policy", url: AFA + "school-uniform.html" } },
    },
    "bayaan-academy": {
      checked: "2026-12-24",
      prayer: { answer: "Students pray at school", detail: "The school has its own prayer hall, with rules for wudu and prayer.", source: { text: "Handbook 2026–27, pages 34 and 35", url: BAYAAN_HANDBOOK } },
      quran: { answer: "Daily Quran review and a hifz program", detail: "Graduation requires memorizing 10 pages for each year at the school.", source: { text: "Handbook 2026–27, pages 6, 20 and 24", url: BAYAAN_HANDBOOK } },
      arabic: { answer: "Arabic for understanding the Quran", detail: "Graduation requires an Arabic proficiency test.", source: { text: "Handbook 2026–27, pages 6 and 24", url: BAYAAN_HANDBOOK } },
      ramadan: { answer: "School day is 1.5 hours shorter, except Fridays", detail: "The Ramadan schedule starts February 8, 2027.", source: { text: "Handbook 2026–27, page 14, and school calendar", url: BAYAAN_HANDBOOK } },
      eid: { answer: "Closed for both Eids", detail: "March 1 to 12 and May 17 to 19, 2027.", source: { text: "2026–27 school calendar", url: BAYAAN_CALENDAR } },
      food: { answer: "Meat brought from home must be zabiha", detail: "Families can order school food up to four days a week.", source: { text: "Handbook 2026–27, page 28", url: BAYAAN_HANDBOOK } },
      uniform: { answer: "Uniform in every grade", detail: "Girls in grades 6 to 12 wear hijab. Younger girls cover their hair to pray.", source: { text: "Handbook 2026–27, pages 30 and 31", url: BAYAAN_HANDBOOK } },
    },
    "brighter-horizons-academy": {
      checked: "2026-12-24",
      prayer: { answer: "Dhuhr prayer at school", detail: "The elementary and middle school day ends with Dhuhr.", source: { text: "Handbook 2025–26, pages 22 and 26", url: BHA_HANDBOOK } },
      quran: { answer: "Quran classes from elementary to high school", detail: "Four Quran credits are needed to graduate.", source: { text: "Handbook 2025–26, pages 23 to 33", url: BHA_HANDBOOK } },
      arabic: { answer: "Arabic classes from elementary to high school", detail: "Four Arabic credits are needed to graduate.", source: { text: "Handbook 2025–26, pages 22 to 30", url: BHA_HANDBOOK } },
      food: { answer: "Halal (zabiha) lunch made on campus", detail: "Sold by lunch ticket.", source: { text: "Handbook 2025–26, page 21", url: BHA_HANDBOOK } },
      uniform: { answer: "School uniform", detail: "The girls' uniform includes a hijab from grade 5.", source: { text: "Handbook 2025–26, pages 57 to 59", url: BHA_HANDBOOK } },
    },
    "noor-ul-iman-school": {
      checked: "2026-12-24",
      quran: { answer: "Memorization, tajweed and meaning", detail: "Each grade has assigned surahs. There is also a hifz program.", source: { text: "School website, Quranic Studies page", url: NUI + "academics/quranic-studies.cfm" } },
      arabic: { answer: "Arabic in every grade", detail: "Reading, writing, speaking and listening.", source: { text: "School website, Arabic Language page", url: NUI + "academics/arabic-language.cfm" } },
      ramadan: { answer: "School day ends about two hours earlier", detail: "February 8 to 26, 2027. Elementary to high school finishes between 1:25 and 1:50 pm, Monday to Thursday.", source: NUI_CALENDAR },
      eid: { answer: "Closed for both Eids", detail: "March 1 to 12 and May 17 to 19, 2027.", source: NUI_CALENDAR },
      uniform: { answer: "School uniform", detail: "Hijabs are listed for grade 4 and up. The page doesn't say whether they are required.", source: { text: "School website, Uniforms page", url: NUI + "student-life/uniforms.cfm" } },
    },
    "granada-islamic-school": {
      checked: "2026-12-24",
      prayer: { answer: "Dhuhr prayer at school", detail: "", source: GIS_HANDBOOK },
      quran: { answer: "Memorization, reading, tajweed and tafseer", detail: "Quran, Arabic and Islamic Studies together take about 30% of class time.", source: { text: "School website, Academics page, and handbook", url: "https://www.granadaschool.org/academics" } },
      arabic: { answer: "Arabic taught by level", detail: "Taught as a foreign language.", source: { text: "School website, Academics page", url: "https://www.granadaschool.org/academics" } },
      ramadan: { answer: "Special Ramadan schedule", detail: "February 8 to 26, 2027.", source: GIS_CALENDAR },
      eid: { answer: "Closed for both Eids", detail: "March 1 to 10 and May 17 to 19, 2027.", source: GIS_CALENDAR },
      uniform: { answer: "Uniform every day", detail: "Girls in grades 6 to 12 cover their hair.", source: { text: "Dress Code", url: "https://docs.google.com/document/d/19c3dV5rc2BQh8-SxuX71E4rZnQt5ZUCYPIXdttD3X0E/edit" } },
    },
  };

  function esc(value) {
    return String(value == null ? "" : value).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }
  function get(id) { return Object.prototype.hasOwnProperty.call(DATA, id) ? DATA[id] : null; }
  function day(iso) {
    var d = new Date(iso + "T00:00:00Z");
    return isNaN(d) ? "" : d.toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric", timeZone: "UTC" });
  }

  // Eight-point star: filled = confirmed by the school, outline = published by it.
  // Dashed circle = not yet confirmed. The words beside it always say the same.
  function mark(kind) {
    if (kind === "unknown") return '<svg class="life-mark" aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-dasharray="3 3"><circle cx="12" cy="12" r="8.5"/></svg>';
    var paint = kind === "confirmed" ? 'fill="currentColor"' : 'fill="none" stroke="currentColor" stroke-width="1.8"';
    return '<svg class="life-mark" aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" ' + paint + '><rect x="5" y="5" width="14" height="14"/><rect x="5" y="5" width="14" height="14" transform="rotate(45 12 12)"/></svg>';
  }

  // The section on a school's page; "" for a school without a Snapshot.
  function sectionHtml(school) {
    var life = school && get(school.id);
    if (!life) return "";
    var known = life.confirmedBySchool ? "confirmed" : "published";
    var rows = FIELDS.map(function (f) {
      var a = life[f.key];
      return a
        ? '<div class="life-row"><dt>' + esc(f.label) + "</dt><dd>" + mark(known) + "<div><p><strong>" + esc(a.answer) + "</strong>"
          + (a.detail ? " " + '<span class="life-detail">' + esc(a.detail) + "</span>" : "") + "</p>"
          + '<p class="life-source"><a href="' + esc(a.source.url) + '" target="_blank" rel="noopener nofollow">' + esc(a.source.text) + "</a></p></div></dd></div>"
        : '<div class="life-row life-row--unknown"><dt>' + esc(f.label) + "</dt><dd>" + mark("unknown") + "<div><p><strong>Not yet confirmed</strong> "
          + '<span class="life-detail">' + esc(f.ask) + "</span></p></div></dd></div>";
    }).join("");
    return '<section id="school-life">'
      + "<h2>School Life Snapshot</h2>"
      + '<p class="life-lede">Everyday life at the school for a Muslim family, from what the school publishes.</p>'
      + '<p class="life-key"><span class="life-known">' + mark(known) + (known === "confirmed" ? "Confirmed by the school" : "Published by the school") + "</span><span>" + mark("unknown") + "Not yet confirmed</span></p>"
      + '<dl class="life-list">' + rows + "</dl>"
      + '<p class="small muted">Checked ' + esc(day(life.checked)) + ". “Not yet confirmed” means we couldn't find it, not that the school doesn't offer it. This is not a rating.</p>"
      + '<div class="life-actions"><a class="btn btn--ghost btn--sm" href="compare?ids=' + encodeURIComponent(school.id) + '">Compare school life</a>'
      + "<span>Work at this school? <a href=\"claim\">Confirm or correct this for free</a></span></div>"
      + "</section>";
  }

  // Rows for the compare page: [label, [text per school]]. None when no compared school has a Snapshot.
  function compareRows(ids) {
    var lives = ids.map(get);
    if (!lives.some(Boolean)) return [];
    return FIELDS.map(function (f) {
      return [f.label, lives.map(function (life) {
        var a = life && life[f.key];
        return a ? a.answer + "." + (a.detail ? " " + a.detail : "") : "Not yet confirmed";
      })];
    });
  }

  var api = { FIELDS: FIELDS, DATA: DATA, get: get, sectionHtml: sectionHtml, compareRows: compareRows };
  root.ISR_SCHOOL_LIFE = api;
  if (typeof module === "object" && module && module.exports) module.exports = api;
})(typeof globalThis !== "undefined" ? globalThis : this);
