/* Slagerij Everaert: hoeveel vlees voor hoeveel mensen, met een tafel die meegroeit */
(function () {
  "use strict";
  var K = window.Kit, $ = K.$, $$ = K.$$, NS = "http://www.w3.org/2000/svg";

  /* laadscherm: de naald draait een volle ronde, daarna opent de wijzerplaat */
  Laad({ duur: 1650, weg: 900,
    begin: function (b) { var u = ""; for (var i = 0; i < 40; i++) u += '<path d="M150 ' + (i % 5 ? 104 : 101) + "v" + (i % 5 ? 7 : 15) + '" stroke="#17110f" stroke-width="' + (i % 5 ? 1.6 : 3.4) + '" transform="rotate(' + i * 9 + ' 150 200)"/>'; $("[data-streep]", b).innerHTML = u; },
    teken: function (v, s, b) { var q = v * v * (3 - 2 * v); $("[data-naald]", b).setAttribute("transform", "rotate(" + (q * 360 + Math.sin(s * 21) * 4 * (1 - v)) + " 150 200)"); },
    open: function (b) { var r = $("[data-naald]", b).ownerSVGElement.getBoundingClientRect(), x = r.left + r.width / 2, y = r.top + r.height * 200 / 340, a = r.width * 104 / 300, m = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y)), t0 = performance.now(); (function f(n) { var q = Math.min(1, Math.max(0, n - t0) / 760), e = q * q * (3 - 2 * q), g = a * e * .98 + (m - a) * e * e; b.style.webkitMaskImage = b.style.maskImage = "radial-gradient(circle at " + x + "px " + y + "px, transparent " + g + "px, #000 " + (g + 1.5) + "px)"; if (q < 1 && b.isConnected) requestAnimationFrame(f); })(t0); } });

  /* gram per volwassene en per kind, rauw gewogen */
  var R = { gourmet: ["Gourmet", 300, 150], barbecue: ["Barbecue", 350, 175], fondue: ["Fondue", 250, 125], gebraad: ["Gebraad", 250, 125] }, wat = "gourmet", v = 6, k = 2;
  $("[data-regels]").innerHTML = Object.keys(R).map(function (r) { return "<div><dt>" + R[r][0] + ", per volwassene</dt><dd>" + R[r][1] + " g</dd></div>"; }).join("") + "<div><dt>Kinderen</dt><dd>de helft</dd></div>";

  /* de tafel: gerenderde stukken van bovenaf, licht van linksboven. De maten zijn eenheden van de tekening, 1 op 1 met de beelden */
  var MAP = "img/t-", MAAT = { "steak-1": [92, 62], "steak-2": [92, 62], "worst-rauw": [92, 50], "worst-bruin": [92, 50], burger: [62, 62], kip: [86, 58], boutje: [86, 50], cote: [90, 92], stok: [132, 46], rund: [74, 56], kipblok: [74, 56], rol: [156, 92] };
  var MIX = { gourmet: ["steak-1", "worst-rauw", "kip", "burger", "steak-2"], barbecue: ["worst-bruin", "stok", "cote", "boutje"], fondue: ["rund", "kipblok", "rund"], gebraad: ["rol"] };
  var KLEIN = { stok: .66, cote: .6, burger: .8, rund: .78, kipblok: .78 };
  function beeld(n, b, h) { return '<image href="' + MAP + n + '.webp" x="' + -b / 2 + '" y="' + -h / 2 + '" width="' + b + '" height="' + h + '"/>'; }
  var svg = $("[data-tafel]");
  svg.innerHTML = '<defs><filter id="sch" x="-20%" y="-20%" width="140%" height="160%"><feGaussianBlur stdDeviation="13"/></filter><linearGradient id="kant" x2="0" y2="1"><stop offset="0" stop-color="#ffd9a8" stop-opacity=".75"/><stop offset=".12" stop-color="#ffd9a8" stop-opacity=".1"/><stop offset=".85" stop-color="#1a0d05" stop-opacity=".25"/><stop offset="1" stop-color="#1a0d05" stop-opacity=".8"/></linearGradient>' +
    '<clipPath id="kb"><rect class="blad" data-blad y="-150" height="300" rx="9"/></clipPath><clipPath id="kp"><rect class="blad" data-papier y="-45" height="90" rx="1"/></clipPath></defs>' +
    '<g data-alles><g data-stoelen></g><rect class="blad" data-blad y="-136" height="306" rx="14" fill="#000" fill-opacity=".62" filter="url(#sch)"/><image href="' + MAP + 'blad.webp" x="-550" y="-150" width="1100" height="300" preserveAspectRatio="none" clip-path="url(#kb)"/><rect class="blad" data-blad y="-150" height="300" rx="9" fill="none" stroke="url(#kant)" stroke-width="2.4"/>' +
    '<rect class="blad" data-papier y="-43.5" height="91" rx="2" fill="#2a1304" fill-opacity=".42"/><image href="' + MAP + 'papier.webp" x="-500" y="-46" width="1000" height="92" preserveAspectRatio="none" clip-path="url(#kp)"/><g data-borden></g><g data-vlees></g></g>';
  var A = $("[data-alles]"), bladen = $$("[data-blad]"), papieren = $$("[data-papier]"), G = { s: $("[data-stoelen]"), b: $("[data-borden]"), v: $("[data-vlees]") }, pot = { s: {}, b: {}, v: {} };
  function stuk(soort, i, html, plek) {
    var g = pot[soort][i];
    if (!g) { g = pot[soort][i] = document.createElementNS(NS, "g"); g.setAttribute("class", "s"); g.style.transform = plek + " scale(.6)"; g.style.opacity = 0; G[soort].appendChild(g); g.getBoundingClientRect(); }
    if (g.dataset.h !== html) { g.innerHTML = html; g.dataset.h = html; }
    g.dataset.plek = plek; g.dataset.nu = "1"; g.style.transform = plek; g.style.opacity = 1;
  }
  function ruimop() {
    ["s", "b", "v"].forEach(function (q) { Object.keys(pot[q]).forEach(function (i) { var g = pot[q][i]; if (g.dataset.nu !== "1") { g.style.transform = g.dataset.plek + " scale(.6)"; g.style.opacity = 0; } g.dataset.nu = ""; }); });
  }
  function breed(lijst, w) { lijst.forEach(function (r) { r.style.x = -w / 2 + "px"; r.style.width = w + "px"; }); }
  function dek() {
    var n = v + k, kop = n >= 5 ? 2 : 0, rest = n - kop, boven = Math.ceil(rest / 2), onder = rest - boven, B = Math.max(2, boven) * 104 + (kop ? 150 : 50), s = Math.min(1.28, 870 / (B + (kop ? 140 : 40))), P = [], i;
    A.style.transform = "translate(450px, 280px) scale(" + s + ")"; breed(bladen, B); breed(papieren, B - (kop ? 236 : 70));
    /* kant: 0 onder, 1 rechts, 2 boven, 3 links; elke kant heeft een eigen beeld, zo blijft het licht kloppen */
    for (i = 0; i < boven; i++) P.push(["t" + i, (i - (boven - 1) / 2) * 104, -100, 2]);
    for (i = 0; i < onder; i++) P.push(["o" + i, (i - (onder - 1) / 2) * 104, 100, 0]);
    if (kop) { P.push(["l", -B / 2 + 52, 0, 3]); P.push(["r", B / 2 - 52, 0, 1]); }
    P.forEach(function (p, i) {
      var zij = p[3] % 2, d = p[3] < 2 ? 1 : -1;
      stuk("b", p[0], beeld("bord-" + (i >= v ? "k" : "v") + p[3], 160, 160), "translate(" + p[1] + "px," + p[2] + "px)");
      stuk("s", p[0], beeld("stoel-" + p[3], 160, 160), "translate(" + (zij ? d * (B / 2 + 17) : p[1]) + "px," + (zij ? 0 : d * 167) + "px)");
    });
    var kilo = (v * R[wat][1] + k * R[wat][2]) / 1000, mix = MIX[wat], rol = wat === "gebraad", ruim = B - (kop ? 262 : 100), aantal = rol ? Math.max(1, Math.min(Math.floor((ruim + 30) / 150), Math.round(kilo / 1.2))) : Math.max(3, Math.min(Math.floor(ruim / 30), Math.round(kilo * 4)));
    for (i = 0; i < aantal; i++) {
      var x = aantal === 1 ? 0 : rol ? ((i + .5) / aantal - .5) * (ruim + 20) : (i / (aantal - 1) - .5) * (ruim - 44), m = mix[i % mix.length], g = rol ? (aantal === 1 ? Math.min(.98, .72 + kilo / 9) : .8) : KLEIN[m] || .76;
      var rand = (B - (kop ? 236 : 70)) / 2 - MAAT[m][0] * g / 2 + 4; x = Math.max(-rand, Math.min(rand, x));
      stuk("v", i, beeld(m, MAAT[m][0], MAAT[m][1]), "translate(" + x.toFixed(1) + "px," + (rol ? 2 : i % 2 ? 21 : -21) + "px) rotate(" + (rol ? 0 : [-9, 12, 5, -16, 9][i % 5]) + "deg) scale(" + g.toFixed(3) + ")");
    }
    ruimop();
    var t = (Math.ceil(kilo * 10) / 10).toFixed(1).replace(".", ","); $("[data-kilo]").textContent = t; $("[data-v]").textContent = v; $("[data-k]").textContent = k;
    var wie = v + (v === 1 ? " volwassene" : " volwassenen") + (k ? " en " + k + (k === 1 ? " kind" : " kinderen") : "");
    $("[data-uitleg]").textContent = "Dat is ongeveer wat je nodig hebt voor " + wie + "."; $("[data-som]").innerHTML = "<b>" + R[wat][0] + "</b> voor " + wie + ", ongeveer <b>" + t + " kg</b>.";
    return { kilo: t, wie: wie };
  }
  $(".tellers").addEventListener("click", function (e) { var b = e.target.closest("[data-t]"); if (!b) return; if (b.dataset.t === "v") v = Math.max(1, Math.min(16, v + +b.dataset.d)); else k = Math.max(0, Math.min(8, k + +b.dataset.d)); if (v + k < 2) v = 2 - k; dek(); });
  K.keuze($("[data-wat]"), function (w) { wat = w; dek(); }); dek();
  /* de andere beelden alvast ophalen, zodat er niets verspringt */
  addEventListener("load", function () { setTimeout(function () { var L = Object.keys(MAAT).concat("stoel-1", "stoel-3"); for (var q = 0; q < 4; q++) L.push("bord-k" + q, "bord-v" + q); L.forEach(function (n) { new Image().src = MAP + n + ".webp"; }); }, 400); });

  /* bestelling */
  var nu = K.nu(), dagen = K.komend(14, 1).filter(function (d) { var b = K.blokken(d.dag); return b === null || b.length; }).slice(0, 6), dag = null, f = $("[data-bestel]");
  $("[data-dagen]").innerHTML = dagen.map(function (d, i) { return '<button type="button" data-w="' + i + '" aria-pressed="false">' + (d.naam === "morgen" ? "morgen" : K.dagen[d.dag]) + "<small>" + d.d + " " + K.maanden[d.m] + "</small></button>"; }).join("");
  K.keuze($("[data-dagen]"), function (w) { dag = dagen[+w]; });
  f.addEventListener("submit", function (e) {
    e.preventDefault(); var q = function (n) { return f.elements[n].value.trim(); }, mis = [], s = dek(); if (!dag) mis.push("kies een dag"); if (!q("naam")) mis.push("vul je naam in"); if (!q("gsm")) mis.push("vul je nummer in");
    $("[data-fout]").textContent = mis.length ? "Nog even: " + K.lijst(mis) + "." : ""; if (mis.length) return;
    K.bericht({ kop: "Je bestelling voor de slager", naar: "Slagerij Everaert", via: "mail", tekst: "Dag slagerij Everaert,\n\nGraag " + R[wat][0].toLowerCase() + " voor " + s.wie + ".\nIk rekende op ongeveer " + s.kilo + " kg.\n" + (q("extra") ? "\n" + q("extra") + "\n" : "") + "\nIk kom het halen op " + dag.vol + ".\n\n" + q("naam") + "\n" + q("gsm") });
  });
})();
