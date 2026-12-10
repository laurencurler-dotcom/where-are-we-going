/*
 * Trip survey engine. You shouldn't need to edit this file —
 * all copy, questions and colors live in config.js.
 */
(function () {
  "use strict";
  const C = window.SURVEY_CONFIG;
  if (!C) { document.body.textContent = "config.js is missing or has a syntax error."; return; }

  const Q = C.questions;
  const P = C.priorities;
  const R = C.results;
  const CROWN_STEP = Q.length, DONE_STEP = Q.length + 1, MAX = P.maxPicks;
  const state = { step: 0, answers: {}, crowns: new Set(), requests: "" };

  const $ = id => document.getElementById(id);
  const stage = $("stage"), prog = $("progress"), back = $("back"), next = $("next"), nav = $("nav");
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  // Fill {host}, {pronoun}, {icon}, {max}, {n} placeholders
  const fill = (s, extra = {}) => String(s ?? "").replace(/\{(\w+)\}/g, (m, k) => {
    const vars = { host: C.host.name, pronoun: C.host.pronoun, icon: P.icon, max: MAX, ...extra };
    return k in vars ? vars[k] : m;
  });

  // ---- theme ----
  function applyTheme() {
    if (!C.theme) return;
    const map = { bg: "--bg", surface: "--surface", ink: "--ink", muted: "--muted", line: "--line",
      gold: "--gold", goldSoft: "--gold-soft", sea: "--sea", seaSoft: "--sea-soft" };
    const rules = (vars) => Object.entries(vars || {}).filter(([k]) => map[k]).map(([k, v]) => `${map[k]}:${v}`).join(";");
    const css = `:root{${rules(C.theme.light)}}@media (prefers-color-scheme:dark){:root{${rules(C.theme.dark)}}}`;
    const el = document.createElement("style"); el.textContent = css; document.head.appendChild(el);
  }

  // ---- static header/footer ----
  function renderChrome() {
    const H = C.header;
    document.title = fill(C.pageTitle);
    $("hdr-eyebrow").textContent = fill(H.eyebrow);
    $("hdr-title").innerHTML = esc(fill(H.title)) + (H.titleEmoji ? ` <span class="crown" aria-hidden="true">${esc(H.titleEmoji)}</span>` : "");
    $("hdr-lede").textContent = fill(H.lede);
    const stub = $("hdr-stub");
    if (!H.stub || !H.stub.length) stub.hidden = true;
    else stub.innerHTML = H.stub.map(s => `<div><span class="eyebrow">${esc(s.label)}</span><b>${esc(s.value)}</b></div>`).join("");
    $("foot").textContent = fill(C.footer);
    back.textContent = C.buttons.back;
    for (let i = 0; i <= CROWN_STEP; i++) prog.appendChild(document.createElement("span"));
  }

  function renderQuestion(q) {
    const sel = state.answers[q.id];
    let h = `<span class="eyebrow">${state.step + 1} of ${Q.length} · ${esc(q.key)}</span><h2>${esc(fill(q.title))}</h2>`;
    if (q.hint) h += `<p class="hint">${esc(fill(q.hint))}</p>`;
    h += `<fieldset class="opts"><legend class="eyebrow sr-only">${esc(q.title)}</legend>`;
    q.options.forEach((o, i) => {
      h += `<label class="opt"><input type="radio" name="${esc(q.id)}" id="${esc(q.id)}-${i}" value="${esc(o.t)}" ${sel === o.t ? "checked" : ""}>` +
        `<span class="dot" aria-hidden="true"></span><span class="txt"><span class="t">${esc(o.t)}</span>` +
        `${o.d ? `<span class="d">${esc(o.d)}</span>` : ""}</span></label>`;
    });
    stage.innerHTML = h + `</fieldset>`;
    stage.querySelectorAll("input").forEach(inp => inp.addEventListener("change", () => {
      state.answers[q.id] = inp.value; next.disabled = false;
    }));
    next.disabled = !sel;
    next.textContent = C.buttons.next;
  }

  function renderCrowns() {
    let h = `<span class="eyebrow">${esc(fill(P.eyebrow))}</span><h2>${esc(fill(P.title))}</h2>
      <p class="hint">${esc(fill(P.hint))}</p>
      <div class="crowns" role="group" aria-label="${esc(fill(P.title))}">`;
    Q.forEach(q => {
      const on = state.crowns.has(q.id);
      h += `<button type="button" class="crow" data-id="${esc(q.id)}" aria-pressed="${on}"><span class="c" aria-hidden="true">${esc(P.icon)}</span>` +
        `<span class="txt"><span class="k">${esc(q.key)}</span><span class="v">${esc(state.answers[q.id] || "")}</span></span></button>`;
    });
    h += `</div><span class="count" id="count"></span>
      <label class="field" for="requests">${esc(fill(P.requestsLabel))} <span>${esc(fill(P.requestsHint))}</span>
      <textarea id="requests" placeholder="${esc(fill(P.requestsPlaceholder))}">${esc(state.requests)}</textarea></label>`;
    stage.innerHTML = h;
    const ta = $("requests");
    ta.addEventListener("input", () => { state.requests = ta.value; });
    stage.querySelectorAll(".crow").forEach(b => b.addEventListener("click", () => {
      const id = b.dataset.id;
      if (state.crowns.has(id)) state.crowns.delete(id);
      else if (state.crowns.size < MAX) state.crowns.add(id);
      syncCrowns();
    }));
    syncCrowns();
    next.textContent = fill(P.nextButton);
  }

  function syncCrowns() {
    const full = state.crowns.size >= MAX;
    stage.querySelectorAll(".crow").forEach(b => {
      const on = state.crowns.has(b.dataset.id);
      b.setAttribute("aria-pressed", on);
      b.disabled = full && !on;
    });
    const n = state.crowns.size;
    $("count").textContent = n === 0 ? fill(P.needOne) : fill(P.counter, { n });
    next.disabled = n === 0;
  }

  function summaryText() {
    const lines = [fill(R.summaryHeading), ""];
    Q.forEach(q => lines.push(`${state.crowns.has(q.id) ? P.icon + " " : ""}${q.key}: ${state.answers[q.id]}`));
    lines.push("", `${fill(R.requestsLine)}: ${state.requests.trim() || fill(R.requestsNone)}`);
    return lines.join("\n");
  }

  function renderDone() {
    const txt = summaryText();
    stage.innerHTML = `<span class="eyebrow">${esc(fill(R.eyebrow))}</span><h2>${esc(fill(R.title))}</h2>
      <p class="hint">${esc(fill(R.hint))}</p>
      <pre class="summary" id="summary" tabindex="0">${esc(txt)}</pre>
      <div class="done-actions"><button class="btn primary" type="button" id="copy">${esc(fill(R.copyButton))}</button>
      <button class="btn ghost" type="button" id="edit">${esc(fill(R.editButton))}</button></div>
      <span class="toast" id="toast" role="status"></span>`;
    const toast = $("toast");
    const selectFallback = () => {
      const r = document.createRange(); r.selectNodeContents($("summary"));
      const s = getSelection(); s.removeAllRanges(); s.addRange(r);
      toast.textContent = fill(R.selected);
    };
    $("copy").addEventListener("click", () => {
      try {
        navigator.clipboard.writeText(txt).then(() => { toast.textContent = fill(R.copied); }, selectFallback);
      } catch (e) { selectFallback(); }
    });
    $("edit").addEventListener("click", () => { state.step = 0; render(); });
    nav.hidden = true;
  }

  function render() {
    nav.hidden = false;
    [...prog.children].forEach((s, i) => s.classList.toggle("on", i <= Math.min(state.step, CROWN_STEP)));
    back.hidden = state.step === 0 || state.step === DONE_STEP;
    if (state.step < Q.length) renderQuestion(Q[state.step]);
    else if (state.step === CROWN_STEP) renderCrowns();
    else renderDone();
  }

  next.addEventListener("click", () => { if (!next.disabled) { state.step++; render(); stage.scrollIntoView({ block: "nearest" }); } });
  back.addEventListener("click", () => { if (state.step > 0) { state.step--; render(); } });

  applyTheme();
  renderChrome();
  render();
})();
