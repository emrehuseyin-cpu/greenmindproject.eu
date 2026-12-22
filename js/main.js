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
    {id:"all",label:"All",bg:"--mint",ctx:""},
    {id:"ancient",label:"Ancient world",dates:"c. 600 BCE – 500 CE",bg:"--mint",ctx:"People live from farming in small city-states. For the first time, thinkers try to explain nature with reason, not with stories about gods. They ask: how can a person live a good life inside nature?"},
    {id:"medieval",label:"Middle Ages & Sci. Rev.",dates:"500 – 1700",bg:"--sky",ctx:"Religion shapes how people see nature: it is God’s creation. After 1500, science, trade and new machines grow fast. Nature becomes something to measure, control and use."},
    {id:"enlightenment",label:"Enlightenment",dates:"1700 – 1800",bg:"--butter",ctx:"People trust reason and science. Trade, cities and early factories grow. Thinkers argue about progress, markets, human rights, and how far nature can carry us."},
    {id:"industrial",label:"Industrial age",dates:"1800 – 1945",bg:"--peach",ctx:"Coal, factories and railways change the land. Cities grow, forests and rivers suffer. Some people fight back: they protect wild places and start the science of ecology."},
    {id:"turn",label:"Environmental turn",dates:"1960 – 1978",bg:"--lilac",ctx:"After the war, growth is fast, and so is pollution. People see poisoned rivers and dying birds. The first Earth Day (1970) and the UN meeting in Stockholm (1972) put the environment on the agenda."},
    {id:"today",label:"1979 – today",dates:"1979 – today",bg:"--rose",ctx:"Climate change, the loss of species and unfairness between rich and poor become central. The UN defines “sustainable development”, and some countries give nature legal rights."}
  ];
  var THEME_DOT={
    Origins:"#1F6E49",Harmony:"#2F9163",Hierarchy:"#2B6CB0",Mastery:"#C05621",
    Kinship:"#6B46C1",Limits:"#97750A",Rights:"#B83280"
  };
  /* Final History of Environmental Philosophy Strip (8-panel PDF, finalised at the A4 workshop, Madeira, Dec 2026).
     img: portrait from the strip, in assets/history-strip/portraits/ */
  var phil=[
    /* Panel 2 · Ancient world */
    {p:"ancient",img:"thales",yr:"c. 624 – c. 546 BCE",name:"Thales of Miletus",role:"Miletus (today Aydın, Türkiye)",theme:"Origins",text:"He asked: what is everything made of? His answer was water. He explained nature with nature, not with gods.",work:"No writings survive",ask:"Can science and respect for nature go together?"},
    {p:"ancient",img:"heraclitus",yr:"c. 535 – c. 475 BCE",name:"Heraclitus",role:"Ephesus (today near İzmir, Türkiye)",theme:"Harmony",text:"Everything changes, like a river. You never step into the same river twice. But there is an order behind the change.",work:"Fragments of “On Nature”",ask:"If nature always changes, what do we protect?"},
    {p:"ancient",img:"laozi",yr:"6th century BCE",name:"Laozi",role:"China",theme:"Harmony",text:"Follow the natural way of things, the Dao. Do not force nature. Be like water: soft, but strong. Want less.",work:"Tao Te Ching",ask:"Where do we force nature today?"},
    {p:"ancient",img:"aristotle",yr:"384 – 322 BCE",name:"Aristotle",role:"Greece",theme:"Hierarchy",text:"Everything in nature has a purpose. He put nature on a ladder: plants, then animals, then humans at the top.",work:"Politics",ask:"Is there a “top” in nature?"},
    {p:"ancient",img:"stoics",alt:"Portrait on the card for the Stoics",yr:"c. 300 BCE – 180 CE",name:"The Stoics",role:"Seneca, Marcus Aurelius · Greece and Rome",theme:"Harmony",text:"Live in harmony with nature. Change what you can, accept what you cannot, and be happy with little.",work:"Seneca, Letters · Marcus Aurelius, Meditations",ask:"Can wanting less make us happier?"},
    /* Panel 3 · Middle Ages & Scientific Revolution */
    {p:"medieval",img:"hildegard",yr:"1098 – 1179",name:"Hildegard of Bingen",role:"Germany · nun, healer",theme:"Kinship",text:"One green life-force, “greenness”, flows through plants, animals and people. We stay healthy in balance with nature.",work:"Physica",ask:"Where do you feel most alive in nature?"},
    {p:"medieval",img:"francis-of-assisi",yr:"1181/82 – 1226",name:"Francis of Assisi",role:"Italy · monk",theme:"Kinship",text:"Sun, water and animals are our brothers and sisters. All creatures are one family. He lived a very simple life.",work:"Canticle of the Creatures",ask:"What if animals were our relatives?"},
    {p:"medieval",img:"aquinas",yr:"1225 – 1274",name:"Thomas Aquinas",role:"Italy · theologian",theme:"Hierarchy",text:"Nature is good and well ordered, made by God. Humans may use it, but do not be cruel to animals.",work:"Summa Theologiae",ask:"Are we owners of nature, or caretakers?"},
    {p:"medieval",img:"bacon",yr:"1561 – 1626",name:"Francis Bacon",role:"England",theme:"Mastery",text:"Learn from experiments, not old books. Science gives humans power over nature, to make life better.",work:"Novum Organum (1620)",ask:"Is power over nature good or bad?"},
    {p:"medieval",img:"descartes",yr:"1596 – 1650",name:"René Descartes",role:"France",theme:"Mastery",text:"Mind and body are separate. Animals are like machines. Science can make us “masters” of nature.",work:"Discourse on the Method (1637)",ask:"Is a forest a machine?"},
    {p:"medieval",img:"spinoza",yr:"1632 – 1677",name:"Baruch Spinoza",role:"Netherlands",theme:"Harmony",text:"God and nature are the same. Humans are part of nature, not above it. Everything is connected.",work:"Ethics (1677)",ask:"What if we are part of nature, not its owners?"},
    /* Panel 4 · The Enlightenment */
    {p:"enlightenment",img:"rousseau",yr:"1712 – 1778",name:"Jean-Jacques Rousseau",role:"Geneva and France",theme:"Harmony",text:"People are good by nature. Money, things and society spoil them. We learn best from nature and real experience.",work:"Emile (1762)",ask:"Is “back to nature” a real answer?"},
    {p:"enlightenment",img:"smith",yr:"1723 – 1790",name:"Adam Smith",role:"Scotland · economist",theme:"Mastery",text:"Free markets and trade make countries rich. In his economy, nature is mostly land and resources.",work:"The Wealth of Nations (1776)",ask:"Can a market put a price on clean air?"},
    {p:"enlightenment",img:"kant",yr:"1724 – 1804",name:"Immanuel Kant",role:"Prussia (today Russia)",theme:"Hierarchy",text:"Only humans have moral value. Cruelty to animals is wrong because it makes us cruel people. Nature’s beauty moves us.",work:"Critique of Judgment (1790)",ask:"Do we protect nature only for ourselves?"},
    {p:"enlightenment",img:"bentham",yr:"1748 – 1832",name:"Jeremy Bentham",role:"England",theme:"Rights",text:"Do what brings the most happiness. For animals, the question is not “Can they think?” but “Can they suffer?”",work:"Principles of Morals and Legislation (1789)",ask:"Who belongs in our moral circle?"},
    {p:"enlightenment",img:"malthus",yr:"1766 – 1834",name:"Thomas Malthus",role:"England · economist",theme:"Limits",text:"The number of people grows faster than food. So growth will hit natural limits. Many people disagree with him.",work:"Essay on Population (1798)",ask:"Is the problem how many we are, or how we live?"},
    /* Panel 5 · The Industrial age */
    {p:"industrial",img:"thoreau",yr:"1817 – 1862",name:"Henry David Thoreau",role:"USA · writer",theme:"Harmony",text:"He lived two years in a small cabin in the woods. A simple life, close to wild nature, makes us free.",work:"Walden (1854)",ask:"What could you live without?"},
    {p:"industrial",img:"marx",yr:"1818 – 1883",name:"Karl Marx",role:"Germany and England",theme:"Limits",text:"Industry takes from the soil and does not give back. The same system that tires workers also tires the land.",work:"Capital (1867)",ask:"Are fairness to people and to nature the same fight?"},
    {p:"industrial",img:"haeckel",yr:"1834 – 1919",name:"Ernst Haeckel",role:"Germany · biologist",theme:"Origins",text:"He invented the word “ecology”: the study of how living things and their home are connected.",work:"General Morphology (1866)",ask:"Why do “ecology” and “economy” sound alike?"},
    {p:"industrial",img:"muir",yr:"1838 – 1914",name:"John Muir",role:"Scotland and USA",theme:"Kinship",text:"Wild places have value in themselves. He helped create national parks to protect them for ever.",work:"My First Summer in the Sierra",ask:"Should some places stay untouched?"},
    {p:"industrial",img:"leopold",yr:"1887 – 1948",name:"Aldo Leopold",role:"USA · forester",theme:"Kinship",text:"The “land ethic”: soil, water, plants and animals are part of our community. Treat them like neighbours.",work:"A Sand County Almanac (1949)",ask:"What would a land ethic mean for your town?"},
    /* Panel 6 · The environmental turn */
    {p:"turn",img:"carson",yr:"1907 – 1964",name:"Rachel Carson",role:"USA · biologist",theme:"Limits",text:"Pesticides like DDT poison birds, fish and people. What we spray on nature comes back to us. Her book woke up the world.",work:"Silent Spring (1962)",ask:"Whose warnings do we hear today?"},
    {p:"turn",img:"hardin",yr:"1915 – 2003",name:"Garrett Hardin",role:"USA · ecologist",theme:"Limits",text:"When everyone can use a shared resource freely, like fish in the sea, it gets used up.",work:"The Tragedy of the Commons (1968)",ask:"How can we share the sea and the air fairly?"},
    {p:"turn",img:"limits-to-growth",alt:"Portrait on the card for The Limits to Growth",yr:"1972",name:"The Limits to Growth",role:"Club of Rome · authors incl. Jørgen Randers",theme:"Limits",text:"Computer models showed: endless growth on a planet with limits leads to collapse.",work:"The Limits to Growth (1972)",ask:"Can growth ever be green?"},
    {p:"turn",img:"stone",yr:"1937 – 2021",name:"Christopher D. Stone",role:"USA · law professor",theme:"Rights",text:"Forests and rivers should have rights and be able to go to court, just like companies can.",work:"Should Trees Have Standing? (1972)",ask:"Should a river be able to go to court?"},
    {p:"turn",img:"naess",yr:"1912 – 2009",name:"Arne Næss",role:"Norway",theme:"Kinship",text:"Deep ecology: every living being has value in itself. Cleaning up pollution is not enough. We must change how we live.",work:"The Shallow and the Deep (1973)",ask:"Is fighting pollution enough?"},
    {p:"turn",img:"singer",yr:"born 1946",name:"Peter Singer",role:"Australia",theme:"Rights",text:"Animal suffering counts as much as human suffering. Ignoring it is unfair to other species.",work:"Animal Liberation (1975)",ask:"Does what we eat matter morally?"},
    /* Panel 7 · Sustainability & rights of nature */
    {p:"today",img:"jonas",yr:"1903 – 1993",name:"Hans Jonas",role:"Germany and USA",theme:"Limits",text:"Our technology affects the far future. So we are responsible for people who are not yet born.",work:"The Imperative of Responsibility (1979)",ask:"What do we owe future generations?"},
    {p:"today",img:"maathai",yr:"1940 – 2011",name:"Wangari Maathai",role:"Kenya · biologist",theme:"Rights",text:"She linked planting trees with women’s rights and peace. Her movement planted millions of trees in Kenya.",work:"Green Belt Movement · Nobel Peace Prize 2004",ask:"How are nature and human rights connected?"},
    {p:"today",img:"brundtland",alt:"Portrait on the card for the Brundtland Report",yr:"1987",name:"Brundtland Report",role:"UN commission led by Gro Harlem Brundtland",theme:"Limits",text:"Sustainable development: meet our needs today without taking away what future generations will need.",work:"Our Common Future (1987)",ask:"Is “sustainable growth” possible?"},
    {p:"today",img:"nash",yr:"born 1939",name:"Roderick Nash",role:"USA · historian",theme:"Rights",text:"Rights have grown over history: first some people, then all people, then animals. Nature is the next step.",work:"The Rights of Nature (1989)",ask:"Will rights for nature seem normal one day?"},
    {p:"today",img:"plumwood",yr:"1939 – 2008",name:"Val Plumwood",role:"Australia",theme:"Kinship",text:"Thinking in pairs like man/woman or human/nature leads to domination. We are inside nature, not outside it.",work:"Feminism and the Mastery of Nature (1993)",ask:"Which “either–or” ideas shape how we see nature?"}
  ];
  PERIODS[0].label="All ("+phil.length+")";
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
        (x.img?'<img class="ph-img" src="assets/history-strip/portraits/'+x.img+'.webp" alt="'+escHtml(x.alt||("Portrait of "+x.name))+'" width="360" height="348" loading="lazy" decoding="async">':'')+
        '<div class="ph-top"><span class="yr">'+escHtml(x.yr)+'</span><span class="ph-theme"><i style="background:'+dot+'"></i>'+escHtml(x.theme)+'</span></div>'+
        '<h3>'+escHtml(x.name)+'</h3>'+
        '<span class="ph-role">'+escHtml(x.role)+'</span>'+
        '<span class="ph-work"><b>Read:</b> <i>'+escHtml(x.work)+'</i></span>'+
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
