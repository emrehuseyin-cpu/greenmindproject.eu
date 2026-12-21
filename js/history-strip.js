/* History of Environmental Philosophy Strip: panel lightbox (click or Enter to enlarge, arrows to move, Esc to close) */
(function () {
  "use strict";
  var $ = function (id) { return document.getElementById(id); };
  var btns = [].slice.call(document.querySelectorAll(".hs-open"));
  var lb = $("lightbox"), img = $("lb-img"), cap = $("lb-cap"), cur = 0, back = null;
  if (!btns.length || !lb) return;
  var items = btns.map(function (b) {
    var i = b.querySelector("img"), fc = b.closest("figure").querySelector("figcaption b");
    return { src: i.getAttribute("src"), alt: i.alt, title: fc ? fc.textContent : "" };
  });
  function show(i) {
    cur = (i + items.length) % items.length;
    img.src = items[cur].src; img.alt = items[cur].alt;
    cap.textContent = items[cur].title + " (" + (cur + 1) + "/" + items.length + ")";
    if (lb.hidden) { back = document.activeElement; lb.hidden = false; document.body.style.overflow = "hidden"; $("lb-close").focus(); }
  }
  function close() {
    if (lb.hidden) return;
    lb.hidden = true; document.body.style.overflow = "";
    if (back && back.focus) back.focus();
  }
  btns.forEach(function (b) { b.addEventListener("click", function () { show(+b.dataset.idx); }); });
  $("lb-prev").addEventListener("click", function () { show(cur - 1); });
  $("lb-next").addEventListener("click", function () { show(cur + 1); });
  $("lb-close").addEventListener("click", close);
  lb.addEventListener("click", function (e) { if (e.target === lb) close(); });
  document.addEventListener("keydown", function (e) {
    if (lb.hidden) return;
    if (e.key === "Escape") { e.preventDefault(); close(); }
    else if (e.key === "ArrowLeft") show(cur - 1);
    else if (e.key === "ArrowRight") show(cur + 1);
    else if (e.key === "Tab") {
      var f = [].slice.call(lb.querySelectorAll("button")), k = f.indexOf(document.activeElement);
      e.preventDefault(); f[(k + (e.shiftKey ? -1 : 1) + f.length) % f.length].focus();
    }
  });
})();
