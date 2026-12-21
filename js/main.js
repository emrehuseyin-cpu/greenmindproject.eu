(function(){
  var $=function(id){return document.getElementById(id)};
  var motionOK=!(window.matchMedia&&matchMedia("(prefers-reduced-motion: reduce)").matches);

  /* ---------- reveal + count-up ---------- */
  var rvs=[].slice.call(document.querySelectorAll(".rv"));
  function countUp(el){var n=+el.dataset.count,t0=null;function f(t){if(!t0)t0=t;var p=Math.min(1,(t-t0)/900);el.textContent=Math.round(n*(1-Math.pow(1-p,3)));if(p<1)requestAnimationFrame(f)}requestAnimationFrame(f)}
  if(motionOK&&"IntersectionObserver" in window){
    document.documentElement.classList.add("anim");
    var io=new IntersectionObserver(function(es){es.forEach(function(e){if(!e.isIntersecting)return;var d=[].indexOf.call(e.target.parentNode.children,e.target)%4*90;setTimeout(function(){e.target.classList.add("in")},d);
      [].forEach.call(e.target.querySelectorAll("[data-count]"),countUp);io.unobserve(e.target)})},{threshold:.12});
    rvs.forEach(function(el){io.observe(el)});
  }

  /* ---------- activity status + hero banner (dates in Europe/Lisbon) ----------
     Each journey card carries data-start / data-end (YYYY-MM-DD, inclusive).
     Status is worked out from today's date in Lisbon:
       before start -> Upcoming · start..end -> Happening now · after end -> Completed */
  var TZ="Europe/Lisbon";
  function lisbonToday(ms){
    try{return new Intl.DateTimeFormat("en-CA",{timeZone:TZ,year:"numeric",month:"2-digit",day:"2-digit"}).format(new Date(ms))}
    catch(e){return new Date(ms).toISOString().slice(0,10)}
  }
  function lisbonMidnight(ymd){ /* UTC ms of 00:00 Lisbon time on ymd (Lisbon is UTC+0 or UTC+1) */
    var base=Date.parse(ymd+"T00:00:00Z");
    for(var off=0;off<=1;off++){var t=base-off*3600000;if(lisbonToday(t)===ymd&&lisbonToday(t-1)!==ymd)return t}
    return base;
  }
  var STATUS_TEXT={upcoming:"Upcoming",now:"Happening now",completed:"Completed"};
  function statusOf(start,end,ms){var d=lisbonToday(ms);return d<start?"upcoming":(d>end?"completed":"now")}
  function setChip(chip,st){
    if(!chip)return;
    chip.className="chip"+(st==="completed"?" done":st==="now"?" live":"");
    chip.textContent=STATUS_TEXT[st];
  }
  var stops=[].slice.call(document.querySelectorAll(".stop[data-start]")),ACT={};
  stops.forEach(function(li){ACT[li.dataset.id]={li:li,start:li.dataset.start,end:li.dataset.end,short:li.dataset.short,place:li.dataset.place,host:li.dataset.host,when:li.querySelector(".when").textContent}});
  var lastDay="";
  function updateStatus(){
    var nowMs=Date.now(),today=lisbonToday(nowMs),focus=null;
    if(today!==lastDay){
      lastDay=today;
      stops.forEach(function(li){
        var a=ACT[li.dataset.id];a.status=statusOf(a.start,a.end,nowMs);
        setChip(li.querySelector("[data-status-chip]"),a.status);
        li.classList.remove("is-next","is-live");
      });
      [].forEach.call(document.querySelectorAll(".post[data-activity]"),function(post){
        var a=ACT[post.dataset.activity];if(!a)return;
        setChip(post.querySelector("[data-status-chip]"),a.status);
        var tag=post.querySelector("[data-status-tag]");if(tag)tag.textContent="Latest · "+STATUS_TEXT[a.status];
      });
    }
    /* the hero shows a running activity first, otherwise the next upcoming one */
    stops.forEach(function(li){var a=ACT[li.dataset.id];if(!focus&&a.status==="now")focus=a});
    if(!focus)stops.forEach(function(li){var a=ACT[li.dataset.id];if(!focus&&a.status==="upcoming")focus=a});
    var dot=$("nx-dot"),cd=$("cd");
    if(!focus){$("nx-title").textContent="All four meetings are complete";$("nx-meta").textContent="Results are being published";cd.innerHTML="";dot.classList.remove("live");return}
    focus.li.classList.add(focus.status==="now"?"is-live":"is-next");
    var line=focus.short+" · "+focus.place+" · "+focus.when;
    $("nx-meta").textContent="Hosted by "+focus.host;
    if(focus.status==="now"){
      $("nx-title").textContent="Happening now · "+line;
      dot.classList.add("live");cd.innerHTML="";return;
    }
    dot.classList.remove("live");
    $("nx-title").textContent="Next · "+line;
    var s=Math.max(0,Math.floor((lisbonMidnight(focus.start)-nowMs)/1000)),d=Math.floor(s/86400),h=Math.floor(s%86400/3600),m=Math.floor(s%3600/60);
    cd.innerHTML='<span>'+d+' d</span><span>'+h+' h</span><span>'+m+' min</span>';
    cd.setAttribute("aria-label","Starts in "+d+" days, "+h+" hours and "+m+" minutes");
  }
  updateStatus();setInterval(updateStatus,30000);
  window.GreenMindStatus={statusOf:statusOf,lisbonToday:lisbonToday,lisbonMidnight:lisbonMidnight};

  /* ---------- hero parallax + falling leaves ---------- */
  var hero=$("hero"),scene=$("scene");
  if(motionOK){
    hero.addEventListener("pointermove",function(e){var r=hero.getBoundingClientRect();scene.style.setProperty("--px",((e.clientX-r.left)/r.width-.5)*-2);scene.style.setProperty("--py",((e.clientY-r.top)/r.height-.5)*-2)});
    var cv=$("leaves"),cx=cv.getContext("2d"),W=0,H=0,run=true,cols=["#8FCFA5","#F4B79A","#F3D36B","#E9A3B5","#A9C8F0"],L=[];
    function size(){var r=hero.getBoundingClientRect(),dp=Math.min(2,window.devicePixelRatio||1);W=r.width;H=r.height;cv.width=W*dp;cv.height=H*dp;cx.setTransform(dp,0,0,dp,0,0)}
    size();window.addEventListener("resize",size);
    for(var i=0;i<16;i++)L.push({x:Math.random()*1600,y:Math.random()*800,s:7+Math.random()*8,v:.25+Math.random()*.45,a:Math.random()*6.3,w:.008+Math.random()*.012,c:cols[i%cols.length],ph:Math.random()*6.3});
    function draw(t){
      if(run){cx.clearRect(0,0,W,H);
        L.forEach(function(l){l.y+=l.v;l.a+=l.w;var x=(l.x%(W+60))-30+Math.sin(t/1400+l.ph)*26;if(l.y>H+20){l.y=-20;l.x=Math.random()*1600}
          cx.save();cx.translate(x,l.y);cx.rotate(l.a);cx.globalAlpha=.75;cx.fillStyle=l.c;cx.beginPath();cx.moveTo(0,-l.s);cx.quadraticCurveTo(l.s*.8,0,0,l.s);cx.quadraticCurveTo(-l.s*.8,0,0,-l.s);cx.fill();cx.restore()})}
      requestAnimationFrame(draw)}
    requestAnimationFrame(draw);
    if("IntersectionObserver" in window)new IntersectionObserver(function(es){run=es[0].isIntersecting}).observe(hero);
  }

  /* ---------- tabs ---------- */
  var tabs=[].slice.call(document.querySelectorAll('#toolkit [role="tab"]'));
  tabs.forEach(function(t){t.addEventListener("click",function(){tabs.forEach(function(o){o.setAttribute("aria-selected",o===t);$(o.getAttribute("aria-controls")).hidden=o!==t})})});
  function openPanelFromHash(){var h=location.hash.slice(1);tabs.forEach(function(t){if(t.getAttribute("aria-controls")===h)t.click()})}
  window.addEventListener("hashchange",openPanelFromHash);openPanelFromHash();

  /* ---------- activity photo gallery ----------
     Photos live in assets/gallery/<album>/ and are listed in assets/gallery/<album>/photos.json:
       { "photos": [ { "file": "photo-1.jpg", "alt": "What the photo shows", "caption": "Optional caption" } ] }
     To add photos: copy the image files into the album folder and add one entry per file to photos.json. */
  var ALBUMS={
    a2:{label:"A2 · Know-How Meeting (Madeira, 25–28 Dec 2025)",items:[]},
    a3:{label:"A3 · Green Philosophy for Adults Training (Eskişehir, 19–24 May 2026)",items:[]},
    a4:{label:"A4 · Workshop (Madeira, 20–25 Dec 2026)",items:[]},
    a5:{label:"A5 · Final Meeting (Bonn, 20–23 Apr 2027)",items:[]}
  };
  var galGrid=$("gal-grid"),galSub=$("gal-sub"),galTabs=[].slice.call(document.querySelectorAll("#gal-tabs button"));
  var lb=$("lightbox"),lbImg=$("lb-img"),lbCap=$("lb-cap"),curAlbum="a2",curIdx=0,lbReturn=null;
  var camSvg='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 7h3l2-2h6l2 2h3a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V9a2 2 0 0 1 2-2z"/><circle cx="12" cy="13" r="3.5"/></svg>';
  function escHtml(s){return String(s==null?"":s).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;")}
  function applyAlbumCounts(k){
    var items=ALBUMS[k].items;
    var c=$("cnt-"+k);if(c)c.textContent=items.length?"("+items.length+")":"· Photos coming soon";
    var badge=document.querySelector('[data-badge-gal="'+k+'"]');
    if(badge)badge.textContent=items.length?(items.length+(items.length===1?" photo":" photos")):"Photos coming soon";
    [].forEach.call(document.querySelectorAll('[data-cover-gal="'+k+'"] img'),function(img){
      if(!items.length){img.hidden=true;return}
      img.loading="lazy";img.decoding="async";
      img.src=items[0].src;img.alt=items[0].alt||"";img.hidden=false;
    });
  }
  function renderGallery(key){
    curAlbum=key;
    var alb=ALBUMS[key];if(!alb||!galGrid)return;
    galTabs.forEach(function(b){b.setAttribute("aria-selected",b.dataset.gal===key)});
    if(galSub)galSub.textContent=alb.label;
    if(!alb.items.length){
      galGrid.innerHTML='<div class="gal-slot">'+camSvg+'<b>Photos coming soon</b><span>'+escHtml(alb.label)+'</span></div>';
      return;
    }
    galGrid.innerHTML=alb.items.map(function(p,idx){
      return '<figure class="gal-item"><button type="button" data-idx="'+idx+'" aria-label="Enlarge photo '+(idx+1)+' of '+alb.items.length+': '+escHtml(p.alt||p.caption||alb.label)+'"><img src="'+escHtml(p.src)+'" alt="'+escHtml(p.alt||"")+'" loading="lazy" decoding="async"></button>'+(p.caption?'<figcaption>'+escHtml(p.caption)+'</figcaption>':'')+'</figure>';
    }).join("");
  }
  function lbFocusables(){return [].slice.call(lb.querySelectorAll("button"))}
  function openLb(idx){
    var items=ALBUMS[curAlbum].items;if(!items.length||!lb)return;
    curIdx=(idx+items.length)%items.length;
    var p=items[curIdx];
    lbImg.src=p.src;lbImg.alt=p.alt||"";
    lbCap.textContent=(p.caption||p.alt||ALBUMS[curAlbum].label)+" ("+(curIdx+1)+"/"+items.length+")";
    if(lb.hidden){lbReturn=document.activeElement;lb.hidden=false;document.body.style.overflow="hidden";$("lb-close").focus()}
  }
  function closeLb(){
    if(lb.hidden)return;
    lb.hidden=true;document.body.style.overflow="";
    if(lbReturn&&lbReturn.focus)lbReturn.focus();
  }
  function loadAlbum(k){
    var base="assets/gallery/"+k+"/";
    if(!window.fetch)return Promise.resolve();
    return fetch(base+"photos.json",{cache:"no-cache"}).then(function(r){return r.ok?r.json():{photos:[]}}).then(function(j){
      ALBUMS[k].items=(j.photos||[]).filter(function(p){return p&&p.file}).map(function(p){return{src:base+p.file,alt:p.alt||"",caption:p.caption||""}});
    }).catch(function(){});
  }
  if(galGrid){
    galTabs.forEach(function(b){b.addEventListener("click",function(){renderGallery(b.dataset.gal)})});
    [].forEach.call(document.querySelectorAll(".stop-gal-btn"),function(b){
      b.addEventListener("click",function(){
        renderGallery(b.dataset.gal);
        var box=$("activity-gallery");if(box)box.scrollIntoView({behavior:motionOK?"smooth":"auto",block:"nearest"});
      });
    });
    [].forEach.call(document.querySelectorAll(".stop-media[data-cover-gal]"),function(m){
      function go(){
        var k=m.dataset.coverGal;
        renderGallery(k);
        if(ALBUMS[k]&&ALBUMS[k].items.length){openLb(0);return}
        var box=$("activity-gallery");if(box)box.scrollIntoView({behavior:motionOK?"smooth":"auto",block:"nearest"});
      }
      m.addEventListener("click",go);
      m.addEventListener("keydown",function(e){if(e.key==="Enter"||e.key===" "){e.preventDefault();go()}});
    });
    galGrid.addEventListener("click",function(e){var btn=e.target.closest("button[data-idx]");if(btn)openLb(+btn.dataset.idx)});
    $("lb-prev").addEventListener("click",function(){openLb(curIdx-1)});
    $("lb-next").addEventListener("click",function(){openLb(curIdx+1)});
    $("lb-close").addEventListener("click",closeLb);
    lb.addEventListener("click",function(e){if(e.target===lb)closeLb()});
    document.addEventListener("keydown",function(e){
      if(lb.hidden)return;
      if(e.key==="Escape"){e.preventDefault();closeLb()}
      else if(e.key==="ArrowLeft")openLb(curIdx-1);
      else if(e.key==="ArrowRight")openLb(curIdx+1);
      else if(e.key==="Tab"){ /* keep focus inside the viewer */
        var f=lbFocusables(),i=f.indexOf(document.activeElement);
        e.preventDefault();f[(i+(e.shiftKey?-1:1)+f.length)%f.length].focus();
      }
    });
    Object.keys(ALBUMS).forEach(applyAlbumCounts);
    renderGallery("a2");
    Promise.all(Object.keys(ALBUMS).map(loadAlbum)).then(function(){
      Object.keys(ALBUMS).forEach(applyAlbumCounts);
      renderGallery(curAlbum);
    });
  }

  /* ---------- history strip (33 cards across 6 periods from Learning Tool 1 PDF) ---------- */
  var PERIODS=[
    {id:"all",label:"All (33)",bg:"--mint",ctx:""},
    {id:"ancient",label:"Ancient world",dates:"c. 600 BCE – 500 CE",bg:"--mint",ctx:"Farming city-states grow around the Mediterranean and in China. Thinkers begin to explain nature by reason instead of myth, and ask how a good human life fits into the order of the cosmos."},
    {id:"medieval",label:"Middle Ages & Sci. Rev.",dates:"500 – 1700",bg:"--sky",ctx:"Christian and Islamic scholarship shapes ideas of creation. From 1500, new science, colonial trade and early capitalism turn nature into something to measure, control and use."},
    {id:"enlightenment",label:"Enlightenment",dates:"1700 – 1800",bg:"--butter",ctx:"Reason, science and trade expand; farming and early industry grow and European empires spread. Thinkers debate progress, markets, rights and the limits of nature."},
    {id:"industrial",label:"Industrial age",dates:"1800 – 1945",bg:"--peach",ctx:"Coal, factories and railways transform landscapes; cities grow fast while forests, rivers and species disappear. Responses range from critiques of capitalism to the first national parks and the new science of ecology."},
    {id:"turn",label:"Environmental turn",dates:"1960 – 1978",bg:"--lilac",ctx:"Post-war growth, pesticides, oil spills and nuclear fears make pollution visible. The first Earth Day (1970) and the UN Stockholm Conference (1972) bring the environment into politics, and environmental ethics becomes an academic field."},
    {id:"today",label:"1979 – today",dates:"1979 – today",bg:"--rose",ctx:"Climate change, biodiversity loss and global inequality move to the centre. The UN defines sustainable development, climate treaties follow, and some countries give nature legal rights."}
  ];
  var THEME_DOT={
    Origins:"#1F6E49",Harmony:"#2F9163",Hierarchy:"#2B6CB0",Mastery:"#C05621",
    Kinship:"#6B46C1",Limits:"#97750A",Rights:"#B83280",Milestones:"#4A5568"
  };
  var phil=[
    /* Panel 2 · Ancient world */
    {p:"ancient",yr:"c. 624 – c. 546 BCE",name:"Thales of Miletus",role:"Miletus, Ionia (today Aydın, Türkiye) · natural philosopher",theme:"Origins",work:"no writings survive; known through Aristotle",text:"Looked for one natural first principle of all things and named water. Explaining nature by natural causes rather than gods marks the start of Western natural philosophy.",ask:"What do we gain, and lose, when we explain nature only by natural causes?"},
    {p:"ancient",yr:"c. 535 – c. 475 BCE",name:"Heraclitus",role:"Ephesus, Ionia (today İzmir, Türkiye) · philosopher",theme:"Harmony",work:"fragments of “On Nature”",text:"Everything flows and changes, held together by a hidden order (logos) and a balance of opposites. Nature is a process, not a fixed thing.",ask:"If nature is always changing, what does it mean to protect it?"},
    {p:"ancient",yr:"traditionally 6th c. BCE",name:"Laozi",role:"China · founding figure of Daoism",theme:"Harmony",work:"Tao Te Ching (Daodejing)",text:"Live in harmony with the Dao, the natural way of things, and act without forcing (wu wei). Simplicity and restraint bring balance.",ask:"Where do we force nature today, and what would “not forcing” look like?"},
    {p:"ancient",yr:"384 – 322 BCE",name:"Aristotle",role:"Stagira, Greece; taught in Athens · philosopher, scientist",theme:"Hierarchy",work:"Politics; History of Animals",text:"Everything in nature has a purpose (telos). He ranked living things in a ladder, with plants for animals and animals for humans: an early root of human-centred thinking, and also of biology.",ask:"Is a “ladder of nature” helpful or harmful for how we treat other species?"},
    {p:"ancient",yr:"c. 300 BCE – 180 CE",name:"The Stoics",role:"Zeno of Citium, Seneca, Marcus Aurelius · Greece and Rome",theme:"Harmony",work:"Seneca, Letters; Marcus Aurelius, Meditations",text:"The good life is a life in agreement with nature. Reason links each person to the whole cosmos; want little and accept what you cannot control.",ask:"Can Stoic self-control help us to consume less?"},
    /* Panel 3 · Middle Ages & Scientific Revolution */
    {p:"medieval",yr:"1098 – 1179",name:"Hildegard of Bingen",role:"Germany · abbess, healer, scholar",theme:"Kinship",work:"Physica; Scivias",text:"Saw a green life-force, viriditas (“greenness”), in plants, animals and people. Health of body and soul depends on balance with nature.",ask:"What makes a place feel “alive” to you?"},
    {p:"medieval",yr:"1181/82 – 1226",name:"Francis of Assisi",role:"Italy · friar, founder of the Franciscans",theme:"Kinship",work:"Canticle of the Creatures (c. 1225)",text:"Called sun, wind, water and animals brother and sister: all creatures are one family. Named patron saint of ecology in 1979.",ask:"How would we act if we treated other species as relatives?"},
    {p:"medieval",yr:"1225 – 1274",name:"Thomas Aquinas",role:"Italy · theologian, philosopher",theme:"Hierarchy",work:"Summa Theologiae",text:"Joined Aristotle with Christian theology. Creation is a good, ordered hierarchy; its variety shows God’s goodness, but lower beings exist for higher ones.",ask:"Does order in nature give humans rights, duties, or both?"},
    {p:"medieval",yr:"1561 – 1626",name:"Francis Bacon",role:"England · philosopher, statesman",theme:"Mastery",work:"Novum Organum (1620)",text:"Science built on observation and experiment should give humans power over nature for human benefit. Knowledge becomes a tool of control.",ask:"Has science mainly given us power over nature, or understanding of it?"},
    {p:"medieval",yr:"1596 – 1650",name:"René Descartes",role:"France · philosopher, mathematician",theme:"Mastery",work:"Discourse on the Method (1637)",text:"Split the world into thinking mind and mechanical matter; animals work like machines. Science could make humans “masters and possessors of nature”: the core of the mechanistic view.",ask:"What changes if we see nature as a machine?"},
    {p:"medieval",yr:"1632 – 1677",name:"Baruch Spinoza",role:"Netherlands · philosopher",theme:"Harmony",work:"Ethics (1677)",text:"God and Nature are one and the same (“God or Nature”); humans are a part of nature, not above it. Later a key inspiration for Arne Næss’s deep ecology.",ask:"What changes if humans are part of nature rather than its owners?"},
    /* Panel 4 · Enlightenment */
    {p:"enlightenment",yr:"1712 – 1778",name:"Jean-Jacques Rousseau",role:"Geneva / France · philosopher, writer",theme:"Harmony",work:"Discourse on Inequality (1755); Emile (1762)",text:"Humans are good by nature but corrupted by property, luxury and society. Education should follow nature and direct experience.",ask:"Is “going back to nature” a solution or a romantic dream?"},
    {p:"enlightenment",yr:"1723 – 1790",name:"Adam Smith",role:"Scotland · economist, moral philosopher",theme:"Mastery",work:"The Wealth of Nations (1776)",text:"Markets and the division of labour create wealth and growth. Land is a factor of production, so nature appears mainly as a resource.",ask:"Can markets value things that have no price, like clean air?"},
    {p:"enlightenment",yr:"1724 – 1804",name:"Immanuel Kant",role:"Königsberg, Prussia · philosopher",theme:"Hierarchy",work:"Critique of Judgment (1790); Lectures on Ethics",text:"Only rational beings have moral worth. Cruelty to animals is wrong mainly because it makes people cruel to each other. He also valued beauty and the sublime in nature.",ask:"Is it enough to protect nature because it is good for humans?"},
    {p:"enlightenment",yr:"1748 – 1832",name:"Jeremy Bentham",role:"England · philosopher, legal reformer",theme:"Rights",work:"Introduction to the Principles of Morals and Legislation (1789)",text:"The right act brings the greatest happiness. Moral concern should reach animals: what matters is not whether they can reason, but whether they can suffer.",ask:"Who belongs inside our moral circle?"},
    {p:"enlightenment",yr:"1766 – 1834",name:"Thomas Malthus",role:"England · economist, cleric",theme:"Limits",work:"An Essay on the Principle of Population (1798)",text:"Population tends to grow faster than the food supply, so growth meets natural limits. An early and controversial voice on scarcity.",ask:"Are today’s limits about population, consumption, or both?"},
    /* Panel 5 · Industrial age */
    {p:"industrial",yr:"1817 – 1862",name:"Henry David Thoreau",role:"USA · writer, naturalist",theme:"Harmony",work:"Walden (1854); Walking (1862)",text:"Lived two years in a simple cabin at Walden Pond to live deliberately. Simple living and wild nature are needed for a free, healthy society.",ask:"What could you happily live without?"},
    {p:"industrial",yr:"1818 – 1883",name:"Karl Marx",role:"Germany / England · philosopher, economist",theme:"Limits",work:"Capital, vol. 1 (1867)",text:"Capitalist farming and industry break the natural exchange of nutrients between soil and society: a “metabolic rift” that exhausts both workers and the land.",ask:"Are environmental and social justice the same struggle?"},
    {p:"industrial",yr:"1834 – 1919",name:"Ernst Haeckel",role:"Germany · zoologist",theme:"Origins",work:"General Morphology of Organisms (1866)",text:"Coined the word “ecology” (from Greek oikos, house): the study of how organisms relate to their surroundings. Nature becomes a web of relationships.",ask:"Why might “ecology” and “economy” share the same root?"},
    {p:"industrial",yr:"1838 – 1914",name:"John Muir",role:"Scotland / USA · naturalist, writer",theme:"Kinship",work:"My First Summer in the Sierra (1911)",text:"Wild places have spiritual value of their own and should be preserved, not only used wisely. Helped create Yosemite National Park and founded the Sierra Club (1892).",ask:"Should some places be left untouched by humans?"},
    {p:"industrial",yr:"1887 – 1948",name:"Aldo Leopold",role:"USA · forester, ecologist",theme:"Kinship",work:"A Sand County Almanac (1949)",text:"The land ethic widens community to soils, waters, plants and animals. An action is right when it supports the integrity, stability and beauty of that community.",ask:"What would a land ethic mean for your town?"},
    /* Panel 6 · The environmental turn */
    {p:"turn",yr:"1962",name:"Rachel Carson",role:"USA · marine biologist, writer",theme:"Limits",work:"Silent Spring (1962)",text:"Showed how pesticides such as DDT poison food chains, birds and people. Harming nature harms us. The book sparked the modern environmental movement.",ask:"Whose warnings about nature do we hear today, and do we listen?"},
    {p:"turn",yr:"1968 · 1974",name:"Garrett Hardin",role:"USA · ecologist",theme:"Limits",work:"“The Tragedy of the Commons” (1968); “Lifeboat Ethics” (1974)",text:"When everyone freely uses a shared resource, it is overused and ruined. His lifeboat thought experiment asks what rich nations owe others when resources are scarce.",ask:"How can we care for shared resources like the sea or the air?"},
    {p:"turn",yr:"1972",name:"The Limits to Growth",role:"Club of Rome · D. and D. Meadows, J. Randers, W. Behrens",theme:"Limits",work:"The Limits to Growth (1972)",text:"Computer models showed that endless growth of population, industry and pollution on a finite planet leads to overshoot and decline.",ask:"Can economic growth ever be truly “green”?"},
    {p:"turn",yr:"1972",name:"Christopher D. Stone",role:"USA · legal scholar (1937 – 2021)",theme:"Rights",work:"“Should Trees Have Standing?” (1972)",text:"Argued that forests, rivers and other natural objects should have legal rights and be represented in court, as companies are.",ask:"Should a river be able to go to court?"},
    {p:"turn",yr:"1973",name:"Arne Næss",role:"Norway · philosopher (1912 – 2009)",theme:"Kinship",work:"“The Shallow and the Deep, Long-Range Ecology Movement” (1973)",text:"Founded deep ecology: all living beings have value in themselves. “Shallow” ecology fights pollution only for human welfare; deep ecology asks for a change in how we live.",ask:"Is fighting pollution enough?"},
    {p:"turn",yr:"1975",name:"Peter Singer",role:"Australia · philosopher (born 1946)",theme:"Rights",work:"Animal Liberation (1975)",text:"Building on Bentham, argues that animal suffering counts equally and that ignoring it is “speciesism”. Changed debates on farming and diet.",ask:"Does what we eat have a moral side?"},
    /* Panel 7 · Sustainability & rights of nature */
    {p:"today",yr:"1979",name:"Hans Jonas",role:"Germany / USA · philosopher (1903 – 1993)",theme:"Limits",work:"The Imperative of Responsibility (1979)",text:"Modern technology has long-term effects, so ethics must include future generations: act so that real human life remains possible on Earth.",ask:"What do we owe people who are not yet born?"},
    {p:"today",yr:"1977 · 2004",name:"Wangari Maathai",role:"Kenya · biologist, activist (1940 – 2011)",theme:"Rights",work:"Green Belt Movement (1977); Nobel Peace Prize (2004)",text:"Linked tree planting with women’s rights, democracy and peace. Her movement has planted millions of trees across Kenya.",ask:"How are caring for nature and human rights connected?"},
    {p:"today",yr:"1987",name:"Brundtland Report",role:"UN World Commission on Environment and Development",theme:"Limits",work:"Our Common Future (1987)",text:"Defined sustainable development as meeting today’s needs without harming the ability of future generations to meet theirs.",ask:"Is “sustainable development” a contradiction?"},
    {p:"today",yr:"1989",name:"Roderick Nash",role:"USA · historian (born 1939)",theme:"Rights",work:"Wilderness and the American Mind (1967); The Rights of Nature (1989)",text:"Traced how rights have widened through history, from some humans to all humans, then to animals and nature. Environmental ethics as the next step.",ask:"Will rights for nature seem as obvious in 100 years as human rights do now?"},
    {p:"today",yr:"1993",name:"Val Plumwood",role:"Australia · philosopher (1939 – 2008)",theme:"Kinship",work:"Feminism and the Mastery of Nature (1993)",text:"Ecofeminism: the same splits (reason/nature, man/woman, human/animal) that justify domination of women also justify domination of nature.",ask:"Which “either–or” ways of thinking shape how we see nature?"},
    {p:"today",yr:"1992 – 2015",name:"Global milestones",role:"Rio, Quito, Paris, New York, Rome",theme:"Milestones",work:"Rio Earth Summit (1992); Paris Agreement and UN SDGs (2015)",text:"Rio (1992) puts sustainability on the world stage. Ecuador writes the rights of nature into its constitution (2008). In 2015 come the Paris Agreement, the SDGs and Laudato si’.",ask:"Which of these milestones matters most for your country?"}
  ];
  var periodMap={};PERIODS.forEach(function(p){periodMap[p.id]=p});
  var spWrap=$("strip-periods"),spCtx=$("strip-ctx"),stripEl=$("strip"),curPeriod="all";
  function renderStrip(pid){
    curPeriod=pid;
    var items=pid==="all"?phil:phil.filter(function(x){return x.p===pid});
    if(spWrap){
      [].forEach.call(spWrap.querySelectorAll("button"),function(b){b.setAttribute("aria-pressed",b.dataset.pid===pid)});
    }
    if(spCtx){
      var info=periodMap[pid];
      if(info&&info.ctx){spCtx.innerHTML="<b>"+escHtml(info.label+" · "+info.dates)+" — What was happening:</b> "+escHtml(info.ctx);spCtx.hidden=false}
      else{spCtx.hidden=true}
    }
    stripEl.innerHTML=items.map(function(x){
      var bg=(periodMap[x.p]&&periodMap[x.p].bg)||"--mint";
      var dot=THEME_DOT[x.theme]||"#1F6E49";
      return '<article class="ph" style="background:var('+bg+')">'+
        '<div class="ph-top"><span class="yr">'+escHtml(x.yr)+'</span><span class="ph-theme"><i style="background:'+dot+'"></i>'+escHtml(x.theme)+'</span></div>'+
        '<h3>'+escHtml(x.name)+'</h3>'+
        '<span class="ph-role">'+escHtml(x.role)+'</span>'+
        '<span class="ph-work"><b>Key work:</b> '+escHtml(x.work)+'</span>'+
        '<p>'+escHtml(x.text)+'</p>'+
        '<div class="ph-ask"><b>Ask:</b> '+escHtml(x.ask)+'</div>'+
      '</article>';
    }).join("");
    stripEl.scrollLeft=0;
  }
  if(spWrap){
    spWrap.innerHTML=PERIODS.map(function(p){
      return '<button type="button" data-pid="'+p.id+'" aria-pressed="'+(p.id==="all"?"true":"false")+'">'+escHtml(p.label)+'</button>';
    }).join("");
    spWrap.addEventListener("click",function(e){var b=e.target.closest("button[data-pid]");if(b)renderStrip(b.dataset.pid)});
  }
  renderStrip("all");

  /* ---------- toolkit deep-link helper ---------- */
  [].forEach.call(document.querySelectorAll("[data-open-tab]"),function(a){
    a.addEventListener("click",function(){
      var btn=$(a.dataset.openTab);
      if(btn)btn.click();
    });
  });

  /* ---------- ethics quiz ---------- */
  var views=[["Mechanistic","Nature is a machine with no value of its own."],["Strict anthropocentric","Only humans matter morally. Nature is a resource."],["Weak anthropocentric","Humans come first, but we protect nature for future generations."],["Humanist ecocentric","Nature has its own value. We need deep reform."],["Strict ecocentric","The whole ecosystem matters more than any one species, including us."]];
  var qs=[
    ["A rare plant grows where a hospital is planned. What should happen?",["Build. A plant is just matter.","Build. People’s health comes first.","Build, but replant the species elsewhere.","Find another site. The plant has a right to exist.","No building. The ecosystem comes first."]],
    ["Why protect a river?",["There is no reason unless it is useful.","Because people need clean water.","Because our grandchildren will need it.","Because the river has value of its own.","Because people are only one part of the river’s living system."]],
    ["Eating meat is…",["Not a moral question at all.","Fine. Animals exist for us.","Fine, if it is done sustainably.","Hard to justify where alternatives exist.","Only acceptable as part of a natural food web."]]
  ];
  var sp=$("spectrum"),qz=$("quiz"),bal=$("balance"),qi=0,total=0;
  sp.innerHTML=views.map(function(v){return "<div><b>"+v[0]+".</b> "+v[1]+"</div>"}).join("");
  function tilt(avg){bal.style.setProperty("--tilt",((avg-2)*7)+"deg")}
  function renderQ(){
    if(qi>=qs.length){var pos=Math.round(total/qs.length);[].forEach.call(sp.children,function(d,i){d.classList.toggle("hit",i===pos)});
      qz.innerHTML='<span class="progress">Your result</span><p class="qt">You sit closest to the '+views[pos][0].toLowerCase()+' view.</p><p style="color:var(--muted)">There is no right answer. Compare with someone else and ask why you differ.</p><div><button class="btn" id="again">Start again</button></div>';
      $("again").onclick=function(){qi=0;total=0;tilt(2);[].forEach.call(sp.children,function(d){d.classList.remove("hit")});renderQ()};return}
    var q=qs[qi],order=[0,1,2,3,4].sort(function(){return Math.random()-.5});
    qz.innerHTML='<span class="progress">Question '+(qi+1)+' of '+qs.length+'</span><p class="qt">'+q[0]+'</p><div class="opts">'+order.map(function(i){return '<button type="button" data-v="'+i+'">'+q[1][i]+'</button>'}).join("")+'</div>';
    qz.querySelector(".opts").onclick=function(e){var b=e.target.closest("button");if(!b)return;total+=+b.dataset.v;qi++;tilt(total/qi);renderQ()};
  }
  renderQ();

  /* ---------- tabu ---------- */
  var cards=[["Sustainability",["Green","Future","Environment","Resources","Last"]],["Deep ecology",["Næss","Nature","Value","Shallow","Deep"]],["Anthropocentrism",["Human","Centre","Man","Nature","Value"]],["Carbon footprint",["CO₂","Foot","Emissions","Travel","Climate"]],["Biodiversity",["Species","Life","Variety","Animals","Plants"]],["Stoicism",["Seneca","Calm","Emotion","Greek","Virtue"]],["Climate justice",["Fair","Poor","Rich","Countries","Law"]],["Minimalism",["Less","Things","Simple","Buy","Own"]],["Land ethic",["Leopold","Soil","Community","Farm","Moral"]],["Rights of nature",["River","Court","Law","Person","Legal"]]];
  var ci=0,score=0,tc=$("tcard"),tcols=["--lilac","--butter","--rose","--sky","--peach"];
  function showCard(){$("tabu-target").textContent=cards[ci][0];$("tabu-forbid").innerHTML=cards[ci][1].map(function(w){return "<li>"+w+"</li>"}).join("");tc.style.background="var("+tcols[ci%tcols.length]+")"}
  function nextCard(){ci=(ci+1)%cards.length;if(!motionOK){showCard();return}tc.classList.remove("flip");void tc.offsetWidth;tc.classList.add("flip");setTimeout(showCard,220)}
  $("tabu-next").onclick=nextCard;
  $("tabu-score").onclick=function(){score++;$("score").textContent=score;nextCard()};
  showCard();

  /* ---------- copy email ---------- */
  $("copy").addEventListener("click",function(){var el=$("mail"),btn=this;function sel(){getSelection().selectAllChildren(el)}
    try{navigator.clipboard.writeText(el.textContent).then(function(){btn.textContent="Copied";setTimeout(function(){btn.textContent="Copy"},1500)},sel)}catch(e){sel()}});
})();
