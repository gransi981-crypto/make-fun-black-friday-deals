// DealBeacon app logic: plain classic script, no modules, no network.
// Reads DEALS / COMPARE / VERDICTS / CHECKED_ON from deals.js, renders the
// list, filters it, and renders one deal per hash route (#/deal/<id>).

(function () {
  "use strict";

  var CATEGORY_LETTER = {
    "Audio": "A", "TV": "T", "Computing": "C", "Kitchen": "K",
    "Smart Home": "S", "Gaming": "G", "Wearables": "W", "Home": "H"
  };

  function money(n) {
    return "$" + n.toFixed(2).replace(/\.00$/, "");
  }
  function pctOff(d) {
    return Math.round((1 - d.price / d.usual) * 100);
  }
  function saved(d) {
    return d.usual - d.price;
  }
  function esc(s) {
    return String(s)
      .replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;").replace(/'/g, "&#39;");
  }
  function tileClass(category) {
    return "tile tile-" + category.toLowerCase().replace(/[^a-z]+/g, "-");
  }
  function storeLinkLabel(d) {
    return d.linkKind === "search" ? "Find it on " + d.store : "View at " + d.store;
  }

  // ---- stats ----

  function renderStats() {
    var lows = DEALS.filter(function (d) { return d.verdict === "new-low"; }).length;
    var total = DEALS.reduce(function (sum, d) { return sum + saved(d); }, 0);
    var stores = {};
    DEALS.forEach(function (d) { stores[d.store] = true; });
    var html = ""
      + "<div class=\"stat\"><b>" + DEALS.length + "</b><span>verified deals</span></div>"
      + "<div class=\"stat\"><b>" + lows + "</b><span>at a new all-time low</span></div>"
      + "<div class=\"stat\"><b>" + money(total) + "</b><span>total savings if you bought one of each</span></div>"
      + "<div class=\"stat\"><b>" + Object.keys(stores).length + "</b><span>stores: " + esc(Object.keys(stores).join(", ")) + "</span></div>";
    document.getElementById("stats").innerHTML = html;
  }

  // ---- controls ----

  function fillSelect(id, values, allLabel) {
    var el = document.getElementById(id);
    var html = "<option value=\"\">" + esc(allLabel) + "</option>";
    values.forEach(function (v) {
      html += "<option value=\"" + esc(v) + "\">" + esc(v) + "</option>";
    });
    el.innerHTML = html;
  }

  function initControls() {
    var cats = [], stores = [];
    DEALS.forEach(function (d) {
      if (cats.indexOf(d.category) < 0) cats.push(d.category);
      if (stores.indexOf(d.store) < 0) stores.push(d.store);
    });
    cats.sort();
    stores.sort();
    fillSelect("category", cats, "All categories");
    fillSelect("store", stores, "All stores");
    ["q", "category", "store", "mindisc", "verdict", "sort"].forEach(function (id) {
      // Control changes re-render the list only: the hash's starting filters
      // apply on load / hash change, never over the shopper's own choices.
      document.getElementById(id).addEventListener("input", renderList);
      document.getElementById(id).addEventListener("change", renderList);
    });
  }

  function currentFilters() {
    return {
      q: document.getElementById("q").value.trim().toLowerCase(),
      category: document.getElementById("category").value,
      store: document.getElementById("store").value,
      mindisc: Number(document.getElementById("mindisc").value || 0),
      verdict: document.getElementById("verdict").value,
      sort: document.getElementById("sort").value
    };
  }

  function applyFilters(list, f) {
    var out = list.filter(function (d) {
      if (f.category && d.category !== f.category) return false;
      if (f.store && d.store !== f.store) return false;
      if (f.verdict && d.verdict !== f.verdict) return false;
      if (pctOff(d) < f.mindisc) return false;
      if (f.q) {
        var hay = (d.name + " " + d.detail + " " + d.category + " " + d.store).toLowerCase();
        if (hay.indexOf(f.q) < 0) return false;
      }
      return true;
    });
    var by = {
      "pct": function (a, b) { return pctOff(b) - pctOff(a) || saved(b) - saved(a); },
      "saved": function (a, b) { return saved(b) - saved(a); },
      "low": function (a, b) { return a.price - b.price; },
      "high": function (a, b) { return b.price - a.price; }
    }[f.sort] || function () { return 0; };
    out.sort(by);
    return out;
  }

  // ---- list rendering ----

  function cardHtml(d) {
    var v = VERDICTS[d.verdict];
    var letter = CATEGORY_LETTER[d.category] || d.name.charAt(0);
    return "<article class=\"card\">"
      + "<div class=\"card-top\">"
      + "<span class=\"" + tileClass(d.category) + "\" aria-hidden=\"true\">" + esc(letter) + "</span>"
      + "<div><h3><a href=\"#/deal/" + esc(d.id) + "\">" + esc(d.name) + "</a></h3>"
      + "<div class=\"meta\">" + esc(d.store) + " &middot; " + esc(d.category) + "</div></div>"
      + "</div>"
      + "<p class=\"detail\">" + esc(d.detail) + "</p>"
      + "<div class=\"price-row\"><span class=\"price\">" + money(d.price) + "</span>"
      + "<span class=\"usual\">" + money(d.usual) + "</span>"
      + "<span class=\"pct\">-" + pctOff(d) + "%</span>"
      + "<span class=\"save\">Save " + money(saved(d)) + "</span></div>"
      + "<div class=\"verdict-line\"><span class=\"badge v-" + d.verdict + "\">" + esc(v.label) + "</span>"
      + "<span class=\"verdict-hint\">" + esc(v.hint) + "</span></div>"
      + "<p class=\"evidence\"><b>Why we believe it:</b> " + esc(d.evidence) + "</p>"
      + (d.note ? "<p class=\"note\">" + esc(d.note) + "</p>" : "")
      + "<p class=\"checked\">Checked " + esc(CHECKED_ON) + (d.linkKind === "search" ? " &middot; link opens the store&rsquo;s search for this exact model" : "") + "</p>"
      + "<div class=\"card-actions\">"
      + "<a class=\"btn\" href=\"" + esc(d.url) + "\" target=\"_blank\" rel=\"noopener\">" + esc(storeLinkLabel(d)) + " &rarr;</a>"
      + "<a class=\"btn btn-ghost\" href=\"#/deal/" + esc(d.id) + "\">Details</a>"
      + "</div>"
      + "</article>";
  }

  function renderList() {
    var f = currentFilters();
    var list = applyFilters(DEALS, f);
    var count = document.getElementById("count");
    count.textContent = list.length === DEALS.length
      ? "Showing all " + DEALS.length + " verified deals."
      : "Showing " + list.length + " of " + DEALS.length + " deals.";
    var view = document.getElementById("view");
    if (list.length === 0) {
      view.innerHTML = "<div class=\"empty\"><p><strong>No deals match.</strong></p><p>Try clearing the search or loosening a filter — every deal we verified is listed above the filters.</p></div>";
      return;
    }
    view.innerHTML = "<div class=\"grid\">" + list.map(cardHtml).join("") + "</div>";
  }

  // ---- detail rendering ----

  function compareHtml(d) {
    if (!d.group || !COMPARE[d.group]) return "";
    var rows = COMPARE[d.group].slice().sort(function (a, b) { return a.price - b.price; });
    var best = rows[0].price;
    var html = "<div class=\"compare\"><h4>Same product at other stores</h4><table>"
      + "<tr><th>Store</th><th>Price</th><th></th></tr>";
    rows.forEach(function (r) {
      html += "<tr><td>" + esc(r.store) + "</td>"
        + "<td class=\"" + (r.price === best ? "best" : "") + "\">" + money(r.price) + (r.price === best ? " — cheapest" : "") + "</td>"
        + "<td><a href=\"" + esc(r.url) + "\" target=\"_blank\" rel=\"noopener\">"
        + (r.linkKind === "search" ? "Find it" : "View") + " at " + esc(r.store) + " &rarr;</a></td></tr>";
    });
    return html + "</table></div>";
  }

  function renderDetail(id) {
    var d = null;
    DEALS.forEach(function (x) { if (x.id === id) d = x; });
    var view = document.getElementById("view");
    if (!d) {
      view.innerHTML = "<p><a class=\"back\" href=\"#/\">&larr; Back to all deals</a></p>"
        + "<div class=\"empty\"><p><strong>That deal isn&rsquo;t here.</strong></p><p>It may have been dropped because we couldn&rsquo;t verify it.</p></div>";
      return;
    }
    var v = VERDICTS[d.verdict];
    view.innerHTML = "<p><a class=\"back\" href=\"#/\">&larr; Back to all deals</a></p>"
      + "<article class=\"detail-card\">"
      + "<div class=\"verdict-line\"><span class=\"badge v-" + d.verdict + "\">" + esc(v.label) + "</span>"
      + "<span class=\"verdict-hint\">" + esc(v.hint) + "</span></div>"
      + "<h2>" + esc(d.name) + "</h2>"
      + "<p class=\"detail\">" + esc(d.detail) + "</p>"
      + "<div class=\"price-row\"><span class=\"price\">" + money(d.price) + "</span>"
      + "<span class=\"usual\">" + money(d.usual) + "</span>"
      + "<span class=\"pct\">-" + pctOff(d) + "%</span>"
      + "<span class=\"save\">Save " + money(saved(d)) + "</span></div>"
      + "<div class=\"detail-grid\">"
      + "<div><h4>Store</h4><p>" + esc(d.store) + " &middot; " + esc(d.category) + "</p></div>"
      + "<div><h4>Checked</h4><p>" + esc(CHECKED_ON) + "</p></div>"
      + "<div><h4>Why we believe it</h4><p>" + esc(d.evidence) + "</p></div>"
      + "<div><h4>Before you buy</h4><p>" + (d.note ? esc(d.note) : "No catch we found. Prices move during Black Friday week — confirm the price on the store page.") + "</p></div>"
      + "</div>"
      + compareHtml(d)
      + "<div class=\"card-actions\" style=\"margin-top:18px\">"
      + "<a class=\"btn\" href=\"" + esc(d.url) + "\" target=\"_blank\" rel=\"noopener\">" + esc(storeLinkLabel(d)) + " &rarr;</a>"
      + "</div>"
      + (d.linkKind === "search" ? "<p class=\"checked\" style=\"margin-top:10px\">This link opens the store&rsquo;s own search for this exact model: no deal source published a direct listing ID for it, so we link the search rather than guess a product URL.</p>" : "")
      + "</article>";
    window.scrollTo(0, 0);
  }

  // ---- routing ----

  // A list link may carry starting filters, e.g. #/?verdict=new-low&sort=saved:
  // shareable filtered views, and how the new-lows screenshot is taken.
  function applyHashFilters() {
    var hash = window.location.hash || "";
    if (hash.indexOf("#/?") !== 0) return;
    var params = new URLSearchParams(hash.slice(3));
    ["category", "store", "mindisc", "verdict", "sort"].forEach(function (id) {
      var v = params.get(id);
      if (v !== null) document.getElementById(id).value = v;
    });
    var q = params.get("q");
    if (q !== null) document.getElementById("q").value = q;
  }

  function render() {
    var hash = window.location.hash || "#/";
    var m = /^#\/deal\/([a-z0-9-]+)$/.exec(hash);
    // A deal page is a focused view: hide the summary and filters so the
    // deal itself, its evidence and its store link fill the screen.
    document.body.classList.toggle("detail-mode", !!m);
    if (m) { renderDetail(m[1]); return; }
    applyHashFilters();
    renderList();
  }

  window.addEventListener("hashchange", render);
  renderStats();
  initControls();
  render();
})();
