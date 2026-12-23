// Calorie calculator on the menu labelling page: grams x kcal per 100 g, added up and divided by portions.
(function () {
  "use strict";
  var form = document.querySelector("[data-kcal]");
  if (!form) return;
  var T = JSON.parse(form.getAttribute("data-kcal")), body = form.querySelector("tbody");
  var portions = form.querySelector("[data-portions]"), out = form.querySelector("output");
  var nf = new Intl.NumberFormat(document.documentElement.lang, { maximumFractionDigits: 1 });

  function field(type, value, label) {
    var td = document.createElement("td"), i = document.createElement("input");
    i.type = type; i.value = value; i.setAttribute("aria-label", label);
    if (type === "number") { i.min = "0"; i.step = "any"; i.setAttribute("inputmode", "decimal"); }
    td.appendChild(i);
    return td;
  }
  function row(name, grams, per100) {
    var tr = document.createElement("tr"), sum = document.createElement("td"), end = document.createElement("td"), del = document.createElement("button");
    sum.className = "kcal-sum";
    del.type = "button"; del.textContent = "\u00d7"; del.setAttribute("aria-label", T.remove);
    del.addEventListener("click", function () { tr.remove(); update(); });
    end.appendChild(del);
    [field("text", name, T.name), field("number", grams, T.grams), field("number", per100, T.per100), sum, end].forEach(function (c) { tr.appendChild(c); });
    body.appendChild(tr);
    return tr;
  }
  function num(el) { var v = parseFloat(el.value); return isFinite(v) && v > 0 ? v : 0; }
  function update() {
    var total = 0;
    body.querySelectorAll("tr").forEach(function (tr) {
      var n = tr.querySelectorAll("input[type=number]"), k = num(n[0]) * num(n[1]) / 100;
      tr.querySelector(".kcal-sum").textContent = nf.format(k);
      total += k;
    });
    out.textContent = nf.format(Math.round(total / Math.max(1, Math.floor(num(portions))))) + " kcal";
  }
  T.rows.forEach(function (r) { row(r[0], r[1], r[2]); });
  form.addEventListener("input", update);
  form.addEventListener("submit", function (e) { e.preventDefault(); });
  form.querySelector(".kcal-add").addEventListener("click", function () { row("", "", "").querySelector("input").focus(); update(); });
  update();
})();
