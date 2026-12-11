/* Renders and controls all centralised GreenMind project views:
 * Hero next-activity countdown, Project Dashboard, International Activities Timeline,
 * Educational Output Development Methodology, Interactive Master Gantt Chart,
 * Key Project Milestones, Educational Outputs (PR1–PR6), and Monthly Roadmap.
 */
(function () {
  "use strict";

  var DATA = window.GREENMIND_DATA;
  if (!DATA) return;

  var $ = function (id) { return document.getElementById(id); };
  var esc = function (s) {
    return String(s == null ? "" : s)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  };

  /* ---------- Exact date helpers (UTC, no timezone drift) ---------- */
  var PROJECT_START = Date.UTC(2025, 8, 1);  // 2025-09-01
  var PROJECT_END = Date.UTC(2027, 8, 1);    // exclusive end = 2027-09-01 (covers 31 Aug 2027)
  var TOTAL_SPAN = PROJECT_END - PROJECT_START;

  function parseUTC(iso) {
    var p = iso.split("-");
    return Date.UTC(+p[0], +p[1] - 1, +p[2]);
  }
  function pctStart(iso) {
    return Math.max(0, Math.min(100, ((parseUTC(iso) - PROJECT_START) / TOTAL_SPAN) * 100));
  }
  function pctEnd(iso) {
    // inclusive end date -> add 1 full day
    var t = parseUTC(iso) + 86400000;
    return Math.max(0, Math.min(100, ((t - PROJECT_START) / TOTAL_SPAN) * 100));
  }
  function fmtDate(iso) {
    var d = new Date(parseUTC(iso));
    var ms = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
    return d.getUTCDate() + " " + ms[d.getUTCMonth()] + " " + d.getUTCFullYear();
  }

  /* ---------- Reusable inline SVG postcards & output icons ---------- */
  var POSTCARDS = {
    "madeira-knowhow":
      '<svg viewBox="0 0 320 170" aria-hidden="true">' +
      '<rect width="320" height="170" fill="var(--butter)"/>' +
      '<circle cx="62" cy="44" r="21" fill="var(--sun)"/>' +
      '<path d="M35 128Q126 14 208 82T330 96V128Z" fill="var(--mint-deep)"/>' +
      '<path d="M108 128Q162 58 214 96T304 112V128Z" fill="var(--h3)"/>' +
      '<g fill="var(--card)"><rect x="148" y="96" width="10" height="9"/><rect x="170" y="104" width="10" height="9"/><rect x="194" y="100" width="10" height="9"/><rect x="222" y="108" width="10" height="9"/></g>' +
      '<g fill="var(--peach)"><path d="M146 96l7-6 7 6zM168 104l7-6 7 6zM192 100l7-6 7 6zM220 108l7-6 7 6z"/></g>' +
      '<rect y="126" width="320" height="44" fill="var(--water)"/>' +
      '<path d="M0 140q20-8 40 0t40 0 40 0 40 0 40 0 40 0 40 0 40 0M0 156q20-8 40 0t40 0 40 0 40 0 40 0 40 0 40 0 40 0" fill="none" stroke="var(--card)" stroke-width="2.5" opacity=".7"/>' +
      '<path d="M68 146h30l-6 8H74zM82 144v-22l14 20z" fill="var(--card)"/>' +
      '</svg>',
    "eskisehir-training":
      '<svg viewBox="0 0 320 170" aria-hidden="true">' +
      '<rect width="320" height="170" fill="var(--peach)"/>' +
      '<circle cx="250" cy="42" r="20" fill="var(--butter)"/>' +
      '<rect y="104" width="320" height="66" fill="var(--mint-deep)"/>' +
      '<path d="M0 130Q80 120 160 130T320 130V158Q240 148 160 158T0 158Z" fill="var(--water)"/>' +
      '<path d="M84 132Q160 62 236 132" fill="none" stroke="var(--stone)" stroke-width="9" stroke-linecap="round"/>' +
      '<path d="M110 112v16M135 98v24M160 94v26M185 98v24M210 112v16" stroke="var(--stone)" stroke-width="3"/>' +
      '<path d="M40 140q18 9 36 0l-4 8H44z" fill="var(--card)"/>' +
      '<g><rect x="34" y="78" width="6" height="30" fill="var(--trunk)"/><circle cx="37" cy="66" r="20" fill="var(--rose)"/>' +
      '<rect x="278" y="84" width="6" height="26" fill="var(--trunk)"/><circle cx="281" cy="72" r="18" fill="var(--butter)"/>' +
      '<rect x="66" y="92" width="5" height="18" fill="var(--trunk)"/><circle cx="68" cy="86" r="12" fill="var(--butter)"/><circle cx="302" cy="96" r="12" fill="var(--rose)"/></g>' +
      '</svg>',
    "madeira-workshop":
      '<svg viewBox="0 0 320 170" aria-hidden="true">' +
      '<rect width="320" height="170" fill="var(--lilac)"/>' +
      '<circle cx="258" cy="42" r="21" fill="var(--sun)"/>' +
      '<path d="M-10 128Q74 28 156 88T330 78V128Z" fill="var(--h2)"/>' +
      '<path d="M60 128Q150 56 230 98T330 112V128Z" fill="var(--h3)"/>' +
      '<g fill="var(--card)"><rect x="116" y="94" width="12" height="10"/><rect x="140" y="102" width="12" height="10"/><rect x="166" y="96" width="12" height="10"/><rect x="192" y="104" width="12" height="10"/></g>' +
      '<g fill="var(--rose)"><path d="M114 94l8-6 8 6zM138 102l8-6 8 6zM164 96l8-6 8 6zM190 104l8-6 8 6z"/></g>' +
      '<rect y="126" width="320" height="44" fill="var(--water)"/>' +
      '<path d="M0 142q20-7 40 0t40 0 40 0 40 0 40 0 40 0 40 0 40 0" fill="none" stroke="var(--card)" stroke-width="2.5" opacity=".75"/>' +
      '<g fill="var(--card)"><circle cx="48" cy="34" r="3"/><circle cx="96" cy="24" r="2.2"/><circle cx="174" cy="36" r="2.4"/></g>' +
      '</svg>',
    "bonn-final":
      '<svg viewBox="0 0 320 170" aria-hidden="true">' +
      '<rect width="320" height="170" fill="var(--sky)"/>' +
      '<rect y="120" width="320" height="50" fill="var(--mint-deep)"/>' +
      '<path d="M130 170L152 110h16l22 60z" fill="var(--card)" opacity=".8"/>' +
      '<g fill="var(--trunk)"><rect x="52" y="76" width="7" height="60"/><rect x="262" y="76" width="7" height="60"/><rect x="108" y="84" width="5" height="40"/><rect x="208" y="84" width="5" height="40"/></g>' +
      '<g fill="var(--rose)"><circle cx="56" cy="58" r="34"/><circle cx="24" cy="80" r="22"/><circle cx="266" cy="58" r="34"/><circle cx="298" cy="80" r="22"/><circle cx="110" cy="74" r="20"/><circle cx="210" cy="74" r="20"/></g>' +
      '<g fill="var(--card)" opacity=".85"><circle cx="46" cy="50" r="6"/><circle cx="276" cy="46" r="6"/><circle cx="112" cy="68" r="4"/><circle cx="206" cy="70" r="4"/></g>' +
      '<g fill="var(--rose)"><circle cx="140" cy="100" r="2.5"/><circle cx="176" cy="88" r="2.5"/><circle cx="160" cy="130" r="2.5"/><circle cx="186" cy="118" r="2"/><circle cx="134" cy="142" r="2"/></g>' +
      '</svg>'
  };

  var OUTPUT_ICONS = {
    strip: '<svg viewBox="0 0 54 54" aria-hidden="true"><rect x="5" y="14" width="44" height="26" rx="4"/><path d="M17 14v26M29 14v26M41 14v26M5 20h44M5 34h44"/></svg>',
    calendar: '<svg viewBox="0 0 54 54" aria-hidden="true"><rect x="8" y="11" width="38" height="34" rx="5"/><path d="M8 21h38M18 7v8M36 7v8M17 30h4M25 30h4M33 30h4M17 37h4M25 37h4"/></svg>',
    pyramid: '<svg viewBox="0 0 54 54" aria-hidden="true"><path d="M27 7l21 38H6zM19 22h16M14 31h26M10 38h34"/></svg>',
    booklet: '<svg viewBox="0 0 54 54" aria-hidden="true"><path d="M27 14c-5-4-12-5-19-4v30c7-1 14 0 19 4 5-4 12-5 19-4V10c-7-1-14 0-19 4zM27 14v30"/></svg>',
    tabu: '<svg viewBox="0 0 54 54" aria-hidden="true"><rect x="9" y="12" width="24" height="32" rx="4" transform="rotate(-8 21 28)"/><rect x="23" y="10" width="24" height="32" rx="4" transform="rotate(8 35 26)"/><path d="M31 21h9M32 27h8"/></svg>',
    declaration: '<svg viewBox="0 0 54 54" aria-hidden="true"><path d="M14 8h22l8 8v30H14zM36 8v8h8M20 24h18M20 31h18M20 38h10"/><circle cx="38" cy="40" r="4"/></svg>'
  };

  /* ---------- 1. Hero Next-Activity Card (verified upcoming only) ---------- */
  function initHeroCountdown() {
    var titleEl = $("nx-title"), metaEl = $("nx-meta"), cdEl = $("cd");
    if (!titleEl || !metaEl || !cdEl) return;

    var intl = DATA.activities.filter(function (a) { return a.type === "international"; });
    // Strictly select next activity whose verified status is "upcoming" (never auto-complete)
    var next = null;
    for (var i = 0; i < intl.length; i++) {
      if (intl[i].status === "upcoming") { next = intl[i]; break; }
    }

    function tick() {
      if (!next) {
        titleEl.textContent = "All four international activities confirmed completed";
        metaEl.textContent = "Educational outputs & dissemination phase";
        cdEl.innerHTML = "";
        return;
      }
      titleEl.textContent = next.code + " · " + next.title;
      metaEl.textContent = "Next upcoming · " + next.flag + " " + next.city + ", " + next.country + " · " + next.dateLabel;
      var now = Date.now();
      var startMs = parseUTC(next.start) + 9 * 3600000;
      var endMs = parseUTC(next.end) + 23 * 3600000;
      if (now >= startMs && now <= endMs) {
        cdEl.innerHTML = "<span>Scheduled now</span>";
      } else if (now > endMs) {
        cdEl.innerHTML = "<span>Awaiting confirmation</span>";
      } else {
        var s = Math.max(0, Math.floor((startMs - now) / 1000));
        var d = Math.floor(s / 86400), h = Math.floor((s % 86400) / 3600), m = Math.floor((s % 3600) / 60);
        cdEl.innerHTML = "<span>" + d + " d</span><span>" + h + " h</span><span>" + m + " min</span>";
      }
    }
    tick();
    setInterval(tick, 30000);
  }

  /* ---------- 2. Project Dashboard ---------- */
  function renderDashboard() {
    var root = $("dashboard-root");
    if (!root) return;

    var intl = DATA.activities.filter(function (a) { return a.type === "international"; });
    var completedIntl = intl.filter(function (a) { return a.status === "completed"; }).length;
    var remainingIntl = intl.length - completedIntl;
    var mobilityPct = Math.round((completedIntl / intl.length) * 100); // 50%

    var finalisedOutputs = DATA.outputs.filter(function (o) { return o.status === "completed"; }).length;
    var underDevOutputs = DATA.outputs.filter(function (o) { return o.status === "under-development"; }).length;

    // Dynamic elapsed project time based on actual current date
    var now = Date.now();
    var elapsedMs = Math.max(0, Math.min(TOTAL_SPAN, now - PROJECT_START));
    var elapsedPct = Math.round((elapsedMs / TOTAL_SPAN) * 100);
    var elapsedMonths = Math.min(24, Math.max(0, Math.round((elapsedMs / TOTAL_SPAN) * 24 * 10) / 10));
    var todayLabel = fmtDate(new Date(now).toISOString().slice(0, 10));

    var kpis = [
      { v: "24", u: "months", l: "Project duration", sub: "1 Sep 2025 – 31 Aug 2027", bg: "--mint" },
      { v: "3", u: "", l: "Partner organisations", sub: "Germany · Portugal · Türkiye", bg: "--sky" },
      { v: "3", u: "", l: "Participating countries", sub: "DE · PT · TR", bg: "--lilac" },
      { v: "4", u: "", l: "International activities", sub: "A2 · A3 · A4 · A5", bg: "--butter" },
      { v: String(completedIntl), u: "/ 4", l: "Confirmed completed", sub: "A2 Madeira · A3 Eskişehir", bg: "--mint" },
      { v: String(remainingIntl), u: "/ 4", l: "Remaining activities", sub: "A4 Madeira · A5 Bonn", bg: "--peach" },
      { v: "6", u: "", l: "Educational outputs", sub: "PR1–PR6 open tools", bg: "--rose" },
      { v: "31 Aug", u: "2027", l: "Project end date", sub: "Formal project closure", bg: "--sky" }
    ];

    root.innerHTML =
      '<div class="dash-kpis">' +
      kpis.map(function (k) {
        return '<div class="dash-kpi" style="background:var(' + k.bg + ')">' +
          '<div class="dash-val"><b>' + esc(k.v) + '</b>' + (k.u ? ' <span>' + esc(k.u) + '</span>' : '') + '</div>' +
          '<div class="dash-lbl">' + esc(k.l) + '</div>' +
          '<div class="dash-sub">' + esc(k.sub) + '</div>' +
          '</div>';
      }).join("") +
      '</div>' +
      '<div class="dash-bars">' +
        '<div class="dash-bar-card">' +
          '<div class="dash-bar-head"><b>Elapsed Project Time</b><span class="dash-pill tone-teal">' + elapsedPct + '% elapsed</span></div>' +
          '<div class="dash-track" role="progressbar" aria-valuenow="' + elapsedPct + '" aria-valuemin="0" aria-valuemax="100" aria-label="Elapsed project time">' +
            '<div class="dash-fill tone-teal" style="width:' + elapsedPct + '%"></div>' +
          '</div>' +
          '<p class="dash-note">Calculated dynamically as of <b>' + esc(todayLabel) + '</b> (~' + elapsedMonths + ' of 24 months: Sep 2025 – Aug 2027). Time elapsed does not imply automatic completion.</p>' +
        '</div>' +
        '<div class="dash-bar-card">' +
          '<div class="dash-bar-head"><b>Verified International Activity Completion</b><span class="dash-pill tone-green">' + mobilityPct + '% (' + completedIntl + ' of ' + intl.length + ')</span></div>' +
          '<div class="dash-track" role="progressbar" aria-valuenow="' + mobilityPct + '" aria-valuemin="0" aria-valuemax="100" aria-label="Verified international activity completion">' +
            '<div class="dash-fill tone-green" style="width:' + mobilityPct + '%"></div>' +
          '</div>' +
          '<p class="dash-note">Based strictly on confirmed completed mobilities: <b>A2</b> (Madeira) &amp; <b>A3</b> (Eskişehir). <b>A4</b> &amp; <b>A5</b> remain marked upcoming until formally verified.</p>' +
        '</div>' +
        '<div class="dash-bar-card">' +
          '<div class="dash-bar-head"><b>Educational Output Development Progress</b><span class="dash-pill tone-purple">' + finalisedOutputs + ' / 6 finalised</span></div>' +
          '<div class="dash-track" role="progressbar" aria-valuenow="' + Math.round((finalisedOutputs / 6) * 100) + '" aria-valuemin="0" aria-valuemax="100" aria-label="Educational outputs finalised">' +
            '<div class="dash-fill tone-purple" style="width:' + Math.max(8, Math.round((finalisedOutputs / 6) * 100)) + '%;opacity:' + (finalisedOutputs ? 1 : 0.35) + '"></div>' +
          '</div>' +
          '<p class="dash-note"><b>' + underDevOutputs + ' tools (PR1–PR5)</b> under active development &amp; A4 prototype prep (ready 15 Dec 2026); <b>PR6</b> framework ready 18 Dec 2026. Finalisation deadlines: Jan–Apr 2027.</p>' +
        '</div>' +
        '<div class="dash-bar-card">' +
          '<div class="dash-bar-head"><b>Dissemination &amp; Sustainability</b><span class="dash-pill tone-amber">Active · Ongoing</span></div>' +
          '<div class="dash-track"><div class="dash-fill tone-amber" style="width:100%;opacity:.28"></div></div>' +
          '<p class="dash-note">Project website live with Erasmus+ EU visibility. Formal open publication of PR1–PR6, EPALE articles, World Environment Day (Jun 2027) and EPRP uploads scheduled Feb–Aug 2027.</p>' +
        '</div>' +
      '</div>';
  }

  /* ---------- 3. International Activities Timeline ---------- */
  function renderActivities() {
    var root = $("journey-root");
    if (!root) return;

    var a1 = DATA.activities.filter(function (a) { return a.id === "A1"; })[0];
    var intl = DATA.activities.filter(function (a) { return a.type === "international"; });

    var a1Html = a1 ? (
      '<article class="act-a1">' +
        '<div class="act-a1-head">' +
          '<div>' +
            '<span class="act-code">A1 · Continuous Backbone</span>' +
            '<h3>' + esc(a1.title) + '</h3>' +
            '<p class="act-meta">' + a1.flag + ' ' + esc(a1.city) + ' · <b>' + esc(a1.dateLabel) + '</b> · Responsible: ' + esc(a1.host) + '</p>' +
          '</div>' +
          '<span class="status-badge is-ongoing">Ongoing</span>' +
        '</div>' +
        '<p class="act-desc">' + esc(a1.description) + '</p>' +
        '<ul class="act-a1-list">' +
          a1.objectives.map(function (o) { return '<li>' + esc(o) + '</li>'; }).join("") +
        '</ul>' +
      '</article>'
    ) : "";

    var timelineHtml = '<ol class="act-timeline">' +
      intl.map(function (act, idx) {
        var isDone = act.status === "completed";
        var sideClass = idx % 2 === 0 ? "is-left" : "is-right";
        var stateClass = isDone ? "is-completed" : "is-upcoming";
        var progHtml = "";
        if (act.programme && act.programme.length) {
          progHtml =
            '<details class="act-prog">' +
              '<summary>View A4 day-by-day planned programme (20–25 Dec 2026)</summary>' +
              '<div class="act-prog-grid">' +
                act.programme.map(function (d) {
                  return '<div class="act-day"><b>' + esc(d.day) + ' · ' + esc(d.title) + '</b><ul>' +
                    d.items.map(function (it) { return '<li>' + esc(it) + '</li>'; }).join("") +
                    '</ul></div>';
                }).join("") +
              '</div>' +
            '</details>';
        }
        return (
          '<li class="act-item ' + sideClass + ' ' + stateClass + '">' +
            '<div class="act-node" aria-hidden="true">' + (isDone ? "✓" : act.code) + '</div>' +
            '<article class="act-card">' +
              '<div class="act-card-art">' + (POSTCARDS[act.illustration] || "") +
                '<span class="act-flag-pill">' + act.flag + ' ' + esc(act.city) + ', ' + esc(act.country) + '</span>' +
                '<span class="status-badge ' + (isDone ? "is-completed" : "is-upcoming") + '">' + esc(act.statusLabel) + '</span>' +
              '</div>' +
              '<div class="act-card-body">' +
                '<div class="act-top-row">' +
                  '<span class="act-code">' + esc(act.code) + '</span>' +
                  '<span class="act-when">' + esc(act.dateLabel) + '</span>' +
                '</div>' +
                '<h3>' + esc(act.title) + '</h3>' +
                '<div class="act-facts">' +
                  '<span><b>Host:</b> ' + esc(act.host) + '</span>' +
                  '<span><b>Participants:</b> ' + esc(act.participants) + '</span>' +
                '</div>' +
                '<p class="act-desc">' + esc(act.description) + '</p>' +
                '<div class="act-cols">' +
                  '<div><h4>Main educational objectives</h4><ul>' +
                    act.objectives.map(function (o) { return '<li>' + esc(o) + '</li>'; }).join("") +
                  '</ul></div>' +
                  '<div><h4>Expected results</h4><ul>' +
                    act.expectedResults.map(function (r) { return '<li>' + esc(r) + '</li>'; }).join("") +
                  '</ul></div>' +
                '</div>' +
                '<div class="act-outputs-row"><span>Related outputs:</span>' +
                  act.relatedOutputs.map(function (code) {
                    return '<a class="pr-chip" href="#results">' + esc(code) + '</a>';
                  }).join("") +
                '</div>' +
                progHtml +
              '</div>' +
            '</article>' +
          '</li>'
        );
      }).join("") +
      '</ol>';

    root.innerHTML = a1Html + timelineHtml;
  }

  /* ---------- 4. Educational Output Development Methodology ---------- */
  function renderMethodology() {
    var root = $("methodology-root");
    if (!root) return;

    var cycleHtml =
      '<div class="meth-rhythm" role="note">' +
        '<div class="meth-pill"><b>1. Before Activities</b><span>Research, draft &amp; prepare updated prototypes ahead of each meeting</span></div>' +
        '<div class="meth-arrow" aria-hidden="true">→</div>' +
        '<div class="meth-pill"><b>2. During Activities (A2–A5)</b><span>Train educators, collaboratively create &amp; test tools internationally</span></div>' +
        '<div class="meth-arrow" aria-hidden="true">→</div>' +
        '<div class="meth-pill"><b>3. After Activities</b><span>Incorporate feedback, pilot locally with adult learners, finalise &amp; publish</span></div>' +
      '</div>';

    var stagesHtml = '<div class="meth-grid">' +
      DATA.methodology.map(function (phase) {
        return '<div class="meth-stage">' +
          '<div class="meth-stage-head" style="background:var(' + phase.tone + ')">' +
            '<span class="meth-rhythm-lbl">' + esc(phase.rhythm) + '</span>' +
            '<h3>' + esc(phase.stage) + '</h3>' +
          '</div>' +
          '<ol class="meth-steps">' +
            phase.steps.map(function (st) {
              return '<li>' +
                '<span class="meth-num">' + st.num + '</span>' +
                '<div>' +
                  '<div class="meth-st-top"><b>' + esc(st.title) + '</b><span class="meth-tag">' + esc(st.tag) + '</span></div>' +
                  '<p>' + esc(st.detail) + '</p>' +
                '</div>' +
              '</li>';
            }).join("") +
          '</ol>' +
        '</div>';
      }).join("") +
      '</div>';

    root.innerHTML = cycleHtml + stagesHtml;
  }

  /* ---------- 5. Interactive Master Gantt Chart (M1–M24, Exact Dates) ---------- */
  function renderGantt() {
    var root = $("gantt-root");
    if (!root) return;

    var state = {
      view: "master",       // master | activities | outputs
      partner: "all",       // all | gy | ar | mg
      category: "all",      // all | management | activities | outputs | dissemination | evaluation
      status: "all",        // all | completed | ongoing | upcoming | baseline
      collapsed: {},
      fullscreen: false
    };

    var MONTHS = [];
    var mNames = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
    for (var i = 0; i < 24; i++) {
      var y = 2025 + Math.floor((8 + i) / 12);
      var m = (8 + i) % 12;
      MONTHS.push({ idx: i, code: "M" + (i + 1), year: y, month: m, short: mNames[m] });
    }
    var YEARS = [
      { year: 2025, count: 4 },
      { year: 2026, count: 12 },
      { year: 2027, count: 8 }
    ];

    root.innerHTML =
      '<div class="gantt-shell" id="gantt-shell">' +
        '<div class="gantt-toolbar">' +
          '<div class="gantt-views" role="tablist" aria-label="Gantt timeline views">' +
            '<button type="button" role="tab" data-view="master" aria-selected="true">Master Project Timeline</button>' +
            '<button type="button" role="tab" data-view="activities" aria-selected="false">International Activities</button>' +
            '<button type="button" role="tab" data-view="outputs" aria-selected="false">Educational Outputs (PR1–PR6)</button>' +
          '</div>' +
          '<div class="gantt-actions">' +
            '<button type="button" class="g-btn" id="g-toggle-all">Collapse all</button>' +
            '<button type="button" class="g-btn" id="g-export-csv">Export CSV</button>' +
            '<button type="button" class="g-btn" id="g-export-json">Export JSON</button>' +
            '<button type="button" class="g-btn" id="g-print">Print</button>' +
            '<button type="button" class="g-btn" id="g-fullscreen">Fullscreen</button>' +
          '</div>' +
        '</div>' +
        '<div class="gantt-filters">' +
          '<label><span>Partner</span><select id="g-f-partner">' +
            '<option value="all">All partners</option>' +
            '<option value="gy">GreenYOUnion e.V. (DE)</option>' +
            '<option value="ar">Associação Ramifica (PT)</option>' +
            '<option value="mg">Modern Gelişim Derneği (TR)</option>' +
          '</select></label>' +
          '<label id="g-f-cat-wrap"><span>Category</span><select id="g-f-cat">' +
            '<option value="all">All 5 categories</option>' +
            '<option value="management">1. Project Management</option>' +
            '<option value="activities">2. International Activities</option>' +
            '<option value="outputs">3. Educational Output Development</option>' +
            '<option value="dissemination">4. Dissemination &amp; Sustainability</option>' +
            '<option value="evaluation">5. Evaluation &amp; Reporting</option>' +
          '</select></label>' +
          '<label><span>Status</span><select id="g-f-status">' +
            '<option value="all">All statuses</option>' +
            '<option value="completed">Confirmed completed</option>' +
            '<option value="ongoing">Ongoing</option>' +
            '<option value="upcoming">Upcoming / Planned</option>' +
            '<option value="baseline">Original baseline / Historical</option>' +
          '</select></label>' +
        '</div>' +
        '<div class="gantt-legend" aria-label="Colour legend">' +
          '<span><i class="sw tone-green"></i>Confirmed completed</span>' +
          '<span><i class="sw tone-blue"></i>Upcoming international</span>' +
          '<span><i class="sw tone-amber"></i>Preparation &amp; testing</span>' +
          '<span><i class="sw tone-purple"></i>Output dev &amp; finalisation</span>' +
          '<span><i class="sw tone-teal"></i>Dissemination &amp; sustainability</span>' +
          '<span><i class="sw tone-grey"></i>Baseline / historical</span>' +
          '<span><i class="sw-diamond"></i>Milestone</span>' +
          '<span><i class="sw-today"></i>Today</span>' +
        '</div>' +
        '<div class="gantt-scroll" id="gantt-scroll" tabindex="0" aria-label="Scrollable 24-month Gantt chart"></div>' +
        '<div class="gantt-tip" id="gantt-tip" role="tooltip" hidden></div>' +
      '</div>';

    var shell = $("gantt-shell");
    var scrollEl = $("gantt-scroll");
    var tipEl = $("gantt-tip");

    function matchesFilters(row) {
      if (state.partner !== "all" && row.partnerIds.indexOf(state.partner) === -1) return false;
      if (state.status !== "all") {
        var rowMatches = row.status === state.status;
        var segMatches = row.segments.some(function (s) { return s.status === state.status; });
        if (!rowMatches && !segMatches) return false;
      }
      return true;
    }

    function draw() {
      var todayIso = new Date().toISOString().slice(0, 10);
      var todayPct = pctStart(todayIso);
      var showToday = todayPct >= 0 && todayPct <= 100;

      // Grid columns background lines
      var gridLines = MONTHS.map(function (m) {
        return '<span class="g-col" style="left:' + (m.idx / 24 * 100).toFixed(4) + '%;width:' + (100 / 24).toFixed(4) + '%"></span>';
      }).join("");

      var todayLine = showToday
        ? '<span class="g-today" style="left:' + todayPct.toFixed(3) + '%" title="Today: ' + esc(fmtDate(todayIso)) + '"></span>'
        : "";

      // Header HTML (Year row + M1..M24 row)
      var headHtml =
        '<div class="g-head">' +
          '<div class="g-sticky g-head-label">Activity / Educational Output</div>' +
          '<div class="g-timeline-head">' +
            '<div class="g-years">' +
              YEARS.map(function (yr) {
                return '<div class="g-year" style="flex:' + yr.count + '">' + yr.year + '</div>';
              }).join("") +
            '</div>' +
            '<div class="g-months">' +
              MONTHS.map(function (m) {
                return '<div class="g-month"><b>' + m.code + '</b><span>' + m.short + '</span></div>';
              }).join("") +
            '</div>' +
            (showToday ? '<span class="g-today-tag" style="left:' + todayPct.toFixed(3) + '%">Today</span>' : '') +
          '</div>' +
        '</div>';

      // Key Milestones summary track at top
      var visMilestones = DATA.milestones.filter(function (ms) {
        if (state.view === "activities" && ms.category !== "activities") return false;
        if (state.view === "outputs" && ms.category !== "outputs" && ms.id !== "MS13") return false;
        if (state.partner !== "all" && ms.partners.indexOf(state.partner) === -1) return false;
        if (state.status !== "all" && ms.status !== state.status) return false;
        return true;
      });

      var msTrackHtml =
        '<div class="g-row g-ms-row">' +
          '<div class="g-sticky g-task-cell"><b>Key Project Milestones</b><small>' + visMilestones.length + ' milestones (hover markers)</small></div>' +
          '<div class="g-track">' + gridLines + todayLine +
            visMilestones.map(function (ms) {
              var left = pctStart(ms.date);
              var tip = JSON.stringify({
                title: ms.title,
                dates: ms.dateLabel,
                status: ms.status === "completed" ? "Confirmed completed" : "Scheduled milestone",
                location: ms.location || "",
                responsible: ms.partners.map(function (id) { return DATA.partners[id].short; }).join(", ")
              });
              return '<button type="button" class="g-diamond ' + (ms.status === "completed" ? "is-done" : "is-up") + '" style="left:' + left.toFixed(3) + '%" data-tip="' + esc(tip) + '" aria-label="' + esc(ms.dateLabel + ": " + ms.title) + '"></button>';
            }).join("") +
          '</div>' +
        '</div>';

      // Categories & Rows
      var cats = DATA.ganttCategories.filter(function (c) {
        if (c.views.indexOf(state.view) === -1) return false;
        if (state.view === "master" && state.category !== "all" && c.id !== state.category) return false;
        return true;
      });

      var bodyHtml = cats.map(function (cat) {
        var rows = cat.rows.filter(matchesFilters);
        if (!rows.length) return "";
        var isCollapsed = !!state.collapsed[cat.id];
        var catHead =
          '<div class="g-cat-row">' +
            '<div class="g-sticky g-cat-cell">' +
              '<button type="button" class="g-cat-btn" data-cat="' + cat.id + '" aria-expanded="' + (!isCollapsed) + '">' +
                '<span class="g-chev">' + (isCollapsed ? "▸" : "▾") + '</span> ' + esc(cat.title) + ' <em class="g-count">(' + rows.length + ')</em>' +
              '</button>' +
            '</div>' +
            '<div class="g-track g-cat-track">' + gridLines + todayLine + '</div>' +
          '</div>';

        if (isCollapsed) return catHead;

        var rowsHtml = rows.map(function (row) {
          var segs = row.segments.filter(function (seg) {
            return state.status === "all" || seg.status === state.status;
          });
          var barsHtml = segs.map(function (seg) {
            var left = pctStart(seg.start);
            var right = pctEnd(seg.end);
            var rawW = Math.max(0.35, right - left);
            // Short 4–6 day activities stay exact in position with crisp readable minimum pill width (~0.85%)
            var isShort = rawW < 1.1;
            var w = isShort ? 0.95 : rawW;
            var tip = JSON.stringify({
              title: seg.label,
              dates: fmtDate(seg.start) + " – " + fmtDate(seg.end),
              status: seg.status === "completed" ? "Confirmed completed" :
                seg.status === "ongoing" ? "Ongoing" :
                seg.status === "baseline" ? "Original baseline / historical" : "Upcoming / scheduled",
              responsible: seg.responsible || row.responsible,
              location: seg.location || "",
              note: seg.note || ""
            });
            return '<button type="button" class="g-bar tone-' + seg.tone + (isShort ? " is-short" : "") + '" ' +
              'style="left:' + left.toFixed(3) + '%;width:' + w.toFixed(3) + '%" ' +
              'data-tip="' + esc(tip) + '" aria-label="' + esc(seg.label + " (" + fmtDate(seg.start) + " – " + fmtDate(seg.end) + ")") + '">' +
              (rawW >= 6 ? '<span>' + esc(seg.label) + '</span>' : '') +
              '</button>';
          }).join("");

          var msHtml = (row.milestones || []).map(function (m) {
            var left = pctStart(m.date);
            var tip = JSON.stringify({
              title: m.title,
              dates: fmtDate(m.date),
              status: "Milestone",
              responsible: row.responsible
            });
            return '<button type="button" class="g-diamond is-inline" style="left:' + left.toFixed(3) + '%" data-tip="' + esc(tip) + '" aria-label="' + esc(m.title) + '"></button>';
          }).join("");

          return (
            '<div class="g-row">' +
              '<div class="g-sticky g-task-cell">' +
                '<b>' + esc(row.label) + '</b>' +
                '<small>' + esc(row.responsible) + '</small>' +
              '</div>' +
              '<div class="g-track">' + gridLines + todayLine + barsHtml + msHtml + '</div>' +
            '</div>'
          );
        }).join("");

        return catHead + rowsHtml;
      }).join("");

      if (!bodyHtml.trim()) {
        bodyHtml = '<div class="g-empty">No timeline items match the selected filters. Try resetting Partner or Status to "All".</div>';
      }

      scrollEl.innerHTML = '<div class="g-canvas">' + headHtml + msTrackHtml + bodyHtml + '</div>';
      $("g-f-cat-wrap").style.display = state.view === "master" ? "" : "none";
    }

    /* Tooltip handling (mouse + keyboard focus) */
    function showTip(target, clientX, clientY) {
      var raw = target.getAttribute("data-tip");
      if (!raw) return;
      var d = JSON.parse(raw);
      tipEl.innerHTML =
        '<strong>' + esc(d.title) + '</strong>' +
        '<div class="g-tip-row"><span>Dates:</span> ' + esc(d.dates) + '</div>' +
        '<div class="g-tip-row"><span>Status:</span> ' + esc(d.status) + '</div>' +
        (d.responsible ? '<div class="g-tip-row"><span>Responsible:</span> ' + esc(d.responsible) + '</div>' : '') +
        (d.location ? '<div class="g-tip-row"><span>Location:</span> ' + esc(d.location) + '</div>' : '') +
        (d.note ? '<p class="g-tip-note">' + esc(d.note) + '</p>' : '');
      tipEl.hidden = false;
      var box = shell.getBoundingClientRect();
      var tw = tipEl.offsetWidth, th = tipEl.offsetHeight;
      var x = (clientX - box.left) + 14;
      var y = (clientY - box.top) - th - 12;
      if (x + tw > box.width - 12) x = Math.max(12, box.width - tw - 12);
      if (y < 8) y = (clientY - box.top) + 18;
      tipEl.style.left = x + "px";
      tipEl.style.top = y + "px";
    }
    function hideTip() { tipEl.hidden = true; }

    scrollEl.addEventListener("pointermove", function (e) {
      var t = e.target.closest("[data-tip]");
      if (t) showTip(t, e.clientX, e.clientY); else hideTip();
    });
    scrollEl.addEventListener("pointerleave", hideTip);
    scrollEl.addEventListener("focusin", function (e) {
      var t = e.target.closest("[data-tip]");
      if (t) {
        var r = t.getBoundingClientRect();
        showTip(t, r.left + r.width / 2, r.top);
      }
    });
    scrollEl.addEventListener("focusout", hideTip);

    scrollEl.addEventListener("click", function (e) {
      var btn = e.target.closest(".g-cat-btn");
      if (!btn) return;
      var id = btn.dataset.cat;
      state.collapsed[id] = !state.collapsed[id];
      draw();
    });

    /* View switcher */
    [].forEach.call(shell.querySelectorAll(".gantt-views button"), function (b) {
      b.addEventListener("click", function () {
        state.view = b.dataset.view;
        [].forEach.call(shell.querySelectorAll(".gantt-views button"), function (o) {
          o.setAttribute("aria-selected", o === b ? "true" : "false");
        });
        draw();
      });
    });

    /* Filters */
    $("g-f-partner").addEventListener("change", function (e) { state.partner = e.target.value; draw(); });
    $("g-f-cat").addEventListener("change", function (e) { state.category = e.target.value; draw(); });
    $("g-f-status").addEventListener("change", function (e) { state.status = e.target.value; draw(); });

    /* Collapse / Expand all */
    $("g-toggle-all").addEventListener("click", function () {
      var anyOpen = DATA.ganttCategories.some(function (c) { return !state.collapsed[c.id]; });
      DATA.ganttCategories.forEach(function (c) { state.collapsed[c.id] = anyOpen; });
      this.textContent = anyOpen ? "Expand all" : "Collapse all";
      draw();
    });

    /* Export CSV */
    $("g-export-csv").addEventListener("click", function () {
      var rows = [["Category", "Task / Output", "Phase", "Start Date", "End Date", "Status", "Responsible", "Location"]];
      DATA.ganttCategories.forEach(function (cat) {
        cat.rows.forEach(function (r) {
          r.segments.forEach(function (s) {
            rows.push([cat.title, r.label, s.label, s.start, s.end, s.status, s.responsible || r.responsible, s.location || ""]);
          });
        });
      });
      var csv = rows.map(function (r) {
        return r.map(function (cell) { return '"' + String(cell).replace(/"/g, '""') + '"'; }).join(",");
      }).join("\n");
      downloadFile("greenmind-master-gantt-2025-2027.csv", "text/csv;charset=utf-8", csv);
    });

    /* Export JSON */
    $("g-export-json").addEventListener("click", function () {
      var payload = {
        meta: DATA.meta,
        activities: DATA.activities,
        outputs: DATA.outputs,
        milestones: DATA.milestones,
        ganttCategories: DATA.ganttCategories
      };
      downloadFile("greenmind-timeline-data.json", "application/json;charset=utf-8", JSON.stringify(payload, null, 2));
    });

    /* Print */
    $("g-print").addEventListener("click", function () { window.print(); });

    /* Fullscreen (native + CSS overlay fallback) */
    var fsBtn = $("g-fullscreen");
    function setFsUI(on) {
      state.fullscreen = on;
      shell.classList.toggle("is-fullscreen", on);
      fsBtn.textContent = on ? "Exit fullscreen" : "Fullscreen";
    }
    fsBtn.addEventListener("click", function () {
      if (!state.fullscreen) {
        if (shell.requestFullscreen) {
          shell.requestFullscreen().then(function () { setFsUI(true); }, function () { setFsUI(true); });
        } else {
          setFsUI(true);
        }
      } else {
        if (document.fullscreenElement && document.exitFullscreen) {
          document.exitFullscreen().catch(function () {});
        }
        setFsUI(false);
      }
    });
    document.addEventListener("fullscreenchange", function () {
      if (!document.fullscreenElement && state.fullscreen) setFsUI(false);
    });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && state.fullscreen && !document.fullscreenElement) setFsUI(false);
    });

    function downloadFile(filename, mime, content) {
      var blob = new Blob([content], { type: mime });
      var url = URL.createObjectURL(blob);
      var a = document.createElement("a");
      a.href = url; a.download = filename;
      document.body.appendChild(a); a.click();
      setTimeout(function () { URL.revokeObjectURL(url); a.remove(); }, 200);
    }

    draw();
  }

  /* ---------- 6. Educational Outputs (PR1–PR6) ---------- */
  function renderOutputs() {
    var root = $("results-root");
    if (!root) return;

    root.innerHTML = DATA.outputs.map(function (o) {
      var actionHtml = o.resourceUrl
        ? '<a class="btn out-dl" href="' + esc(o.resourceUrl) + '" target="_blank" rel="noopener">Download resource</a>'
        : '<span class="out-status ' + (o.status === "coming-soon" ? "is-soon" : "is-dev") + '">' + esc(o.statusLabel) + '</span>' +
          (o.prototypeTab ? '<a class="out-proto" href="#toolkit" data-open-tab="' + esc(o.prototypeTab) + '">Try early prototype →</a>' : '');

      return (
        '<article class="out out-rich" style="background:var(' + o.color + ')">' +
          '<div class="out-head">' +
            OUTPUT_ICONS[o.icon] +
            '<span class="out-code">' + esc(o.code) + '</span>' +
          '</div>' +
          '<h3>' + esc(o.title) + '</h3>' +
          '<p class="out-resp"><b>Responsible:</b> ' + esc(o.responsible) + '</p>' +
          '<p class="out-desc">' + esc(o.description) + '</p>' +
          '<div class="out-details">' +
            '<div><span>Purpose</span><p>' + esc(o.purpose) + '</p></div>' +
            '<div><span>Development timeline</span><p>' + esc(o.timelineSummary) + '</p></div>' +
            '<div><span>Testing phase</span><p>' + esc(o.testingPhase) + '</p></div>' +
            '<div><span>Finalisation deadline</span><p><b>' + esc(o.finalisationDeadline) + '</b></p></div>' +
          '</div>' +
          '<div class="out-acts">' +
            o.relatedActivities.map(function (a) { return '<a class="pr-chip" href="#journey">' + esc(a) + '</a>'; }).join("") +
          '</div>' +
          '<div class="out-foot">' + actionHtml + '</div>' +
        '</article>'
      );
    }).join("");

    // Clicking "Try early prototype" activates the matching toolkit tab smoothly
    root.addEventListener("click", function (e) {
      var link = e.target.closest("[data-open-tab]");
      if (!link) return;
      var tab = $(link.dataset.openTab);
      if (tab) tab.click();
    });
  }

  /* ---------- 7. Key Project Milestones & Monthly Roadmap ---------- */
  function renderMilestonesAndRoadmap() {
    var msRoot = $("milestones-root");
    if (msRoot) {
      var filter = "all";
      function drawMs() {
        var items = DATA.milestones.filter(function (m) {
          return filter === "all" || m.status === filter;
        });
        msRoot.innerHTML =
          '<div class="ms-filter-bar" role="group" aria-label="Filter milestones">' +
            '<button type="button" data-msf="all" class="' + (filter === "all" ? "on" : "") + '">All 18 milestones</button>' +
            '<button type="button" data-msf="completed" class="' + (filter === "completed" ? "on" : "") + '">Confirmed completed (3)</button>' +
            '<button type="button" data-msf="upcoming" class="' + (filter === "upcoming" ? "on" : "") + '">Scheduled upcoming (15)</button>' +
          '</div>' +
          '<ol class="ms-grid">' +
            items.map(function (m) {
              return '<li class="ms-card ' + (m.status === "completed" ? "is-done" : "is-up") + '">' +
                '<div class="ms-top"><time>' + esc(m.dateLabel) + '</time>' +
                '<span class="status-badge ' + (m.status === "completed" ? "is-completed" : "is-upcoming") + '">' + (m.status === "completed" ? "Completed" : "Scheduled") + '</span></div>' +
                '<b>' + esc(m.title) + '</b>' +
                (m.location ? '<span class="ms-loc">' + esc(m.location) + '</span>' : '') +
              '</li>';
            }).join("") +
          '</ol>';
      }
      msRoot.addEventListener("click", function (e) {
        var b = e.target.closest("[data-msf]");
        if (!b) return;
        filter = b.dataset.msf;
        drawMs();
      });
      drawMs();
    }

    var rmRoot = $("roadmap-root");
    if (rmRoot) {
      rmRoot.innerHTML = '<div class="rm-grid">' +
        DATA.roadmap.map(function (r) {
          return '<article class="rm-card">' +
            '<div class="rm-head" style="background:var(' + r.accent + ')">' +
              '<span class="rm-code">' + esc(r.mCode) + '</span>' +
              '<h3>' + esc(r.month) + '</h3>' +
              '<span class="rm-focus">' + esc(r.highlight) + '</span>' +
            '</div>' +
            '<ul>' + r.items.map(function (it) { return '<li>' + esc(it) + '</li>'; }).join("") + '</ul>' +
          '</article>';
        }).join("") +
        '</div>';
    }
  }

  /* ---------- Initialise all centralised project views ---------- */
  initHeroCountdown();
  renderDashboard();
  renderActivities();
  renderMethodology();
  renderGantt();
  renderOutputs();
  renderMilestonesAndRoadmap();
})();
