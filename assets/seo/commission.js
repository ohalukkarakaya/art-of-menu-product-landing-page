// Delivery platform commission calculator (Turkish page). The commission base is the order total minus the discount the
// restaurant pays for, as the Ministry of Trade's April 2026 notice sets out. VAT on the commission is deductible.
(function () {
  "use strict";
  var form = document.querySelector("[data-commission]");
  if (!form) return;
  var money = new Intl.NumberFormat("tr", { style: "currency", currency: "TRY", maximumFractionDigits: 2 });
  var round = new Intl.NumberFormat("tr", { style: "currency", currency: "TRY", maximumFractionDigits: 0 });
  function val(k) { var v = parseFloat(form.querySelector('[data-in="' + k + '"]').value); return isFinite(v) && v > 0 ? v : 0; }
  function out(k, t) { form.querySelector('[data-out="' + k + '"]').textContent = t; }
  function update() {
    var order = val("order"), discount = Math.min(order, val("discount")), rate = val("rate") / 100, vat = 1 + val("vat") / 100;
    var base = order - discount, fee = base * rate, extra = val("courier") + val("pack");
    var atTable = order / vat - val("food"), left = base / vat - fee - extra - val("food"), room = 1 / vat - rate;
    out("cut", money.format(fee * (1 + val("feeVat") / 100)));
    out("paid", money.format(base - fee * (1 + val("feeVat") / 100)));
    out("left", money.format(left));
    out("table", money.format(atTable));
    out("equal", order && room > 0 ? round.format(discount + (order / vat + extra) / room) : "\u2013");
  }
  form.addEventListener("input", update);
  form.addEventListener("submit", function (e) { e.preventDefault(); });
  update();
})();
