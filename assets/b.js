/* Design B: shared behaviour for every page */
(function () {
  var $ = function (q, el) { return (el || document).querySelector(q); };
  var $$ = function (q, el) { return [].slice.call((el || document).querySelectorAll(q)); };
  function store(k, v) { try { if (v === undefined) return localStorage.getItem(k); localStorage.setItem(k, v); } catch (e) {} }

  function toast(msg) {
    var t = document.createElement("div"); t.className = "toast"; t.setAttribute("role", "status"); t.textContent = msg;
    document.body.appendChild(t); setTimeout(function () { t.remove(); }, 2600);
  }

  // Dialogs: open, close with Cancel, Esc or a click outside
  function closeAll() { $$(".modal").forEach(function (m) { m.hidden = true; }); }
  $$("[data-open]").forEach(function (a) {
    a.addEventListener("click", function (e) {
      e.preventDefault(); var m = document.getElementById(a.dataset.open); m.hidden = false;
      var f = $(".pick, a.btn, button", m); if (f) f.focus();
    });
  });
  $$("[data-close]").forEach(function (b) { b.addEventListener("click", function (e) { e.preventDefault(); closeAll(); }); });
  $$(".modal").forEach(function (m) { m.addEventListener("click", function (e) { if (e.target === m) closeAll(); }); });

  // Show / hide sections
  $$("[data-toggle]").forEach(function (b) {
    var el = document.getElementById(b.dataset.toggle), label = b.textContent;
    b.addEventListener("click", function () { el.hidden = !el.hidden; b.textContent = el.hidden ? label : "Hide the list"; });
  });

  // Small confirmations
  $$("[data-toast]").forEach(function (a) {
    a.addEventListener("click", function (e) { e.preventDefault(); toast(a.dataset.toast); a.textContent = "Reminder sent"; a.classList.add("busy"); a.classList.remove("busy"); a.style.pointerEvents = "none"; a.style.opacity = ".6"; });
  });

  // Immediate pressed / loading feedback on links that change page
  document.addEventListener("click", function (e) {
    var a = e.target.closest && e.target.closest("a[href]");
    if (!a || e.defaultPrevented || a.classList.contains("locked")) return;
    var h = a.getAttribute("href");
    if (!h || h.charAt(0) === "#" || h.indexOf("javascript:") === 0) return;
    a.classList.add("busy");
  });
  window.addEventListener("pageshow", function () { $$("a.busy").forEach(function (a) { a.classList.remove("busy"); }); });


  // Help side panel: opens over the current page so the user stays where they are
  var helpHtml = window.LL_HELP && window.LL_HELP[document.body.dataset.role];
  var lastFocus = null;
  function openHelp(section) {
    if (!helpHtml) return;
    var d = $("#helpdrawer");
    if (!d) {
      d = document.createElement("div"); d.className = "drawer"; d.id = "helpdrawer";
      d.innerHTML = '<div class="panel" role="dialog" aria-modal="true" aria-label="Help and accessibility"><button class="x" aria-label="Close help" data-close-help>×</button>' + helpHtml + '</div>';
      document.body.appendChild(d);
      d.addEventListener("click", function (e) { if (e.target === d || e.target.closest("[data-close-help]")) closeHelp(); });
    }
    lastFocus = document.activeElement; d.hidden = false;
    var target = section && d.querySelector("#" + section);
    if (target) { target.scrollIntoView(); var det = target.querySelector("details"); if (det) det.open = true; }
    d.querySelector(".x").focus();
  }
  function closeHelp() { var d = $("#helpdrawer"); if (d && !d.hidden) { d.hidden = true; if (lastFocus) lastFocus.focus(); } }
  $$("[data-help]").forEach(function (a) { a.addEventListener("click", function (e) { e.preventDefault(); openHelp(a.dataset.help); }); });

  // Teacher dashboard search and filters
  var table = $("table[data-filterable]");
  if (table) {
    var input = $("[data-filter-input]"), stage = "", rows = $$("tr", table).slice(1);
    var empty = document.createElement("div"); empty.className = "empty small"; empty.textContent = "No students match. Try another name or filter."; empty.hidden = true;
    table.after(empty);
    function run() {
      var q = (input.value || "").toLowerCase().trim(), shown = 0;
      rows.forEach(function (r) {
        var t = r.textContent.toLowerCase(), ok = (!q || t.indexOf(q) > -1) && (!stage || r.textContent.indexOf(stage) > -1);
        r.classList.toggle("hide", !ok); if (ok) shown++;
      });
      empty.hidden = shown > 0;
    }
    input.addEventListener("input", run);
    $$(".fchip").forEach(function (c) {
      c.addEventListener("click", function () { $$(".fchip").forEach(function (x) { x.classList.remove("on"); }); c.classList.add("on"); stage = c.dataset.f; run(); });
    });
  }

  // Upload progress with percent, then move on automatically
  if (window.LL_UPLOAD) {
    var p = 0, pct = $("#pct"), bar = $("#pbar"), pb = bar.parentNode;
    var st = [$("#st1"), $("#st2"), $("#st3")];
    var timer = setInterval(function () {
      p = Math.min(100, p + (p < 70 ? 4 : 2));
      pct.textContent = p + "%"; bar.style.width = p + "%"; pb.setAttribute("aria-valuenow", p);
      var k = p < 70 ? 0 : p < 90 ? 1 : 2;
      st.forEach(function (s, i) { s.classList.toggle("ok", i < k || p === 100); s.classList.toggle("on", i === k && p < 100); });
      if (p === 100) { clearInterval(timer); setTimeout(function () { location.href = window.LL_UPLOAD.next; }, 600); }
    }, 90);
  }

  // Teacher: pause alerts while grading
  if (document.body.dataset.role === "t") {
    var bell = $(".top .bell");
    if (bell) {
      var b = document.createElement("button"); b.className = "pause"; b.type = "button";
      var set = function (on) {
        document.body.classList.toggle("paused", on); b.classList.toggle("on", on);
        b.textContent = on ? "Alerts paused" : "Pause alerts"; b.setAttribute("aria-pressed", String(on));
      };
      b.addEventListener("click", function () { var on = !document.body.classList.contains("paused"); store("ll_paused", on ? "1" : "0"); set(on); toast(on ? "Alerts paused while you grade" : "Alerts are back on"); });
      bell.parentNode.insertBefore(b, bell); set(store("ll_paused") === "1");
    }
  }

  // Keyboard shortcuts
  var prev = $('a[data-label="Previous question"]'), next = $('a[data-label="Next question"]');
  if ((prev || next) && !sessionStorage.getItem("ll_tip")) {
    try { sessionStorage.setItem("ll_tip", "1"); } catch (e) {}
    setTimeout(function () { toast("Tip: use the ← and → keys to move between questions. Press ? for all shortcuts."); }, 400);
  }
  var gPressed = 0;
  function overlay() {
    if ($("#keys")) { closeAll(); return; }
    var m = document.createElement("div"); m.className = "modal"; m.id = "keys";
    m.innerHTML = '<div class="dlg" role="dialog" aria-label="Keyboard shortcuts"><div class="h2">Keyboard shortcuts</div><table class="keys">' +
      '<tr><td><span class="kbd">←</span> <span class="kbd">→</span></td><td>Previous / next question</td></tr>' +
      '<tr><td><span class="kbd">?</span></td><td>Show or hide this list</td></tr>' +
      '<tr><td><span class="kbd">G</span> then <span class="kbd">D</span></td><td>Go to the dashboard</td></tr>' +
      '<tr><td><span class="kbd">Esc</span></td><td>Close a dialog or help</td></tr></table>' +
      '<div style="display:flex;justify-content:flex-end;margin-top:14px"><button class="btn s" data-close>Close</button></div></div>';
    document.body.appendChild(m);
    m.addEventListener("click", function (e) { if (e.target === m || e.target.hasAttribute("data-close")) m.remove(); });
  }
  document.addEventListener("keydown", function (e) {
    var tag = (e.target.tagName || "").toLowerCase();
    if (tag === "input" || tag === "textarea" || tag === "select" || e.ctrlKey || e.metaKey || e.altKey) return;
    if (e.key === "Escape") { closeAll(); closeHelp(); var k = $("#keys"); if (k) k.remove(); return; }
    if (e.key === "?") { overlay(); return; }
    if (e.key === "ArrowLeft" && prev && prev.getAttribute("href") !== location.pathname.split("/").pop()) { prev.click(); return; }
    if (e.key === "ArrowRight" && next && next.getAttribute("href") !== location.pathname.split("/").pop()) { next.click(); return; }
    if (e.key === "g" || e.key === "G") { gPressed = Date.now(); return; }
    if ((e.key === "d" || e.key === "D") && Date.now() - gPressed < 1200) { var d = $(".nav a"); if (d) d.click(); }
  });
})();
