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

  var svg = $("[data-tafel]");
  svg.innerHTML = '<defs><linearGradient id="hout" x2="0" y2="1"><stop offset="0" stop-color="#b57a48"/><stop offset=".5" stop-color="#a26a3b"/><stop offset="1" stop-color="#8d5a30"/></linearGradient><radialGradient id="bord"><stop offset=".55" stop-color="#fbf8f1"/><stop offset=".62" stop-color="#e4ddcf"/><stop offset=".7" stop-color="#fdfbf6"/><stop offset="1" stop-color="#efe8da"/></radialGradient><radialGradient id="vl" cx=".4" cy=".35"><stop offset="0" stop-color="#dc5a4c"/><stop offset="1" stop-color="#a92a26"/></radialGradient><filter id="sch" x="-20%" y="-20%" width="140%" height="150%"><feDropShadow dx="0" dy="7" stdDeviation="7" flood-color="#000" flood-opacity=".38"/></filter>' +
    '<g id="m-steak"><path d="M-30 4c0-20 16-28 34-26 18 2 26 12 24 24-2 11-10 12-13 19-4 9-14 11-24 8C-24 25-30 16-30 4Z" fill="url(#vl)" stroke="#f3d9c6" stroke-width="5"/><path d="M-14 2c6-8 14-8 20-4M-8 14c6-4 12-3 16 0" stroke="#f3c9b6" stroke-width="2.4" fill="none" stroke-linecap="round"/></g>' +
    '<g id="m-worst"><path d="M-26 8C-12-10 12-10 26 8" stroke="#8e3a2a" stroke-width="17" stroke-linecap="round" fill="none"/><path d="M-26 7C-12-11 12-11 26 7" stroke="#c4684f" stroke-width="12" stroke-linecap="round" fill="none"/><path d="M-20 1C-9-9 6-10 16-3" stroke="#e8a48c" stroke-width="2.6" stroke-linecap="round" fill="none"/></g>' +
    '<g id="m-burger"><circle r="21" fill="#9e3a2e"/><circle r="17" fill="#bb4e3e"/><path d="M-12-8h24M-15 0h30M-12 8h24" stroke="#8a2f25" stroke-width="2.6" stroke-linecap="round"/></g>' +
    '<g id="m-kip"><path d="M-28 6C-26-14-4-20 14-14c12 4 18 12 12 20C16 18-10 22-22 16c-4-2-6-6-6-10Z" fill="#efc3a4" stroke="#dda37f" stroke-width="2.5"/><path d="M-14 2C-4-6 8-6 16-2" stroke="#fae0cc" stroke-width="3" fill="none" stroke-linecap="round"/></g>' +
    '<g id="m-stok"><path d="M-42 0h84" stroke="#d9b57c" stroke-width="3.4" stroke-linecap="round"/><g stroke="rgba(0,0,0,.18)"><rect x="-30" y="-9" width="15" height="18" rx="4" fill="#b63a30"/><rect x="-14" y="-10" width="8" height="20" rx="3" fill="#f3e6c5"/><rect x="-5" y="-9" width="15" height="18" rx="4" fill="#c24a3c"/><rect x="11" y="-10" width="8" height="20" rx="3" fill="#d8502e"/><rect x="20" y="-9" width="13" height="18" rx="4" fill="#b63a30"/></g></g>' +
    '<g id="m-blok"><g stroke="rgba(80,10,5,.35)"><rect x="-22" y="-14" width="19" height="17" rx="4" fill="#c4473a"/><rect x="0" y="-17" width="18" height="18" rx="4" fill="#d25d4c"/><rect x="-13" y="3" width="19" height="16" rx="4" fill="#b13730"/><rect x="8" y="2" width="16" height="16" rx="4" fill="#efc3a4"/></g></g>' +
    '<g id="m-rol"><rect x="-66" y="-35" width="132" height="70" rx="33" fill="#8b4326"/><rect x="-62" y="-32" width="124" height="54" rx="27" fill="#a9552f"/><path d="M-42-33v66M-21-35v70M0-35v70M21-35v70M42-33v66M-62 0H62" stroke="#f1e2c6" stroke-width="2.6"/><path d="M-50-16C-20-26 20-26 48-18" stroke="#d38a5c" stroke-width="5" stroke-linecap="round" fill="none"/></g></defs>' +
    '<g data-alles style="transition:transform .7s cubic-bezier(.3,.9,.3,1)"><g data-stoelen></g><rect class="blad" data-blad y="-150" height="300" rx="26" fill="url(#hout)" filter="url(#sch)"/><g data-nerf stroke="#7b4c27" stroke-opacity=".45" stroke-width="1.6"></g><rect class="blad" data-papier y="-46" height="92" rx="4" fill="#f4ead6"/><g data-vlees></g><g data-borden></g></g>';
  var A = $("[data-alles]"), blad = $("[data-blad]"), papier = $("[data-papier]"), G = { s: $("[data-stoelen]"), b: $("[data-borden]"), v: $("[data-vlees]") }, pot = { s: [], b: [], v: [] };
  function stuk(soort, i, html, plek, aan) {
    var g = pot[soort][i], nieuw = !g; if (nieuw) { g = pot[soort][i] = document.createElementNS(NS, "g"); g.setAttribute("class", "s"); g.style.transform = plek + " scale(.2)"; g.style.opacity = 0; G[soort].appendChild(g); g.getBoundingClientRect(); }
    if (g.dataset.h !== html) { g.innerHTML = html; g.dataset.h = html; } g.style.transform = plek + (aan ? "" : " scale(.2)"); g.style.opacity = aan ? 1 : 0;
  }
  function dek() {
    var n = v + k, kop = n >= 5 ? 2 : 0, rest = n - kop, boven = Math.ceil(rest / 2), onder = rest - boven, B = Math.max(2, boven) * 104 + (kop ? 150 : 50), s = Math.min(1.3, 840 / (B + 110)), P = [], i;
    A.style.transform = "translate(450px, 280px) scale(" + s + ")"; [[blad, B], [papier, B - (kop ? 250 : 110)]].forEach(function (x) { x[0].style.x = -x[1] / 2 + "px"; x[0].style.width = x[1] + "px"; });
    var nf = ""; for (i = -3; i <= 3; i++) nf += '<path d="M' + (-B / 2 + 14) + " " + (i * 41 + 6) + "H" + (B / 2 - 14) + '"/>'; $("[data-nerf]").innerHTML = nf;
    for (i = 0; i < boven; i++) P.push([(i - (boven - 1) / 2) * 104, -98, 0]); for (i = 0; i < onder; i++) P.push([(i - (onder - 1) / 2) * 104, 98, 180]); if (kop) { P.push([-B / 2 + 54, 0, -90]); P.push([B / 2 - 54, 0, 90]); }
    for (i = 0; i < Math.max(P.length, pot.b.length); i++) {
      var p = P[i] || P[P.length - 1], aan = i < P.length, kind = i >= v, r = kind ? 27 : 35, plek = "translate(" + p[0] + "px," + p[1] + "px) rotate(" + p[2] + "deg)";
      stuk("b", i, '<circle r="' + r + '" cy="3" fill="rgba(40,15,0,.28)"/><circle r="' + r + '" fill="url(#bord)"/>' + (kind ? '<circle r="' + (r - 3) + '" fill="none" stroke="#e0a13a" stroke-width="4"/>' : "") + '<path d="M' + -(r + 9) + "-15v32M" + (r + 8) + '-15v32" stroke="#dfe3e6" stroke-width="4" stroke-linecap="round"/>', plek, aan);
      stuk("s", i, '<rect x="-34" y="' + (Math.abs(p[2]) === 90 ? -106 : -104) + '" width="68" height="48" rx="17" fill="#553725" stroke="#6d4831" stroke-width="3"/>', plek, aan);
    }
    var kilo = (v * R[wat][1] + k * R[wat][2]) / 1000, mix = { gourmet: ["steak", "worst", "kip", "burger"], barbecue: ["worst", "stok", "burger", "steak"], fondue: ["blok"], gebraad: ["rol"] }[wat], ruim = B - (kop ? 290 : 150), aantal = wat === "gebraad" ? Math.max(1, Math.min(4, Math.round(kilo / 1.6))) : Math.max(3, Math.min(Math.floor(ruim / 32), Math.round(kilo * 4)));
    for (i = 0; i < Math.max(aantal, pot.v.length); i++) { var x = aantal === 1 ? 0 : (i / (aantal - 1) - .5) * (ruim - (wat === "gebraad" ? 90 : 34)); stuk("v", i, '<use href="#m-' + mix[i % mix.length] + '"/>', "translate(" + (i < aantal ? x : 0) + "px," + (wat === "gebraad" ? 0 : i % 2 ? 20 : -20) + "px) rotate(" + (wat === "gebraad" ? 0 : [-14, 22, 8, -26, 16][i % 5]) + "deg)" + (wat === "gebraad" ? " scale(" + (aantal === 1 ? .7 + Math.min(.35, kilo / 6) : .8) + ")" : " scale(.8)"), i < aantal); }
    var t = (Math.ceil(kilo * 10) / 10).toFixed(1).replace(".", ","); $("[data-kilo]").textContent = t; $("[data-v]").textContent = v; $("[data-k]").textContent = k;
    var wie = v + (v === 1 ? " volwassene" : " volwassenen") + (k ? " en " + k + (k === 1 ? " kind" : " kinderen") : "");
    $("[data-uitleg]").textContent = "Dat is ongeveer wat je nodig hebt voor " + wie + "."; $("[data-som]").innerHTML = "<b>" + R[wat][0] + "</b> voor " + wie + ", ongeveer <b>" + t + " kg</b>.";
    return { kilo: t, wie: wie };
  }
  $(".tellers").addEventListener("click", function (e) { var b = e.target.closest("[data-t]"); if (!b) return; if (b.dataset.t === "v") v = Math.max(1, Math.min(16, v + +b.dataset.d)); else k = Math.max(0, Math.min(8, k + +b.dataset.d)); if (v + k < 2) v = 2 - k; dek(); });
  K.keuze($("[data-wat]"), function (w) { wat = w; dek(); }); dek();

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
