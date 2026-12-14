(function () {
  var root = document.getElementById("pyr-app");
  if (!root) return;

  var PRESSURES = [
    { key: "pest", name: "Pesticides and fertilisers", thinker: "Rachel Carson",
      question: "If a spray kills pests, who else pays the price?" },
    { key: "hab", name: "Habitat loss", thinker: "Aldo Leopold",
      question: "Is land a commodity we own, or a community we belong to?" },
    { key: "clim", name: "Climate warming", thinker: "Hans Jonas",
      question: "What do we owe the species and people of the future?" },
    { key: "harv", name: "Overfishing and hunting", thinker: "Garrett Hardin",
      question: "How can we share what belongs to everyone without using it up?" },
    { key: "poll", name: "Plastic and chemical pollution", thinker: "Arne Næss",
      question: "Is cleaning up pollution enough, or must the way we live change?" },
    { key: "inv", name: "Invasive species", thinker: "Val Plumwood",
      question: "What does it mean to respect the place where we live?" }
  ];

  var ACTIONS = [
    { key: "prot", name: "Protected areas", hint: "Habitat loss −50%, overfishing & hunting −50%", mods: { hab: 0.5, harv: 0.5 } },
    { key: "org", name: "Organic and nature-friendly farming", hint: "Pesticides & fertilisers −70%", mods: { pest: 0.7 } },
    { key: "rest", name: "Restoration and tree planting", hint: "Habitat loss −40%, warming −15%, +12 producer health", mods: { hab: 0.4, clim: 0.15 }, prodBonus: 12 },
    { key: "clean", name: "Less plastic, cleaner water", hint: "Plastic & chemical pollution −60%", mods: { poll: 0.6 } },
    { key: "rules", name: "Fair fishing and hunting rules", hint: "Overfishing & hunting −60%", mods: { harv: 0.6 } }
  ];

  var ECOSYSTEMS = [
    {
      id: "forest", name: "Forest · Germany", desc: "A Central European beech and oak forest",
      icon: '<path d="M12 3L5 14h5l-3 6h10l-3-6h5L12 3z"/>',
      species: [
        { lvl: 0, name: "Beech and oak trees", sens: [0.1, 0.9, 0.5, 0.2, 0.2, 0.2], eats: "sunlight, water, soil nutrients", eatenBy: "deer, beetles, caterpillars", fact: "Old trees can live for centuries and give shelter to hundreds of other species." },
        { lvl: 0, name: "Wildflowers", sens: [0.6, 0.7, 0.4, 0, 0.3, 0.5], eats: "sunlight, water, soil nutrients", eatenBy: "bees, butterflies, deer", fact: "Most wildflowers need insects to carry their pollen." },
        { lvl: 0, name: "Grasses and mosses", sens: [0.3, 0.5, 0.4, 0, 0.3, 0.3], eats: "sunlight, water, soil nutrients", eatenBy: "mice, deer, caterpillars", fact: "Mosses hold water in the forest floor like a sponge." },
        { lvl: 1, name: "Bees and butterflies", sens: [1, 0.6, 0.5, 0, 0.4, 0.3], eats: "nectar and pollen", eatenBy: "songbirds", fact: "Pollinators are among the first victims of pesticides." },
        { lvl: 1, name: "Roe deer", sens: [0.1, 0.6, 0.3, 0.5, 0.1, 0.1], eats: "leaves, buds, grasses", eatenBy: "wolf", fact: "Without predators, deer can eat young trees faster than the forest regrows." },
        { lvl: 1, name: "Beetles and caterpillars", sens: [0.9, 0.5, 0.4, 0, 0.3, 0.3], eats: "leaves and wood", eatenBy: "songbirds, hedgehog", fact: "The main food of many forest birds, especially when raising chicks." },
        { lvl: 1, name: "Wood mice", sens: [0.5, 0.4, 0.2, 0, 0.3, 0.1], eats: "seeds, nuts, insects", eatenBy: "fox, eagle owl", fact: "Mice bury seeds and help new trees grow." },
        { lvl: 2, name: "Songbirds", sens: [0.8, 0.6, 0.5, 0.1, 0.3, 0.3], eats: "insects, caterpillars, seeds", eatenBy: "eagle owl, fox", fact: "Fewer insects means fewer chicks survive." },
        { lvl: 2, name: "Hedgehog", sens: [0.7, 0.6, 0.3, 0, 0.3, 0.1], eats: "beetles, worms, snails", eatenBy: "eagle owl, fox", fact: "Hedgehogs need hedges and wild corners to move and hide." },
        { lvl: 2, name: "Red fox", sens: [0.3, 0.4, 0.2, 0.4, 0.2, 0.1], eats: "mice, rabbits, birds, fruit", eatenBy: "wolf, eagle owl (young)", fact: "A flexible eater that adapts even to cities." },
        { lvl: 3, name: "Grey wolf", sens: [0.2, 0.8, 0.2, 0.9, 0.1, 0], eats: "deer, wild boar", eatenBy: "no natural predator", fact: "Wolves have returned to Germany since 2000 and keep deer moving." },
        { lvl: 3, name: "Eagle owl", sens: [0.6, 0.7, 0.2, 0.5, 0.3, 0], eats: "mice, birds, hedgehogs, young foxes", eatenBy: "no natural predator", fact: "Poisons in its prey build up in its body: a sign of the whole chain’s health." }
      ],
      decomposers: {
        name: "Fungi, Earthworms, Soil bacteria", sens: [0.6, 0.5, 0.4, 0, 0.5, 0.2],
        eats: "fallen leaves, dead wood and organic matter", eatenBy: "birds, hedgehogs and insects",
        fact: "Decomposers break down dead matter and return vital nutrients to forest soil."
      }
    },
    {
      id: "ocean", name: "Ocean · Madeira", desc: "The Atlantic waters around Madeira",
      icon: '<path d="M2 12c2-2 4-2 6 0s4 2 6 0 4-2 6 0M2 17c2-2 4-2 6 0s4 2 6 0 4-2 6 0M2 7c2-2 4-2 6 0s4 2 6 0 4-2 6 0"/>',
      species: [
        { lvl: 0, name: "Phytoplankton", sens: [0.3, 0.1, 0.8, 0, 0.6, 0.2], eats: "sunlight, nutrients in seawater", eatenBy: "zooplankton", fact: "Tiny algae that produce a large share of the oxygen we breathe." },
        { lvl: 0, name: "Seaweed and seagrass", sens: [0.4, 0.7, 0.7, 0, 0.5, 0.5], eats: "sunlight, nutrients", eatenBy: "limpets, sea urchins, turtles", fact: "Underwater meadows are nurseries for young fish." },
        { lvl: 1, name: "Zooplankton and krill", sens: [0.4, 0.1, 0.7, 0.1, 0.7, 0.2], eats: "phytoplankton", eatenBy: "sardines, mackerel", fact: "Many swallow microplastics, which then move up the food chain." },
        { lvl: 1, name: "Limpets and sea urchins", sens: [0.3, 0.5, 0.4, 0.6, 0.5, 0.3], eats: "seaweed", eatenBy: "octopus, fish", fact: "Limpets are a traditional dish in Madeira, so overharvesting is a real risk." },
        { lvl: 2, name: "Sardines and mackerel", sens: [0.2, 0.3, 0.6, 0.9, 0.6, 0.2], eats: "zooplankton", eatenBy: "tuna, sharks, dolphins, seabirds", fact: "Small fish link the plankton with the big hunters." },
        { lvl: 2, name: "Octopus", sens: [0.2, 0.5, 0.4, 0.6, 0.5, 0.2], eats: "crabs, limpets, small fish", eatenBy: "sharks, dolphins, monk seal", fact: "Clever and fast-growing, but sensitive to fishing pressure." },
        { lvl: 2, name: "Loggerhead turtle", sens: [0.1, 0.6, 0.6, 0.5, 1, 0.2], eats: "jellyfish, crabs, seagrass", eatenBy: "sharks (young turtles)", fact: "Young loggerheads feed in Madeiran waters; plastic bags look like jellyfish to them." },
        { lvl: 3, name: "Blue shark", sens: [0.1, 0.3, 0.4, 1, 0.6, 0], eats: "fish, squid", eatenBy: "no natural predator", fact: "Often caught as by-catch in long-line fishing." },
        { lvl: 3, name: "Monk seal", sens: [0.1, 0.8, 0.3, 0.7, 0.7, 0], eats: "fish, octopus", eatenBy: "no natural predator", fact: "The Desertas Islands near Madeira protect one of the last colonies of this rare seal." },
        { lvl: 3, name: "Dolphins", sens: [0.1, 0.3, 0.3, 0.6, 0.7, 0], eats: "fish, squid", eatenBy: "no natural predator", fact: "Several dolphin species can be seen off Madeira all year round." }
      ],
      decomposers: {
        name: "Marine bacteria, Crabs, Sea cucumbers", sens: [0.3, 0.3, 0.5, 0.2, 0.6, 0.2],
        eats: "sinking organic matter on the seabed", eatenBy: "octopus, fish and coastal birds",
        fact: "Seabed recyclers keep Atlantic waters clean and return nutrients to marine plants."
      }
    },
    {
      id: "steppe", name: "Steppe and wetland · Türkiye", desc: "An Anatolian steppe and wetland, as around Eskişehir",
      icon: '<path d="M3 17c4-6 8-6 12-1 2-3 4-3 6 1M3 20h18M12 4v6M9 7c1.5 0 3 1 3 3M15 7c-1.5 0-3 1-3 3"/>',
      species: [
        { lvl: 0, name: "Reeds and water plants", sens: [0.5, 0.9, 0.7, 0, 0.6, 0.5], eats: "sunlight, water, nutrients", eatenBy: "ducks, insects, ground squirrels", fact: "Reed beds clean water and shelter nesting birds." },
        { lvl: 0, name: "Steppe grasses and flowers", sens: [0.6, 0.8, 0.6, 0, 0.2, 0.4], eats: "sunlight, water, soil nutrients", eatenBy: "grasshoppers, ground squirrels", fact: "Anatolia is rich in plant species found nowhere else." },
        { lvl: 1, name: "Grasshoppers", sens: [0.9, 0.5, 0.3, 0, 0.2, 0.2], eats: "grasses and leaves", eatenBy: "frogs, storks, birds", fact: "A key food for storks and young birds of prey." },
        { lvl: 1, name: "Anatolian ground squirrel", sens: [0.6, 0.9, 0.4, 0.2, 0.2, 0.1], eats: "grasses, seeds, roots", eatenBy: "eagles, snakes, foxes, wolves", fact: "Lives in colonies; ploughing grassland destroys its burrows." },
        { lvl: 1, name: "Ducks and coots", sens: [0.4, 0.8, 0.6, 0.6, 0.6, 0.3], eats: "water plants, seeds, small animals", eatenBy: "eagles, foxes", fact: "Wetlands are vital stopovers on bird migration routes." },
        { lvl: 2, name: "Frogs and toads", sens: [0.9, 0.8, 0.6, 0.1, 0.8, 0.5], eats: "insects, worms", eatenBy: "storks, snakes, herons", fact: "Their thin skin absorbs chemicals: an early warning of pollution." },
        { lvl: 2, name: "Grass snake", sens: [0.5, 0.6, 0.4, 0.2, 0.4, 0.2], eats: "frogs, fish, small mammals", eatenBy: "eagles, storks", fact: "Harmless to people, but often killed out of fear." },
        { lvl: 2, name: "White stork", sens: [0.6, 0.7, 0.4, 0.2, 0.4, 0.1], eats: "frogs, grasshoppers, mice", eatenBy: "few natural predators", fact: "Storks nest on roofs and poles across Anatolia every spring." },
        { lvl: 3, name: "Eastern imperial eagle", sens: [0.7, 0.7, 0.3, 0.6, 0.4, 0], eats: "ground squirrels, hares, birds", eatenBy: "no natural predator", fact: "A globally threatened eagle that breeds on the Anatolian steppe." },
        { lvl: 3, name: "Grey wolf", sens: [0.2, 0.8, 0.2, 0.9, 0.1, 0], eats: "hares, wild boar, deer", eatenBy: "no natural predator", fact: "Wolves still roam large parts of Anatolia." }
      ],
      decomposers: {
        name: "Fungi, Dung beetles, Soil bacteria", sens: [0.6, 0.5, 0.5, 0, 0.4, 0.2],
        eats: "plant litter, animal dung and wetland sediment", eatenBy: "birds, frogs and small mammals",
        fact: "Dung beetles and soil fungi recycle nutrients across dry steppes and fertile wetlands."
      }
    }
  ];

  var SCENARIOS = [
    { id: "untouched", name: "Untouched nature", p: [0, 0, 0, 0, 0, 0], a: [] },
    { id: "typical", name: "Typical today", p: [40, 50, 40, 30, 35, 25], a: [] },
    { id: "silent", name: "Silent spring", p: [90, 0, 0, 0, 40, 0], a: [] },
    { id: "commons", name: "Tragedy of the commons", p: [0, 20, 0, 90, 0, 0], a: [] },
    { id: "warming", name: "Warming world", p: [0, 0, 85, 0, 0, 30], a: [] },
    { id: "concrete", name: "Concrete and roads", p: [0, 85, 0, 0, 30, 0], a: [] },
    { id: "all", name: "Everything at once", p: [65, 65, 65, 65, 65, 65], a: [] },
    { id: "restoration", name: "Restoration", p: [40, 50, 40, 30, 35, 25], a: ["prot", "org", "rest", "clean", "rules"] }
  ];

  var LEVELS = [
    { lvl: 3, cls: "ep-l3", name: "Top predators", energy: "10 energy units" },
    { lvl: 2, cls: "ep-l2", name: "Predators", energy: "100 energy units" },
    { lvl: 1, cls: "ep-l1", name: "Plant-eaters", energy: "1,000 energy units" },
    { lvl: 0, cls: "ep-l0", name: "Producers", energy: "10,000 energy units" }
  ];

  var state = {
    ecoIdx: 0,
    scenario: "typical",
    pressures: [40, 50, 40, 30, 35, 25],
    actions: { prot: false, org: false, rest: false, clean: false, rules: false },
    selectedKey: null
  };

  var clamp = function (v, lo, hi) { return Math.max(lo, Math.min(hi, v)); };
  var esc = function (s) {
    return String(s == null ? "" : s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
  };
  var q = function (sel) { return root.querySelector(sel); };

  function statusInfo(h) {
    if (h >= 75) return { word: "Thriving", color: "#2F9163" };
    if (h >= 50) return { word: "Stressed", color: "#D9A21E" };
    if (h >= 25) return { word: "Endangered", color: "#D9692B" };
    return { word: "Collapsing", color: "#C0392B" };
  }

  function computeModel() {
    var eco = ECOSYSTEMS[state.ecoIdx];
    var eff = state.pressures.map(function (val, idx) {
      var key = PRESSURES[idx].key;
      var mult = 1;
      ACTIONS.forEach(function (act) {
        if (state.actions[act.key] && act.mods[key]) mult *= (1 - act.mods[key]);
      });
      return val * mult;
    });

    function directHealth(sens) {
      var sum = 0;
      for (var j = 0; j < 6; j++) sum += eff[j] * sens[j] * 0.38;
      return clamp(100 - sum, 0, 100);
    }

    var restBonus = state.actions.rest ? 12 : 0;

    function runBottomUp(producerPenalty) {
      var scores = new Array(eco.species.length);
      var levelAvg = [0, 0, 0, 0];
      for (var L = 0; L <= 3; L++) {
        var sum = 0, cnt = 0;
        for (var i = 0; i < eco.species.length; i++) {
          var sp = eco.species[i];
          if (sp.lvl !== L) continue;
          var dh = directHealth(sp.sens);
          var h;
          if (L === 0) {
            dh = clamp(dh - producerPenalty, 0, 100);
            h = clamp(dh + restBonus, 0, 100);
          } else {
            h = clamp(dh * (0.5 + 0.5 * (levelAvg[L - 1] / 100)), 0, 100);
          }
          scores[i] = h;
          sum += h;
          cnt++;
        }
        levelAvg[L] = cnt ? sum / cnt : 0;
      }
      return { scores: scores, levelAvg: levelAvg };
    }

    var pass = runBottomUp(0);
    var apexLoss = Math.max(0, 60 - pass.levelAvg[3]) / 60;
    if (apexLoss > 0) pass = runBottomUp(22 * apexLoss);

    var decDirect = directHealth(eco.decomposers.sens);
    var decHealth = clamp(decDirect * (0.55 + 0.45 * (pass.levelAvg[0] / 100)), 0, 100);

    var total = decHealth;
    for (var k = 0; k < pass.scores.length; k++) total += pass.scores[k];
    var index = Math.round(total / (pass.scores.length + 1));

    return { eff: eff, scores: pass.scores, levelAvg: pass.levelAvg, apexLoss: apexLoss, decHealth: decHealth, index: index };
  }

  root.innerHTML =
    '<div class="ep-grid">' +
      '<div class="ep-col">' +
        '<div class="ep-tabs" role="tablist" aria-label="Choose an ecosystem"></div>' +
        '<div class="ep-bio">' +
          '<div class="ep-bio-top">' +
            '<div class="ep-bio-num" id="ep-bio-num">0</div>' +
            '<div class="ep-bio-meta"><span class="ep-bio-lbl">Biodiversity index</span><span class="ep-bio-st" id="ep-bio-st">—</span></div>' +
          '</div>' +
          '<div class="ep-bio-track" role="progressbar" id="ep-bio-prog" aria-valuemin="0" aria-valuemax="100" aria-valuenow="0" aria-label="Biodiversity index"><div class="ep-bio-fill" id="ep-bio-fill"></div></div>' +
        '</div>' +
        '<div class="ep-sun"><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2v3M12 19v3M4.9 4.9l2.1 2.1M17 17l2.1 2.1M2 12h3M19 12h3M4.9 19.1L7 17M17 7l2.1-2.1"/></svg><span>Sunlight feeds the producers; only about 10% of the energy passes up to each next level</span></div>' +
        '<div class="ep-pyr" id="ep-pyr"></div>' +
        '<div class="ep-legend" aria-label="Species health status legend">' +
          '<span><i style="background:#2F9163"></i>Thriving 75+</span>' +
          '<span><i style="background:#D9A21E"></i>Stressed 50–74</span>' +
          '<span><i style="background:#D9692B"></i>Endangered 25–49</span>' +
          '<span><i style="background:#C0392B"></i>Collapsing under 25</span>' +
        '</div>' +
      '</div>' +
      '<div class="ep-col ep-controls">' +
        '<div class="ep-block"><h4 class="ep-h">Scenarios</h4><div class="ep-scenarios" role="group" aria-label="Preset scenarios"></div></div>' +
        '<div class="ep-block"><h4 class="ep-h">Human pressures</h4><div class="ep-sliders"></div></div>' +
        '<div class="ep-block"><h4 class="ep-h">Protective actions</h4><div class="ep-actions"></div></div>' +
      '</div>' +
    '</div>' +
    '<div class="ep-below">' +
      '<div class="ep-box" aria-live="polite" aria-atomic="true"><h4 class="ep-h">What is happening</h4><div class="ep-explain" id="ep-explain"></div></div>' +
      '<div class="ep-box"><h4 class="ep-h">Species detail</h4><div id="ep-detail"></div><div class="ep-lvls" id="ep-lvls"></div></div>' +
    '</div>';

  q(".ep-tabs").innerHTML = ECOSYSTEMS.map(function (eco, i) {
    return '<button type="button" role="tab" data-eco="' + i + '" aria-selected="' + (i === state.ecoIdx) + '">' +
      '<svg viewBox="0 0 24 24" aria-hidden="true">' + eco.icon + '</svg>' + esc(eco.name) + '</button>';
  }).join("");

  q(".ep-scenarios").innerHTML = SCENARIOS.map(function (sc) {
    return '<button type="button" class="ep-sc" data-sc="' + sc.id + '" aria-pressed="' + (sc.id === state.scenario) + '">' + esc(sc.name) + '</button>';
  }).join("");

  q(".ep-sliders").innerHTML = PRESSURES.map(function (pr, idx) {
    return '<div class="ep-sl">' +
      '<div class="ep-sl-head"><label for="ep-sl-' + pr.key + '">' + esc(pr.name) + '</label><span class="ep-sl-val" id="ep-val-' + pr.key + '">' + state.pressures[idx] + '</span></div>' +
      '<input type="range" id="ep-sl-' + pr.key + '" data-pidx="' + idx + '" min="0" max="100" step="5" value="' + state.pressures[idx] + '">' +
    '</div>';
  }).join("");

  q(".ep-actions").innerHTML = ACTIONS.map(function (act) {
    return '<label class="ep-act" id="ep-albl-' + act.key + '">' +
      '<input type="checkbox" id="ep-act-' + act.key + '" data-act="' + act.key + '">' +
      '<span><b>' + esc(act.name) + '</b><small>' + esc(act.hint) + '</small></span>' +
    '</label>';
  }).join("");

  var builtEcoIdx = -1;

  function buildPyramidDom(eco) {
    var html = LEVELS.map(function (L) {
      var chips = "";
      eco.species.forEach(function (sp, idx) {
        if (sp.lvl !== L.lvl) return;
        chips += '<button type="button" class="ep-chip" data-sp="sp-' + idx + '" aria-pressed="false">' +
          '<div class="ep-chip-top"><span class="ep-chip-name">' + esc(sp.name) + '</span><span class="ep-chip-score"></span></div>' +
          '<span class="ep-chip-sub"></span>' +
          '<span class="ep-chip-bar"><i></i></span>' +
        '</button>';
      });
      return '<div class="ep-tier ' + L.cls + '"><div class="ep-tier-head"><b>' + L.name + '</b><span>' + L.energy + '</span></div><div class="ep-chips">' + chips + '</div></div>';
    }).join("");

    html += '<div class="ep-tier ep-ld"><div class="ep-tier-head"><b>Decomposers</b><span>recycle nutrients</span></div><div class="ep-chips">' +
      '<button type="button" class="ep-chip" data-sp="dec" aria-pressed="false" style="max-width:340px">' +
        '<div class="ep-chip-top"><span class="ep-chip-name">' + esc(eco.decomposers.name) + '</span><span class="ep-chip-score"></span></div>' +
        '<span class="ep-chip-sub"></span>' +
        '<span class="ep-chip-bar"><i></i></span>' +
      '</button>' +
    '</div></div>';

    q("#ep-pyr").innerHTML = html;
    builtEcoIdx = state.ecoIdx;
  }

  function updateChip(key, h) {
    var chip = q('#ep-pyr button[data-sp="' + key + '"]');
    if (!chip) return;
    var st = statusInfo(h);
    chip.style.opacity = (0.35 + 0.65 * (h / 100)).toFixed(3);
    chip.setAttribute("aria-pressed", state.selectedKey === key ? "true" : "false");
    var sc = chip.querySelector(".ep-chip-score");
    var sub = chip.querySelector(".ep-chip-sub");
    var bar = chip.querySelector(".ep-chip-bar i");
    if (sc) { sc.textContent = h; sc.style.color = st.color; }
    if (sub) { sub.textContent = st.word; sub.style.color = st.color; }
    if (bar) { bar.style.width = h + "%"; bar.style.background = st.color; }
  }

  function render() {
    var eco = ECOSYSTEMS[state.ecoIdx];
    var m = computeModel();
    var idxSt = statusInfo(m.index);

    var num = q("#ep-bio-num"), stEl = q("#ep-bio-st"), fill = q("#ep-bio-fill"), prog = q("#ep-bio-prog");
    num.textContent = m.index;
    num.style.color = idxSt.color;
    stEl.textContent = idxSt.word + " · " + eco.desc;
    stEl.style.color = idxSt.color;
    fill.style.width = m.index + "%";
    fill.style.background = idxSt.color;
    prog.setAttribute("aria-valuenow", m.index);

    if (builtEcoIdx !== state.ecoIdx) buildPyramidDom(eco);
    eco.species.forEach(function (sp, idx) { updateChip("sp-" + idx, Math.round(m.scores[idx])); });
    updateChip("dec", Math.round(m.decHealth));

    // Explanation
    var ex = q("#ep-explain");
    var rawMax = Math.max.apply(null, state.pressures);
    if (rawMax === 0) {
      ex.innerHTML = '<p>With no human pressures active, the <b>' + esc(eco.name) + '</b> ecosystem is in balance. Sunlight feeds the producers, energy flows steadily up all trophic levels, and decomposers return nutrients cleanly to the system.</p>';
    } else {
      var ranked = PRESSURES.map(function (pr, i) { return { pr: pr, val: m.eff[i], raw: state.pressures[i] }; })
        .filter(function (x) { return x.raw > 0; })
        .sort(function (a, b) { return b.val - a.val || b.raw - a.raw; });
      var topStr = ranked.length >= 2 && ranked[1].val > 0
        ? "<b>" + esc(ranked[0].pr.name) + "</b> and <b>" + esc(ranked[1].pr.name) + "</b>"
        : "<b>" + esc(ranked[0].pr.name) + "</b>";
      var lowStr = eco.species.map(function (sp, i) { return { name: sp.name, score: Math.round(m.scores[i]) }; })
        .sort(function (a, b) { return a.score - b.score; }).slice(0, 3)
        .map(function (s) { return "<b>" + esc(s.name) + "</b> (" + s.score + ")"; }).join(", ");

      var lines = ["<p>The strongest pressure right now is " + topStr + ". The three species with the lowest health are " + lowStr + ".</p>"];
      if (m.levelAvg[0] < 60) lines.push("<p>The producers are weakened, so less energy enters the pyramid and every level above has less to eat.</p>");
      if (m.levelAvg[1] < m.levelAvg[0] - 15) lines.push("<p>Plant-eaters are falling faster than the plants: the pressure hits them directly, and predators will feel it next.</p>");
      if (m.levelAvg[3] < m.levelAvg[1] - 10) lines.push("<p>Top predators suffer most: they need large areas and much food, breed slowly, and collect the toxins of everything they eat.</p>");
      if (m.apexLoss > 0.2) lines.push("<p>With few top predators left, plant-eaters are no longer kept in check. They overgraze, and the producers decline further: a <b>trophic cascade</b>.</p>");
      if (m.decHealth < 60) lines.push("<p>Decomposers in the soil or seabed are struggling, so nutrients return more slowly and the whole system loses strength.</p>");
      var activeActs = ACTIONS.filter(function (a) { return state.actions[a.key]; }).map(function (a) { return a.name; });
      if (activeActs.length) lines.push("<p>Protective actions are helping: <b>" + esc(activeActs.join(", ")) + "</b>.</p>");
      var strongest = ranked[0].pr;
      lines.push('<div class="ep-think"><b>Think with ' + esc(strongest.thinker) + ':</b> ' + esc(strongest.question) + '</div>');
      ex.innerHTML = lines.join("");
    }

    // Species detail
    var det = q("#ep-detail");
    var levelNames = ["Producers", "Plant-eaters", "Predators", "Top predators"];
    if (!state.selectedKey) {
      det.innerHTML = '<p class="ep-empty">Click any species chip in the pyramid to inspect its trophic level, diet, predators, high-sensitivity pressures and ecological role.</p>';
    } else {
      var sp, h, lvlName;
      if (state.selectedKey === "dec") {
        sp = eco.decomposers; h = Math.round(m.decHealth); lvlName = "Decomposers";
      } else {
        var idx = +state.selectedKey.replace("sp-", "");
        sp = eco.species[idx]; h = Math.round(m.scores[idx]); lvlName = levelNames[sp.lvl];
      }
      var st = statusInfo(h);
      var sensNames = PRESSURES.filter(function (pr, i) { return sp.sens[i] >= 0.6; }).map(function (pr) { return pr.name; });
      det.innerHTML =
        '<div class="ep-det-card">' +
          '<div class="ep-det-head"><div><span class="ep-det-lvl">' + esc(lvlName) + '</span><h5>' + esc(sp.name) + '</h5></div><span class="ep-chip-score" style="font-size:18px;color:' + st.color + '">' + h + ' · ' + st.word + '</span></div>' +
          '<div class="ep-det-meta"><div><span>What it eats</span>' + esc(sp.eats) + '</div><div><span>What eats it</span>' + esc(sp.eatenBy) + '</div></div>' +
          '<div class="ep-det-sens"><span>Most sensitive to (≥ 0.6)</span>' + (sensNames.length ? esc(sensNames.join(", ")) : "No single pressure above 0.6 — responds broadly to combined stresses.") + '</div>' +
          '<div class="ep-det-fact">' + esc(sp.fact) + '</div>' +
        '</div>';
    }

    var rows = [
      { label: "Top predators", val: Math.round(m.levelAvg[3]) },
      { label: "Predators", val: Math.round(m.levelAvg[2]) },
      { label: "Plant-eaters", val: Math.round(m.levelAvg[1]) },
      { label: "Producers", val: Math.round(m.levelAvg[0]) },
      { label: "Decomposers", val: Math.round(m.decHealth) }
    ];
    q("#ep-lvls").innerHTML = '<h5>Average health by level</h5>' + rows.map(function (r) {
      var st = statusInfo(r.val);
      return '<div class="ep-lrow"><span>' + r.label + '</span><div class="ep-ltrack"><div class="ep-lfill" style="width:' + r.val + '%;background:' + st.color + '"></div></div><span class="ep-lnum" style="color:' + st.color + '">' + r.val + '</span></div>';
    }).join("");

    // Sync inputs
    [].forEach.call(q(".ep-tabs").querySelectorAll("button"), function (b) {
      b.setAttribute("aria-selected", +b.dataset.eco === state.ecoIdx ? "true" : "false");
    });
    [].forEach.call(q(".ep-scenarios").querySelectorAll("button"), function (b) {
      b.setAttribute("aria-pressed", b.dataset.sc === state.scenario ? "true" : "false");
    });
    PRESSURES.forEach(function (pr, i) {
      var sl = q("#ep-sl-" + pr.key), vl = q("#ep-val-" + pr.key);
      if (sl) sl.value = state.pressures[i];
      if (vl) vl.textContent = state.pressures[i];
    });
    ACTIONS.forEach(function (act) {
      var cb = q("#ep-act-" + act.key), lb = q("#ep-albl-" + act.key);
      if (cb) cb.checked = !!state.actions[act.key];
      if (lb) lb.classList.toggle("on", !!state.actions[act.key]);
    });
  }

  q(".ep-tabs").addEventListener("click", function (e) {
    var b = e.target.closest("button[data-eco]");
    if (!b) return;
    state.ecoIdx = +b.dataset.eco;
    state.selectedKey = null;
    render();
  });

  q(".ep-scenarios").addEventListener("click", function (e) {
    var b = e.target.closest("button[data-sc]");
    if (!b) return;
    var sc = SCENARIOS.filter(function (x) { return x.id === b.dataset.sc; })[0];
    if (!sc) return;
    state.scenario = sc.id;
    state.pressures = sc.p.slice();
    ACTIONS.forEach(function (act) { state.actions[act.key] = sc.a.indexOf(act.key) !== -1; });
    render();
  });

  q(".ep-sliders").addEventListener("input", function (e) {
    if (e.target.type !== "range") return;
    state.pressures[+e.target.dataset.pidx] = +e.target.value;
    state.scenario = null;
    render();
  });

  q(".ep-actions").addEventListener("change", function (e) {
    if (e.target.type !== "checkbox") return;
    state.actions[e.target.dataset.act] = e.target.checked;
    state.scenario = null;
    render();
  });

  q("#ep-pyr").addEventListener("click", function (e) {
    var chip = e.target.closest("button[data-sp]");
    if (!chip) return;
    state.selectedKey = state.selectedKey === chip.dataset.sp ? null : chip.dataset.sp;
    render();
  });

  render();
})();
