// Portion cost calculator on the shop-opening guides: amount x price per kg/litre/1000 pieces, plus waste,
// then the menu price that keeps ingredients at the chosen share of the net price.
(function () {
  "use strict";
  var form = document.querySelector("[data-cost]");
  if (!form) return;
  var T = JSON.parse(form.getAttribute("data-cost")), body = form.querySelector("tbody");
  var money = new Intl.NumberFormat(document.documentElement.lang, { style: "currency", currency: "TRY", maximumFractionDigits: 2 });
  var round = new Intl.NumberFormat(document.documentElement.lang, { style: "currency", currency: "TRY", maximumFractionDigits: 0 });
  function pick(n) { return form.querySelector(n); }
  function num(el) { var v = parseFloat(el.value); return isFinite(v) && v > 0 ? v : 0; }

  function field(type, value, label) {
    var td = document.createElement("td"), i = document.createElement("input");
    i.type = type; i.value = value; i.setAttribute("aria-label", label);
    if (type === "number") { i.min = "0"; i.step = "any"; i.setAttribute("inputmode", "decimal"); }
    td.appendChild(i);
    return td;
  }
  function row(name, amount, price) {
    var tr = document.createElement("tr"), sum = document.createElement("td"), end = document.createElement("td"), del = document.createElement("button");
    sum.className = "kcal-sum";
    del.type = "button"; del.textContent = "\u00d7"; del.setAttribute("aria-label", T.remove);
    del.addEventListener("click", function () { tr.remove(); update(); });
    end.appendChild(del);
    [field("text", name, T.name), field("number", amount, T.amount), field("number", price, T.price), sum, end].forEach(function (c) { tr.appendChild(c); });
    body.appendChild(tr);
    return tr;
  }
  function update() {
    var total = 0;
    body.querySelectorAll("tr").forEach(function (tr) {
      var n = tr.querySelectorAll("input[type=number]"), v = num(n[0]) * num(n[1]) / 1000;
      tr.querySelector(".kcal-sum").textContent = money.format(v);
      total += v;
    });
    total = total / (1 - Math.min(90, num(pick("[data-waste]"))) / 100);
    var share = num(pick("[data-target]")) / 100;
    pick('[data-out="cost"]').textContent = money.format(total);
    pick('[data-out="sell"]').textContent = share ? round.format(total / share * (1 + num(pick("[data-vat]")) / 100)) : "–";
  }
  T.rows.forEach(function (r) { row(r[0], r[1], r[2]); });
  form.addEventListener("input", update);
  form.addEventListener("submit", function (e) { e.preventDefault(); });
  form.querySelector(".kcal-add").addEventListener("click", function () { row("", "", "").querySelector("input").focus(); update(); });
  update();
})();
