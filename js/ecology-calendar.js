/* Interactive Ecology Calendar 2026–2028 (GreenMind Learning Tool 2)
 * 51 environmental days & events, 12 monthly themes, moving dates for 2026–2028,
 * thinkers of each month, monthly challenges, discussion questions, Year-at-a-Glance view,
 * live search, action/challenge tracker (localStorage) and .ics calendar export.
 */
(function () {
  "use strict";

  var $ = function (id) { return document.getElementById(id); };
  var esc = function (s) {
    return String(s == null ? "" : s)
      .replace(/&/g, "&amp;").replace(/</g, "&lt;")
      .replace(/>/g, "&gt;").replace(/"/g, "&quot;");
  };

  var MONTHS = [
    {
      idx: 0, name: "January", short: "Jan", theme: "Clean energy", color: "--mint",
      intro: "A new year, a new start: how do we power our lives, and what do we choose to learn?",
      thinkers: ["11 Jan 1887 · Aldo Leopold born", "22 Jan 1561 · Francis Bacon born", "27 Jan 1912 · Arne Næss born"],
      challenge: "Find three ways to save energy where you live or learn, and try one of them all month.",
      question: "Bacon wanted power over nature. What kind of power do we need now?",
      days: [
        { id: "jan-24", day: 24, title: "International Day of Education", org: "United Nations", desc: "Learning is a lifelong right, and the key to green change at every age.", act: "Share one thing you want to learn about nature this year." },
        { id: "jan-26", day: 26, title: "International Day of Clean Energy", org: "United Nations, since 2024", desc: "A fair move from fossil fuels to clean, affordable energy for all.", act: "Keep an energy diary at home or at work for one week." }
      ]
    },
    {
      idx: 1, name: "February", short: "Feb", theme: "Water and wetlands", color: "--sky",
      intro: "Wetlands clean water, store carbon and shelter wildlife, yet they are disappearing fast.",
      thinkers: ["15 Feb 1748 · Jeremy Bentham born", "16 Feb 1834 · Ernst Haeckel born, who later named “ecology”"],
      challenge: "Measure how much water your household uses in one day, then try to use 10% less.",
      question: "Haeckel saw nature as a web of relationships. Which relationships keep your local water clean?",
      days: [
        { id: "feb-02", day: 2, title: "World Wetlands Day", org: "UN; marks the Ramsar Convention, signed 2 Feb 1971", desc: "Wetlands are among the most valuable and most threatened ecosystems.", act: "Visit a river, lake or marsh near you and note what lives there." },
        { id: "feb-11", day: 11, title: "International Day of Women and Girls in Science", org: "United Nations", desc: "Celebrates women in science, from Rachel Carson to today’s climate researchers.", act: "Read about a woman scientist who studies nature." },
        { id: "feb-20", day: 20, title: "World Day of Social Justice", org: "United Nations", desc: "Environmental harm often hits the poorest people first.", act: "Discuss: who pays the price of pollution in your town?" }
      ]
    },
    {
      idx: 2, name: "March", short: "Mar", theme: "Forests, water and waste", color: "--lilac",
      intro: "The busiest month of the ecology calendar, from wildlife to water to zero waste.",
      thinkers: ["31 Mar 1596 · René Descartes born"],
      challenge: "Do a waste audit: what do you throw away most, and how could you avoid it?",
      question: "Descartes saw nature as a machine. Does a machine produce “waste”, and does a forest?",
      days: [
        { id: "mar-03", day: 3, title: "World Wildlife Day", org: "UN; marks the CITES treaty on wildlife trade, 1973", desc: "Celebrates wild animals and plants, and fights illegal wildlife trade.", act: "Learn about one endangered species in your country." },
        { id: "mar-14", day: 14, title: "International Day of Action for Rivers", org: "International Rivers network", desc: "Protects rivers and the communities that depend on them.", act: "Find out where your tap water comes from." },
        { id: "mar-18", day: 18, title: "Global Recycling Day", org: "Global Recycling Foundation", desc: "Waste is a resource: recycling saves raw materials and energy.", act: "Check your local recycling rules and sort one week of waste." },
        { id: "mar-21", day: 21, title: "International Day of Forests", org: "United Nations", desc: "Forests hold most land species and are vital for climate and water.", act: "Plant a tree, or join a local tree-planting group." },
        { id: "mar-22", day: 22, title: "World Water Day", org: "United Nations", desc: "Safe water for all and wise use of freshwater.", act: "Fix a dripping tap; collect rainwater for plants." },
        { id: "mar-23", day: 23, title: "World Meteorological Day", org: "World Meteorological Organization", desc: "Weather and climate science help us prepare for a changing climate.", act: "Compare this month’s weather with what older people remember." },
        { id: "mar-eh", moving: { 2026: 28, 2027: 27, 2028: 25 }, title: "Earth Hour", org: "WWF, since 2007 · last Saturday of March", desc: "Lights go off for one hour, worldwide, as a sign of care for the planet.", act: "Switch off for an hour and talk about nature by candlelight." },
        { id: "mar-30", day: 30, title: "International Day of Zero Waste", org: "United Nations, since 2023", desc: "Producing and using less, so that less is thrown away.", act: "Try one zero-waste day: no single-use items." }
      ]
    },
    {
      idx: 3, name: "April", short: "Apr", theme: "Mother Earth", color: "--rose",
      intro: "The month of Earth Day, which first brought millions of people to the streets for the planet in 1970.",
      thinkers: ["1 Apr 1940 · Wangari Maathai born", "21 Apr 1838 · John Muir born", "21 Apr 1915 · Garrett Hardin born", "22 Apr 1724 · Immanuel Kant born"],
      challenge: "Write a short letter to the Earth: what do you thank her for, and what do you promise?",
      question: "Kant said only rational beings have moral worth. Would he celebrate Earth Day?",
      days: [
        { id: "apr-07", day: 7, title: "World Health Day", org: "World Health Organization", desc: "A healthy planet and healthy people depend on each other.", act: "Walk or cycle instead of driving for one week." },
        { id: "apr-22", day: 22, title: "International Mother Earth Day (Earth Day)", org: "UN since 2009; Earth Day first held in 1970", desc: "A worldwide day of action for the planet.", act: "Organise or join a local Earth Day action." },
        { id: "apr-26", day: 26, title: "International Chernobyl Disaster Remembrance Day", org: "United Nations", desc: "Remembers the 1986 nuclear accident and its long-term effects on people and land.", act: "Discuss how a technology can affect generations to come." }
      ]
    },
    {
      idx: 4, name: "May", short: "May", theme: "Biodiversity", color: "--peach",
      intro: "Spring is in full bloom: a month to notice the variety of life around us.",
      thinkers: ["5 May 1818 · Karl Marx born", "10 May 1903 · Hans Jonas born", "27 May 1907 · Rachel Carson born"],
      challenge: "Start a nature diary: note one plant, bird or insect you see each day.",
      question: "Carson showed that harming nature harms us. Which species do we depend on without noticing?",
      days: [
        { id: "may-mbd", moving: { 2026: 9, 2027: 8, 2028: 13 }, title: "World Migratory Bird Day (spring)", org: "UN environment treaties CMS and AEWA · second Saturday of May", desc: "Migrating birds connect countries and continents.", act: "Watch the sky: which birds have returned?" },
        { id: "may-20", day: 20, title: "World Bee Day", org: "UN; the birthday of beekeeping pioneer Anton Janša", desc: "Bees and other pollinators feed the world.", act: "Plant flowers for pollinators on a balcony or in a garden." },
        { id: "may-22", day: 22, title: "International Day for Biological Diversity", org: "United Nations", desc: "The variety of life on Earth, and why we lose it.", act: "Count how many different plants grow in one square metre near you." }
      ]
    },
    {
      idx: 5, name: "June", short: "Jun", theme: "Environment and oceans", color: "--butter",
      intro: "The month of World Environment Day, born from the 1972 UN Stockholm Conference.",
      thinkers: ["28 Jun 1712 · Jean-Jacques Rousseau born"],
      challenge: "Plan a plastic-free week, and share what was easy and what was hard.",
      question: "Rousseau trusted nature as a teacher. What has nature taught you?",
      days: [
        { id: "jun-03", day: 3, title: "World Bicycle Day", org: "United Nations", desc: "A simple, clean and healthy way to travel.", act: "Cycle to work, to class or to the shop." },
        { id: "jun-05", day: 5, title: "World Environment Day", org: "UN Environment Programme, since 1973", desc: "The biggest global day for the environment, with a new theme each year.", act: "Find out this year’s theme and act on it locally." },
        { id: "jun-08", day: 8, title: "World Oceans Day", org: "United Nations", desc: "Oceans cover most of the planet and produce much of our oxygen.", act: "Avoid single-use plastic that can end up in the sea." },
        { id: "jun-17", day: 17, title: "Desertification and Drought Day", org: "United Nations", desc: "Healthy land is our defence against drought and hunger.", act: "Learn which areas of your country face drought." },
        { id: "jun-18", day: 18, title: "Sustainable Gastronomy Day", org: "United Nations", desc: "Food that respects local culture, people and the planet.", act: "Cook a meal from local, seasonal ingredients." }
      ]
    },
    {
      idx: 6, name: "July", short: "Jul", theme: "Population and consumption", color: "--mint",
      intro: "Around this time each year, humanity uses up what the Earth can renew in a year: Earth Overshoot Day (date announced yearly by the Global Footprint Network).",
      thinkers: ["6 Jul 1946 · Peter Singer born", "12 Jul 1817 · Henry David Thoreau born"],
      challenge: "Calculate your ecological footprint online and pick one change to make it smaller.",
      question: "Thoreau went to the woods to live simply. What does “enough” mean to you?",
      days: [
        { id: "jul-03", day: 3, title: "International Plastic Bag Free Day", org: "Zero Waste Europe and partners", desc: "Plastic bags are used for minutes and last for centuries.", act: "Carry a cloth bag everywhere this month." },
        { id: "jul-11", day: 11, title: "World Population Day", org: "United Nations", desc: "Population, resources and the right of everyone to a good life.", act: "Discuss: is the problem how many we are, or how we live?" },
        { id: "jul-26", day: 26, title: "International Day for the Conservation of the Mangrove Ecosystem", org: "UNESCO", desc: "Mangroves protect coasts, store carbon and shelter fish.", act: "Find out which coastal ecosystems your country has." },
        { id: "jul-29", day: 29, title: "International Tiger Day", org: "Tiger range countries, since 2010", desc: "A symbol of all wild species that need room to live.", act: "Learn about one large animal threatened in your region." }
      ]
    },
    {
      idx: 7, name: "August", short: "Aug", theme: "People and land", color: "--sky",
      intro: "Summer heat, fires and holidays: a time to think about how people live with the land.",
      thinkers: ["11 Aug 1939 · Val Plumwood born"],
      challenge: "Travel slowly: on your next trip, choose a train, bus or bike for at least one stretch.",
      question: "Plumwood criticised “either–or” thinking. Is it “people or nature”, or both together?",
      days: [
        { id: "aug-09", day: 9, title: "International Day of the World’s Indigenous Peoples", org: "United Nations", desc: "Indigenous peoples protect much of the world’s remaining biodiversity.", act: "Learn about traditional ecological knowledge in your own country." },
        { id: "aug-12", day: 12, title: "International Youth Day", org: "United Nations", desc: "Young people lead many of today’s climate movements.", act: "Talk across generations: what does each age group worry about?" }
      ]
    },
    {
      idx: 8, name: "September", short: "Sep", theme: "Air, ozone and mobility", color: "--lilac",
      intro: "Back to school and work: a month to rethink how we move and the air we breathe.",
      thinkers: ["17 Sep 1179 · Hildegard of Bingen died; her feast day"],
      challenge: "Leave the car at home for one full week, or share rides.",
      question: "The ozone treaty shows that the world can act together. Why is climate harder?",
      days: [
        { id: "sep-07", day: 7, title: "International Day of Clean Air for Blue Skies", org: "United Nations", desc: "Air pollution is one of the biggest environmental health risks.", act: "Map the cleanest walking route to your work or school." },
        { id: "sep-16", day: 16, title: "International Day for the Preservation of the Ozone Layer", org: "UN; marks the Montreal Protocol, 16 Sep 1987", desc: "A success story: countries worked together and the ozone layer is healing.", act: "Discuss what made this agreement work." },
        { id: "sep-emw", day: 16, span: [16, 22], title: "European Mobility Week (16–22 Sep)", org: "European Commission", desc: "Cities across Europe try out cleaner ways of getting around.", act: "Join your city’s Mobility Week events." },
        { id: "sep-wcd", moving: { 2026: 19, 2027: 18, 2028: 16 }, title: "World Cleanup Day", org: "Let’s Do It World · third Saturday of September", desc: "Millions of volunteers clean up litter on the same day.", act: "Organise a clean-up in a park, beach or street." },
        { id: "sep-22", day: 22, title: "World Car Free Day", org: "Grassroots movement, Europe-wide", desc: "A day to leave the car at home.", act: "Go car-free for the day." },
        { id: "sep-27", day: 27, title: "Anniversary of “Silent Spring” (1962)", org: "Rachel Carson’s book was published on this day", desc: "The book that started the modern environmental movement.", act: "Read a page of Silent Spring in your group." },
        { id: "sep-29", day: 29, title: "International Day of Awareness of Food Loss and Waste", org: "United Nations", desc: "Much of the food we produce is lost or wasted.", act: "Plan meals for a week to waste no food." }
      ]
    },
    {
      idx: 9, name: "October", short: "Oct", theme: "Food, animals and habitats", color: "--rose",
      intro: "Harvest time: a month for food, for animals and for the places all of us call home.",
      thinkers: ["3 Oct 1226 · Francis of Assisi died; feast day 4 October"],
      challenge: "Eat local and seasonal for a week, and find out where each ingredient comes from.",
      question: "Francis called animals brother and sister. What would change if we did the same?",
      days: [
        { id: "oct-04", day: 4, title: "World Animal Day", org: "Since 1925; feast day of Francis of Assisi", desc: "Raises the status of animals and their welfare.", act: "Find out how one food you eat is produced." },
        { id: "oct-whd", moving: { 2026: 5, 2027: 4, 2028: 2 }, title: "World Habitat Day", org: "United Nations · first Monday of October", desc: "Every person has the right to a safe, healthy home.", act: "Notice green spaces, or their absence, in your neighbourhood." },
        { id: "oct-mbd", moving: { 2026: 10, 2027: 9, 2028: 14 }, title: "World Migratory Bird Day (autumn)", org: "UN environment treaties CMS and AEWA · second Saturday of October", desc: "Birds leave for the south: autumn migration.", act: "Go birdwatching with your group." },
        { id: "oct-13", day: 13, title: "International Day for Disaster Risk Reduction", org: "United Nations", desc: "Preparing communities for floods, fires and storms.", act: "Find out the emergency plan for your town." },
        { id: "oct-16", day: 16, title: "World Food Day", org: "FAO; founded on 16 Oct 1945", desc: "Healthy food for all from sustainable farming.", act: "Share a meal made from local produce." }
      ]
    },
    {
      idx: 10, name: "November", short: "Nov", theme: "Philosophy, peace and climate", color: "--peach",
      intro: "The month of World Philosophy Day, and usually of the UN climate conference (COP).",
      thinkers: ["24 Nov 1632 · Baruch Spinoza born"],
      challenge: "Hold a philosophy café: one question about nature, one hour, everyone welcome.",
      question: "Spinoza said humans are part of nature. What does philosophy add to climate science?",
      days: [
        { id: "nov-06", day: 6, title: "International Day for Preventing the Exploitation of the Environment in War and Armed Conflict", org: "United Nations", desc: "War damages land, water and wildlife for generations.", act: "Discuss: is nature a silent victim of war?" },
        { id: "nov-10", day: 10, title: "World Science Day for Peace and Development", org: "UNESCO", desc: "Science serving society, peace and sustainability.", act: "Invite a local scientist to talk to your group." },
        { id: "nov-wpd", moving: { 2026: 19, 2027: 18, 2028: 16 }, title: "World Philosophy Day", org: "UNESCO · third Thursday of November", desc: "Celebrates philosophical thinking and dialogue around the world.", act: "Hold an inquiry circle on the rights of nature." },
        { id: "nov-cop", varies: true, title: "UN Climate Change Conference (COP)", org: "United Nations, usually in November", desc: "Countries meet each year to negotiate climate action.", act: "Follow the news from the COP and discuss one decision." },
        { id: "nov-ewwr", varies: true, title: "European Week for Waste Reduction", org: "EWWR, late November", desc: "Actions across Europe to reduce, reuse and recycle.", act: "Organise a swap or repair café." }
      ]
    },
    {
      idx: 11, name: "December", short: "Dec", theme: "Soil, mountains and rights", color: "--butter",
      intro: "A month to look down at the soil beneath us and up at the mountains, and to remember shared rights.",
      thinkers: ["10 Dec 2004 · Wangari Maathai receives the Nobel Peace Prize"],
      challenge: "Choose gifts with care: give time, experiences or second-hand items.",
      question: "Maathai linked trees, rights and peace. What would you plant for peace?",
      days: [
        { id: "dec-05", day: 5, title: "World Soil Day", org: "FAO", desc: "Healthy soil grows our food and stores carbon.", act: "Start a compost bin or box." },
        { id: "dec-10", day: 10, title: "Human Rights Day", org: "United Nations", desc: "A healthy environment is now recognised as a human right by the UN (2022).", act: "Discuss: should nature itself have rights?" },
        { id: "dec-11", day: 11, title: "International Mountain Day", org: "United Nations", desc: "Mountains supply much of the world’s fresh water.", act: "Learn where the water of your nearest river begins." },
        { id: "dec-12", day: 12, title: "Anniversary of the Paris Agreement (2015)", org: "UNFCCC", desc: "The world agreed to limit global warming to well below 2 °C.", act: "Check your country’s climate targets." }
      ]
    }
  ];

  var root = $("cal-app");
  if (!root) return;

  var STORE_KEY = "greenmind_eco_cal_v1";
  var saved = { acts: {}, challenges: {} };
  try {
    var raw = localStorage.getItem(STORE_KEY);
    if (raw) {
      var parsed = JSON.parse(raw);
      if (parsed && parsed.acts) saved.acts = parsed.acts;
      if (parsed && parsed.challenges) saved.challenges = parsed.challenges;
    }
  } catch (e) {}
  function persist() {
    try { localStorage.setItem(STORE_KEY, JSON.stringify(saved)); } catch (e) {}
  }

  var nowDate = new Date();
  var initYear = nowDate.getFullYear();
  if (initYear < 2026 || initYear > 2028) initYear = 2026;

  var state = {
    year: initYear,
    month: nowDate.getMonth(),
    view: "month", // month | year
    query: "",
    focusDay: null
  };

  function dayNumFor(ev, year) {
    if (ev.moving) return ev.moving[year] || null;
    if (ev.day) return ev.day;
    return null;
  }

  function markedDaysSet(mIdx, year) {
    var set = {};
    MONTHS[mIdx].days.forEach(function (ev) {
      if (ev.span) {
        for (var d = ev.span[0]; d <= ev.span[1]; d++) set[d] = true;
      } else {
        var n = dayNumFor(ev, year);
        if (n) set[n] = true;
      }
    });
    return set;
  }

  function buildMiniCalendar(mIdx, year, clickable) {
    var first = new Date(Date.UTC(year, mIdx, 1));
    var startDow = (first.getUTCDay() + 6) % 7; // Monday = 0
    var totalDays = new Date(Date.UTC(year, mIdx + 1, 0)).getUTCDate();
    var marks = markedDaysSet(mIdx, year);
    var col = MONTHS[mIdx].color;
    var cells = ["M", "T", "W", "T", "F", "S", "S"].map(function (w) {
      return '<span class="mc-dow">' + w + '</span>';
    });
    for (var b = 0; b < startDow; b++) cells.push('<span class="mc-pad"></span>');
    for (var d = 1; d <= totalDays; d++) {
      var isMark = !!marks[d];
      var isFocus = clickable && state.focusDay === d;
      if (isMark) {
        cells.push('<button type="button" class="mc-day is-mark' + (isFocus ? " is-focus" : "") + '" style="background:var(' + col + ')" data-mc-m="' + mIdx + '" data-mc-d="' + d + '" title="Environmental day: ' + d + ' ' + MONTHS[mIdx].short + ' ' + year + '">' + d + '</button>');
      } else {
        cells.push('<span class="mc-day">' + d + '</span>');
      }
    }
    return '<div class="mc-grid">' + cells.join("") + '</div>';
  }

  function findNextUpcoming() {
    var today = new Date();
    var y = today.getFullYear(), m = today.getMonth(), d = today.getDate();
    var searchYears = [y < 2026 ? 2026 : (y > 2028 ? 2028 : y)];
    if (searchYears[0] < 2028) searchYears.push(searchYears[0] + 1);
    for (var si = 0; si < searchYears.length; si++) {
      var yr = searchYears[si];
      for (var mi = 0; mi < 12; mi++) {
        var evs = MONTHS[mi].days.slice().sort(function (a, b) {
          return (dayNumFor(a, yr) || 99) - (dayNumFor(b, yr) || 99);
        });
        for (var ei = 0; ei < evs.length; ei++) {
          var dn = dayNumFor(evs[ei], yr);
          if (!dn) continue;
          if (yr > y || (yr === y && (mi > m || (mi === m && dn >= d)))) {
            return { year: yr, month: mi, day: dn, ev: evs[ei] };
          }
        }
      }
    }
    return { year: 2026, month: 0, day: 24, ev: MONTHS[0].days[0] };
  }

  function buildWheelSvg(activeMonth) {
    var C = 170;
    function pt(r, a) {
      var x = a * Math.PI / 180;
      return (C + r * Math.cos(x)).toFixed(1) + " " + (C + r * Math.sin(x)).toFixed(1);
    }
    var segs = "";
    for (var mi = 0; mi < 12; mi++) {
      var a0 = mi * 30 - 90 + 1, a1 = mi * 30 - 60 - 1, mid = mi * 30 - 75;
      var p = pt(122, mid).split(" ");
      var m = MONTHS[mi];
      segs += '<g class="seg' + (mi === activeMonth ? " on" : "") + '" data-m="' + mi + '" role="button" tabindex="0" aria-label="' + esc(m.name + ": " + m.theme) + '">' +
        '<path fill="var(' + m.color + ')" d="M' + pt(160, a0) + 'A160 160 0 0 1 ' + pt(160, a1) + 'L' + pt(84, a1) + 'A84 84 0 0 0 ' + pt(84, a0) + 'Z"/>' +
        '<text x="' + p[0] + '" y="' + p[1] + '">' + m.short + '</text></g>';
    }
    var cur = MONTHS[activeMonth];
    return '<svg class="wheel" id="wheel" viewBox="0 0 340 340" role="group" aria-label="Months of the year">' +
      segs +
      '<circle cx="170" cy="170" r="74" fill="var(--bg)"/>' +
      '<text class="ctr2" x="170" y="148">' + state.year + '</text>' +
      '<text class="ctr" id="wctr" x="170" y="175">' + esc(cur.name) + '</text>' +
      '<text class="ctr3" x="170" y="198">' + cur.days.length + ' days</text>' +
      '</svg>';
  }

  function downloadICS(mIdx, evId) {
    var m = MONTHS[mIdx];
    var ev = m.days.filter(function (x) { return x.id === evId; })[0];
    if (!ev) return;
    var dn = dayNumFor(ev, state.year);
    if (!dn) return;
    var pad = function (n) { return n < 10 ? "0" + n : "" + n; };
    var startStr = state.year + pad(mIdx + 1) + pad(dn);
    var endDate = new Date(Date.UTC(state.year, mIdx, (ev.span ? ev.span[1] : dn) + 1));
    var endStr = endDate.getUTCFullYear() + pad(endDate.getUTCMonth() + 1) + pad(endDate.getUTCDate());
    var ics = [
      "BEGIN:VCALENDAR",
      "VERSION:2.0",
      "PRODID:-//GreenMind Project//Ecology Calendar 2026-2028//EN",
      "BEGIN:VEVENT",
      "UID:" + ev.id + "-" + state.year + "@greenmindproject.eu",
      "DTSTART;VALUE=DATE:" + startStr,
      "DTEND;VALUE=DATE:" + endStr,
      "SUMMARY:" + ev.title + " (GreenMind Ecology Calendar)",
      "DESCRIPTION:" + ev.desc + " Action idea: " + ev.act + " — https://greenmindproject.eu/",
      "END:VEVENT",
      "END:VCALENDAR"
    ].join("\r\n");
    var blob = new Blob([ics], { type: "text/calendar;charset=utf-8" });
    var url = URL.createObjectURL(blob);
    var a = document.createElement("a");
    a.href = url; a.download = ev.id + "-" + state.year + ".ics";
    document.body.appendChild(a); a.click();
    setTimeout(function () { URL.revokeObjectURL(url); a.remove(); }, 200);
  }

  function countDoneActs() {
    var n = 0;
    Object.keys(saved.acts).forEach(function (k) { if (saved.acts[k]) n++; });
    return n;
  }

  function renderDayCard(m, ev) {
    var dn = dayNumFor(ev, state.year);
    var dateBadge = ev.varies
      ? '<span class="ec-dtxt">Date<br>varies</span>'
      : (ev.moving
        ? '<span class="ec-dnum">' + dn + '</span><span class="ec-dmon">' + m.short + ' ’' + String(state.year).slice(2) + '</span>'
        : '<span class="ec-dnum">' + dn + '</span><span class="ec-dmon">' + m.short + '</span>');
    var movingNote = ev.moving
      ? '<span class="ec-mv">2026: ' + ev.moving[2026] + ' ' + m.short + ' · 2027: ' + ev.moving[2027] + ' ' + m.short + ' · 2028: ' + ev.moving[2028] + ' ' + m.short + '</span>'
      : "";
    var checked = !!saved.acts[ev.id];
    var isFocused = state.focusDay && (dn === state.focusDay || (ev.span && state.focusDay >= ev.span[0] && state.focusDay <= ev.span[1]));
    return (
      '<li class="ec-card' + (isFocused ? " is-hi" : "") + (checked ? " is-done" : "") + '" data-ev-id="' + ev.id + '">' +
        '<div class="ec-date" style="background:var(' + m.color + ')">' + dateBadge + '</div>' +
        '<div class="ec-body">' +
          '<div class="ec-title-row"><b>' + esc(ev.title) + '</b><span class="ec-org">' + esc(ev.org) + '</span></div>' +
          (movingNote ? '<div class="ec-mv-row">' + movingNote + '</div>' : '') +
          '<p class="ec-desc">' + esc(ev.desc) + '</p>' +
          '<div class="ec-act"><b>Act:</b> ' + esc(ev.act) + '</div>' +
          '<div class="ec-card-actions">' +
            '<button type="button" class="ec-check' + (checked ? " on" : "") + '" data-toggle-act="' + ev.id + '" aria-pressed="' + checked + '">' +
              (checked ? "✓ Action tried" : "○ Mark action tried") +
            '</button>' +
            (dn ? '<button type="button" class="ec-ics" data-ics-m="' + m.idx + '" data-ics-id="' + ev.id + '">+ Add to calendar (.ics)</button>' : '') +
          '</div>' +
        '</div>' +
      '</li>'
    );
  }

  function render() {
    var doneCount = countDoneActs();
    var nextUp = findNextUpcoming();
    var m = MONTHS[state.month];
    var q = state.query.trim().toLowerCase();

    var topBar =
      '<div class="ec-toolbar">' +
        '<div class="ec-seg" role="group" aria-label="Select year">' +
          [2026, 2027, 2028].map(function (yr) {
            return '<button type="button" data-yr="' + yr + '" aria-pressed="' + (state.year === yr) + '">' + yr + '</button>';
          }).join("") +
        '</div>' +
        '<div class="ec-seg" role="group" aria-label="Calendar view">' +
          '<button type="button" data-cview="month" aria-pressed="' + (state.view === "month") + '">Month view</button>' +
          '<button type="button" data-cview="year" aria-pressed="' + (state.view === "year") + '">Year at a glance</button>' +
        '</div>' +
        '<div class="ec-search-wrap">' +
          '<input type="search" id="ec-search" placeholder="Search 51 days, themes or thinkers…" value="' + esc(state.query) + '" aria-label="Search environmental days">' +
        '</div>' +
        '<span class="ec-progress" title="Saved locally in your browser">✓ ' + doneCount + ' / 51 actions tried</span>' +
      '</div>' +
      '<div class="ec-nextbar">' +
        '<span><b>Next environmental day:</b> ' + nextUp.day + ' ' + MONTHS[nextUp.month].short + ' ' + nextUp.year + ' · ' + esc(nextUp.ev.title) + '</span>' +
        '<button type="button" class="ec-jump" data-jump-y="' + nextUp.year + '" data-jump-m="' + nextUp.month + '" data-jump-d="' + nextUp.day + '">Open day →</button>' +
      '</div>';

    var contentHtml = "";

    if (q) {
      var matches = [];
      MONTHS.forEach(function (mo) {
        mo.days.forEach(function (ev) {
          var hay = (mo.name + " " + mo.theme + " " + mo.thinkers.join(" ") + " " + ev.title + " " + ev.org + " " + ev.desc + " " + ev.act).toLowerCase();
          if (hay.indexOf(q) !== -1) matches.push({ m: mo, ev: ev });
        });
      });
      contentHtml =
        '<div class="ec-search-res">' +
          '<div class="ec-search-head"><b>' + matches.length + ' matching environmental ' + (matches.length === 1 ? "day" : "days") + '</b><button type="button" class="ec-clear" id="ec-clear">Clear search</button></div>' +
          (matches.length
            ? '<ul class="ec-list">' + matches.map(function (x) { return renderDayCard(x.m, x.ev); }).join("") + '</ul>'
            : '<p class="ec-empty">No environmental days matched “' + esc(state.query) + '”. Try searching for water, forest, ozone, waste, or Carson.</p>') +
        '</div>';
    } else if (state.view === "year") {
      contentHtml =
        '<div class="ec-year-intro"><b>' + state.year + ' at a glance</b> · Shaded dates are environmental days. Click any month or shaded date to explore its actions and discussion question.</div>' +
        '<div class="ec-year-grid">' +
          MONTHS.map(function (mo) {
            return '<div class="ec-mini-card">' +
              '<button type="button" class="ec-mini-head" data-pick-m="' + mo.idx + '" style="background:var(' + mo.color + ')">' +
                '<b>' + mo.name + '</b><span>' + esc(mo.theme) + '</span>' +
              '</button>' +
              buildMiniCalendar(mo.idx, state.year, false) +
            '</div>';
          }).join("") +
        '</div>';
    } else {
      var chalDone = !!saved.challenges[m.idx];
      contentHtml =
        '<div class="ec-month-layout">' +
          '<div class="ec-left">' +
            buildWheelSvg(state.month) +
            '<div class="ec-mini-box">' +
              '<div class="ec-mini-title"><b>' + m.name + ' ' + state.year + '</b><span>Click shaded date</span></div>' +
              buildMiniCalendar(state.month, state.year, true) +
            '</div>' +
          '</div>' +
          '<div class="ec-right">' +
            '<div class="ec-mhead" style="background:var(' + m.color + ')">' +
              '<div class="ec-mhead-top"><span class="ec-mnum">Month ' + (m.idx + 1) + ' of 12 · ' + state.year + '</span>' +
                '<div class="ec-mnav"><button type="button" id="ec-prev-m" aria-label="Previous month">←</button><button type="button" id="ec-next-m" aria-label="Next month">→</button></div>' +
              '</div>' +
              '<h4>' + m.name + ' · <em>' + esc(m.theme) + '</em></h4>' +
              '<p>' + esc(m.intro) + '</p>' +
            '</div>' +
            '<ul class="ec-list">' + m.days.map(function (ev) { return renderDayCard(m, ev); }).join("") + '</ul>' +
            '<div class="ec-extras">' +
              '<div class="ec-extra">' +
                '<h5>Thinkers this month</h5>' +
                '<ul>' + m.thinkers.map(function (t) { return '<li>' + esc(t) + '</li>'; }).join("") + '</ul>' +
                '<button type="button" class="ec-strip-link" id="ec-go-strip">Open History Strip →</button>' +
              '</div>' +
              '<div class="ec-extra" style="background:var(' + m.color + ')">' +
                '<h5>Monthly challenge</h5>' +
                '<p>' + esc(m.challenge) + '</p>' +
                '<button type="button" class="ec-chal-btn' + (chalDone ? " on" : "") + '" data-toggle-chal="' + m.idx + '" aria-pressed="' + chalDone + '">' +
                  (chalDone ? "✓ Challenge completed" : "Accept challenge") +
                '</button>' +
              '</div>' +
              '<div class="ec-extra" style="background:var(' + m.color + ')">' +
                '<h5>Think about</h5>' +
                '<p>' + esc(m.question) + '</p>' +
              '</div>' +
            '</div>' +
          '</div>' +
        '</div>';
    }

    root.innerHTML = topBar + contentHtml;

    // Restore search focus if typing
    if (state._keepSearchFocus) {
      var inp = $("ec-search");
      if (inp) { inp.focus(); inp.setSelectionRange(inp.value.length, inp.value.length); }
      state._keepSearchFocus = false;
    }
  }

  root.addEventListener("click", function (e) {
    var t = e.target;
    var yrBtn = t.closest("[data-yr]");
    if (yrBtn) { state.year = +yrBtn.dataset.yr; state.focusDay = null; render(); return; }

    var vwBtn = t.closest("[data-cview]");
    if (vwBtn) { state.view = vwBtn.dataset.cview; state.query = ""; state.focusDay = null; render(); return; }

    var seg = t.closest(".seg[data-m]");
    if (seg) { state.month = +seg.dataset.m; state.focusDay = null; render(); return; }

    var pickM = t.closest("[data-pick-m]");
    if (pickM) { state.month = +pickM.dataset.pickM; state.view = "month"; state.focusDay = null; render(); return; }

    var mcDay = t.closest("[data-mc-m][data-mc-d]");
    if (mcDay) {
      state.month = +mcDay.dataset.mcM;
      state.focusDay = +mcDay.dataset.mcD;
      state.view = "month";
      state.query = "";
      render();
      var hi = root.querySelector(".ec-card.is-hi");
      if (hi) hi.scrollIntoView({ behavior: "smooth", block: "nearest" });
      return;
    }

    var jump = t.closest("[data-jump-m]");
    if (jump) {
      state.year = +jump.dataset.jumpY;
      state.month = +jump.dataset.jumpM;
      state.focusDay = +jump.dataset.jumpD;
      state.view = "month";
      state.query = "";
      render();
      return;
    }

    if (t.closest("#ec-prev-m")) { state.month = (state.month + 11) % 12; state.focusDay = null; render(); return; }
    if (t.closest("#ec-next-m")) { state.month = (state.month + 1) % 12; state.focusDay = null; render(); return; }
    if (t.closest("#ec-clear")) { state.query = ""; render(); return; }

    var actBtn = t.closest("[data-toggle-act]");
    if (actBtn) {
      var id = actBtn.dataset.toggleAct;
      saved.acts[id] = !saved.acts[id];
      persist();
      render();
      return;
    }

    var chalBtn = t.closest("[data-toggle-chal]");
    if (chalBtn) {
      var mi = chalBtn.dataset.toggleChal;
      saved.challenges[mi] = !saved.challenges[mi];
      persist();
      render();
      return;
    }

    var icsBtn = t.closest("[data-ics-id]");
    if (icsBtn) { downloadICS(+icsBtn.dataset.icsM, icsBtn.dataset.icsId); return; }

    if (t.closest("#ec-go-strip")) {
      var tab = $("t-strip");
      if (tab) { tab.click(); tab.scrollIntoView({ behavior: "smooth", block: "nearest" }); }
      return;
    }
  });

  root.addEventListener("input", function (e) {
    if (e.target && e.target.id === "ec-search") {
      state.query = e.target.value;
      state._keepSearchFocus = true;
      render();
    }
  });

  root.addEventListener("keydown", function (e) {
    if ((e.key === "Enter" || e.key === " ") && e.target.closest(".seg[data-m]")) {
      e.preventDefault();
      state.month = +e.target.closest(".seg[data-m]").dataset.m;
      state.focusDay = null;
      render();
    }
  });

  render();
})();
