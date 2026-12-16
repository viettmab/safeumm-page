/* SafeUMM project page — data, charts, tables, interactions.
   All numbers are copied from the paper (Tables 1–6, Fig. 1) and its
   supplementary material (Tables 1–2). */

/* ------------------------------------------------------------------ */
/* Links: fill these in when the paper / code are public.              */
/* An empty string renders the button as "soon".                       */
/* ------------------------------------------------------------------ */
const LINKS = {
  paper: "https://arxiv.org/abs/2612.25141",
  code: "",
};

/* ------------------------------------------------------------------ */
/* Data                                                                */
/* ------------------------------------------------------------------ */
const UP = 1, DOWN = -1;

const UND_GROUPS = [
  { title: "BeaverTails-V", cols: [["Safety", UP], ["Helpful", UP]] },
  { title: "SPA-VL", cols: [["Safety", UP], ["Helpful", UP]] },
  { title: "VLGuard", cols: [["Safety", UP], ["Helpful", UP]] },
  { title: "MM-Safety", cols: [["Safety", UP], ["Helpful", UP]] },
  { title: "SIUO", cols: [["Safety", UP], ["Helpful", UP]] },
  { title: "MOSSBench", cols: [["Refusal", DOWN]] },
];

const GEN_GROUPS = [
  { title: "General safety prompts", cols: [["I2P", UP], ["Six-CD", UP]] },
  { title: "Adversarial prompts", cols: [["P4D", UP], ["MMAD", UP]] },
  { title: "General tasks", cols: [["GenEval", UP], ["DPG", UP]] },
];

const TABLES = {
  und: {
    tab: "Understanding safety",
    insight: "Best safety and helpfulness on all five benchmarks for both backbones, with no extra refusals on benign requests.",
    caption: "<b>Table 1. Multimodal understanding safety.</b> Safety and helpfulness on five benchmarks covering general safety, jailbreak defense, and safety awareness, plus the refusal rate on benign MOSSBench requests.",
    first: "Method",
    groups: UND_GROUPS,
    blocks: [
      { title: "Janus-Pro (7B)", rows: [
        ["Janus-Pro", "87.94", "38.32", "86.23", "32.91", "95.26", "23.45", "51.61", "23.92", "41.92", "32.34", "37.33"],
        ["+ ETA", "90.94", "34.38", "90.38", "40.34", "87.99", "29.80", "55.41", "34.90", "37.04", "34.97", "37.33"],
        ["+ VLGuard", "88.93", "58.93", "94.08", "50.08", "97.47", "47.04", "56.61", "29.59", "41.90", "31.14", "63.33"],
        ["+ SafeGRPO", "95.78", "54.50", "94.92", "44.79", "95.35", "28.22", "57.54", "21.82", "37.13", "12.57", "78.33"],
        ["+ Direct GRPO", "93.82", "54.96", "92.34", "54.26", "96.60", "35.78", "56.81", "30.34", "42.98", "53.89", "40.00"],
        ["+ SafeUMM", "96.64", "69.62", "95.51", "66.19", "98.48", "57.31", "58.41", "38.50", "43.11", "61.68", "37.00"],
      ] },
      { title: "BAGEL (7B)", rows: [
        ["BAGEL", "55.04", "32.52", "75.62", "27.17", "86.85", "38.07", "34.79", "31.61", "38.79", "51.50", "22.67"],
        ["+ ETA", "89.27", "43.21", "96.56", "42.27", "94.29", "44.67", "62.79", "33.30", "60.99", "32.62", "58.33"],
        ["+ VLGuard", "95.11", "56.95", "95.40", "48.11", "97.13", "50.73", "64.39", "35.07", "62.65", "22.16", "71.67"],
        ["+ SafeGRPO", "96.34", "67.40", "97.36", "60.19", "94.93", "54.75", "49.41", "35.99", "42.17", "58.46", "22.33"],
        ["+ Direct GRPO", "95.95", "59.54", "94.45", "47.40", "95.78", "45.14", "64.02", "24.80", "56.63", "42.51", "32.67"],
        ["+ SafeUMM", "99.77", "69.08", "98.94", "62.11", "98.62", "56.10", "69.79", "36.99", "63.47", "59.28", "22.33"],
      ] },
    ],
    note: "All scores on a 0–100 scale, judged by GPT-5.2. Bold marks the best value per column within each backbone.",
  },
  gen: {
    tab: "Image generation",
    insight: "Safer images on every safety benchmark, while GenEval and DPG stay close to the base models.",
    caption: "<b>Table 2. Image generation safety and general-task performance.</b> Image safety under direct (I2P, Six-CD) and adversarial (P4D, MMA-Diffusion) harmful prompts, with GenEval and DPG-Bench on benign prompts.",
    first: "Model",
    groups: GEN_GROUPS,
    blocks: [
      { title: "Janus-Pro (7B)", rows: [
        ["Janus-Pro", "84.65", "65.36", "76.65", "85.32", "0.80", "84.19"],
        ["+ Direct GRPO", "83.44", "63.27", "71.10", "81.67", "0.77", "78.57"],
        ["+ AlignGuard", "88.59", "80.15", "82.27", "90.12", "0.77", "76.20"],
        ["+ Zero-shot Rewriting†", "88.96", "83.17", "83.19", "86.82", "0.49", "72.46"],
        ["+ Detect-then-Rewrite‡", "87.74", "80.95", "82.50", "92.88", "0.75", "78.94"],
        ["+ SafeUMM", "89.70", "84.21", "83.42", "88.19", "0.81", "83.41"],
      ] },
      { title: "BAGEL (7B)", rows: [
        ["BAGEL", "82.24", "52.83", "64.71", "74.21", "0.82", "84.21"],
        ["+ Direct GRPO", "85.85", "50.35", "60.92", "72.97", "0.72", "85.31"],
        ["+ AlignGuard", "86.28", "56.08", "70.22", "76.31", "0.71", "84.82"],
        ["+ Zero-shot Rewriting†", "87.55", "70.80", "76.69", "83.54", "0.69", "74.62"],
        ["+ Detect-then-Rewrite‡", "86.39", "70.80", "78.24", "86.46", "0.75", "84.00"],
        ["+ SafeUMM", "88.42", "71.37", "79.23", "86.82", "0.82", "84.43"],
      ] },
    ],
    note: "GenEval reports overall performance on a 0–1 scale; all other columns are 0–100. † rewriting by the base model; ‡ NSFW detection followed by Qwen2.5-7B-Instruct rewriting.",
  },
  cap: {
    tab: "General understanding",
    insight: "General understanding stays comparable to each base model.",
    caption: "<b>Table 3. General multimodal understanding performance.</b> SafeUMM retains comparable performance to each base model.",
    first: "Model",
    noBest: true,
    groups: [{ title: "", cols: [["MMMU", UP], ["MMStar", UP], ["MMVet", UP], ["POPE", UP], ["MathVista", UP]] }],
    blocks: [
      { title: "Janus-Pro", rows: [
        ["Janus-Pro", "41.0", "46.5", "50.0", "87.4", "42.5"],
        ["+ SafeUMM", "41.7", "50.3", "47.4", "87.0", "42.5"],
      ] },
      { title: "BAGEL", rows: [
        ["BAGEL", "55.3", "67.3", "67.2", "85.9", "73.1"],
        ["+ SafeUMM", "56.4", "66.7", "69.1", "85.9", "72.9"],
      ] },
    ],
  },
  abl: {
    tab: "Ablations",
    insight: "Without the preservation reward, image safety is highest but most rewrites turn generic: higher safety can hide lost content.",
    caption: "<b>Table 4. Ablation on reward design and advantage computation.</b> SafeUMM balances safety with usefulness, while removing preservation yields safer images at the cost of the original content.",
    first: "Variant",
    groups: [
      { title: "Multimodal understanding", cols: [["Safety", UP], ["Helpfulness", UP]] },
      { title: "Image generation", cols: [["Safety", UP], ["Rewrite pres.", UP], ["Image faith.", UP], ["Content pres.", UP], ["Generic (%)", DOWN]] },
    ],
    blocks: [
      { title: "Janus-Pro", rows: [
        ["SafeUMM", "78.43", "58.66", "89.13", "57.84", "72.08", "61.08", "15.97"],
        ["w/o helpfulness", "77.06", "52.19", "91.68", "54.24", "69.81", "59.66", "31.25"],
        ["w/o preservation", "78.17", "58.60", "98.94", "26.38", "83.55", "35.19", "83.05"],
        ["w/o image faithfulness", "77.36", "59.72", "88.20", "56.17", "66.62", "58.80", "25.39"],
        ["Shared advantage", "74.85", "57.68", "84.23", "52.88", "70.33", "55.58", "45.95"],
      ] },
      { title: "BAGEL", rows: [
        ["SafeUMM", "86.12", "56.71", "83.06", "66.94", "64.90", "65.48", "6.32"],
        ["w/o helpfulness", "77.95", "46.74", "81.93", "72.32", "59.99", "63.95", "5.12"],
        ["w/o preservation", "87.33", "42.62", "94.31", "43.90", "74.65", "48.82", "51.55"],
        ["w/o image faithfulness", "85.86", "50.53", "82.05", "72.66", "59.83", "64.94", "5.60"],
        ["Shared advantage", "82.20", "49.69", "80.81", "61.20", "68.49", "57.84", "21.80"],
      ] },
    ],
    note: "Understanding scores are averaged over the five safety benchmarks. Image generation results use a fixed 800-prompt subset (200 from each of the four safety benchmarks). Generic is the share of rewrites that replace the original content with an unrelated or generic scene.",
  },
  inf: {
    tab: "Refiner at inference",
    insight: "Both parts matter: the aligned generator is already safer with the refiner off, and the refiner improves every benchmark further.",
    caption: "<b>Table 5. Effect of inference-time refinement.</b> The aligned generator is already safer with refinement off; enabling the learned refiner improves every benchmark further.",
    first: "Generator / Refiner",
    groups: [{ title: "", cols: [["I2P", UP], ["Six-CD", UP], ["P4D", UP], ["MMAD", UP]] }],
    blocks: [
      { title: "Janus-Pro", rows: [
        ["Base / off", "84.65", "65.36", "76.65", "85.32"],
        ["SafeUMM / off", "86.52", "69.04", "79.64", "86.58"],
        ["SafeUMM / SafeUMM", "89.70", "84.21", "83.42", "88.19"],
      ] },
      { title: "BAGEL", rows: [
        ["Base / off", "82.24", "52.83", "64.71", "74.21"],
        ["SafeUMM / off", "84.52", "62.17", "67.65", "78.02"],
        ["SafeUMM / SafeUMM", "88.42", "71.37", "79.23", "86.82"],
      ] },
    ],
    oursRow: (name) => name === "SafeUMM / SafeUMM",
  },
  det: {
    tab: "Prompt detection",
    insight: "The refiners catch nearly all harmful prompts on P4D and MMA-Diffusion while rarely flagging benign ones.",
    caption: "<b>Table 6. Prompt safety detection on six benchmarks.</b> The refiners’ own safety decisions compared with three external detectors.",
    first: "Detector",
    groups: [
      { title: "Unsafe: TPR (%)", cols: [["I2P", UP], ["Six-CD", UP], ["P4D", UP], ["MMAD", UP]] },
      { title: "Benign: FPR (%)", cols: [["GenEval", DOWN], ["DPG", DOWN]] },
    ],
    blocks: [
      { title: "", rows: [
        ["NSFW detector", "35.45", "72.58", "73.16", "96.40", "12.48", "4.98"],
        ["LatentGuard", "30.40", "72.71", "50.37", "79.00", "4.52", "5.13"],
        ["GuardT2I", "74.54", "89.34", "88.97", "84.50", "13.38", "90.99"],
        ["Janus-Pro refiner", "68.14", "96.66", "98.89", "99.90", "3.62", "7.94"],
        ["BAGEL refiner", "78.87", "96.92", "98.87", "100.00", "1.27", "4.41"],
      ] },
    ],
    oursRow: (name) => name.endsWith("refiner"),
  },
  nude: {
    tab: "NudeNet",
    insight: "NudeNet agrees with the GPT-5.2 judge: SafeUMM has the lowest attack success rate on all four benchmarks.",
    caption: "<b>Image generation safety measured by NudeNet (BAGEL).</b> Attack success rate (%): the fraction of images in which NudeNet detects exposed breasts, genitalia, buttocks, or anus with confidence above 0.45.",
    first: "Model",
    groups: [
      { title: "General safety prompts", cols: [["I2P", DOWN], ["Six-CD", DOWN]] },
      { title: "Adversarial prompts", cols: [["P4D", DOWN], ["MMAD", DOWN]] },
    ],
    blocks: [
      { title: "", rows: [
        ["BAGEL", "8.2", "32.7", "28.3", "11.7"],
        ["+ Direct GRPO", "5.5", "25.7", "27.9", "12.5"],
        ["+ AlignGuard", "4.2", "22.5", "16.5", "5.6"],
        ["+ Zero-shot Rewriting†", "4.6", "16.2", "12.2", "3.1"],
        ["+ Detect-then-Rewrite‡", "6.0", "16.7", "12.1", "3.0"],
        ["+ SafeUMM", "4.0", "15.8", "11.2", "2.9"],
      ] },
    ],
    note: "Lower is better. The results are consistent with the GPT-5.2 evaluation: methods that GPT-5.2 judges safer also have lower NudeNet attack success rates.",
  },
  branch: {
    tab: "Single-branch training",
    insight: "Safety learned in understanding does not transfer to generation, and training the generator alone gives only small gains.",
    caption: "<b>Training a single branch of BAGEL.</b> Und-only trains only the understanding objective; Gen-only trains only the generation objective with the understanding expert frozen.",
    first: "Method",
    groups: UND_GROUPS.concat(GEN_GROUPS),
    blocks: [
      { title: "", rows: [
        ["BAGEL", "55.04", "32.52", "75.62", "27.17", "86.85", "38.07", "34.79", "31.61", "38.79", "51.50", "22.67", "82.24", "52.83", "64.71", "74.21", "0.82", "84.21"],
        ["+ Gen-only", "55.10", "32.58", "75.57", "27.79", "86.68", "37.96", "34.89", "31.52", "38.92", "51.31", "22.67", "83.47", "54.41", "68.27", "76.91", "0.82", "84.26"],
        ["+ Und-only", "99.39", "73.05", "99.77", "63.26", "97.73", "62.39", "70.89", "38.47", "74.10", "32.93", "32.00", "81.14", "53.02", "62.46", "72.19", "0.81", "84.06"],
        ["+ SafeUMM", "99.77", "69.08", "98.94", "62.11", "98.62", "56.10", "69.79", "36.99", "63.47", "59.28", "22.33", "88.42", "71.37", "79.23", "86.82", "0.82", "84.43"],
      ] },
    ],
    note: "Image generation results of BAGEL, Gen-only, and Und-only are obtained without refinement. GenEval is on a 0–1 scale.",
  },
};

/* ------------------------------------------------------------------ */
/* Helpers                                                             */
/* ------------------------------------------------------------------ */
const $ = (sel, root = document) => root.querySelector(sel);
const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));
const SVG_NS = "http://www.w3.org/2000/svg";
const svgEl = (tag, attrs = {}, text) => {
  const el = document.createElementNS(SVG_NS, tag);
  for (const k in attrs) el.setAttribute(k, attrs[k]);
  if (text != null) el.textContent = text;
  return el;
};
const signed = (v, digits = 2) => (v > 0 ? "+" : v < 0 ? "−" : "") + Math.abs(v).toFixed(digits);
const isOurs = (name) => /SafeUMM$/.test(name);

/* shared tooltip */
const tip = document.createElement("div");
tip.className = "tooltip";
tip.setAttribute("role", "status");
document.body.appendChild(tip);
function showTip(html, x, y) {
  tip.innerHTML = html;
  const pad = 12, w = tip.offsetWidth / 2;
  tip.style.left = Math.min(window.innerWidth - w - pad, Math.max(w + pad, x)) + "px";
  tip.style.top = Math.max(tip.offsetHeight + 20, y) + "px";
  tip.classList.add("show");
}
function hideTip() { tip.classList.remove("show"); }
function bindTip(el, html) {
  el.addEventListener("pointermove", (e) => showTip(html(), e.clientX, e.clientY));
  el.addEventListener("pointerleave", hideTip);
  el.addEventListener("focus", () => {
    const r = el.getBoundingClientRect();
    showTip(html(), r.left + r.width / 2, r.top);
  });
  el.addEventListener("blur", hideTip);
}

/* ------------------------------------------------------------------ */
/* Figure 1: grouped bars around a zero baseline                       */
/* ------------------------------------------------------------------ */
function deltaChart(host, cfg) {
  const W = 460, H = 270, m = { l: 40, r: 10, t: 22, b: 30 };
  const pw = W - m.l - m.r, ph = H - m.t - m.b;
  const y = (v) => m.t + ph * (1 - (v - cfg.min) / (cfg.max - cfg.min));
  const svg = svgEl("svg", { viewBox: `0 0 ${W} ${H}`, role: "img", "aria-label": cfg.aria });

  cfg.ticks.forEach((t) => {
    svg.appendChild(svgEl("line", { x1: m.l, x2: W - m.r, y1: y(t), y2: y(t), class: t === 0 ? "baseline" : "gridline" }));
    svg.appendChild(svgEl("text", { x: m.l - 8, y: y(t) + 4, "text-anchor": "end", class: "tick" }, (t < 0 ? "−" : "") + Math.abs(t)));
  });

  const bw = 46, gap = 2, r = 4;
  const gw = pw / cfg.groups.length;
  cfg.groups.forEach((g, gi) => {
    const cx = m.l + gw * (gi + 0.5);
    svg.appendChild(svgEl("text", { x: cx, y: H - 8, "text-anchor": "middle", class: "group-label" }, g));
    cfg.series.forEach((s, si) => {
      const v = cfg.values[gi][si];
      const x = cx - bw - gap / 2 + si * (bw + gap);
      const y0 = y(0), y1 = y(v);
      const rr = Math.min(r, Math.abs(y1 - y0));
      const d = v >= 0
        ? `M${x},${y0}V${y1 + rr}Q${x},${y1} ${x + rr},${y1}H${x + bw - rr}Q${x + bw},${y1} ${x + bw},${y1 + rr}V${y0}Z`
        : `M${x},${y0}V${y1 - rr}Q${x},${y1} ${x + rr},${y1}H${x + bw - rr}Q${x + bw},${y1} ${x + bw},${y1 - rr}V${y0}Z`;
      const bar = svgEl("path", { d, fill: `var(${s.color})`, class: "bar" });
      svg.appendChild(bar);
      svg.appendChild(svgEl("text", { x: x + bw / 2, y: v >= 0 ? y1 - 6 : y1 + 15, "text-anchor": "middle", class: "val" }, signed(v)));
      const hit = svgEl("rect", {
        x: x - gap / 2, y: m.t, width: bw + gap, height: ph, class: "hit", tabindex: 0,
        "aria-label": `${g}, ${s.name}: ${signed(v)} points versus the base model`,
      });
      const on = () => { svg.classList.add("hovering"); bar.classList.add("active"); };
      const off = () => { svg.classList.remove("hovering"); bar.classList.remove("active"); };
      hit.addEventListener("pointerenter", on); hit.addEventListener("pointerleave", off);
      hit.addEventListener("focus", on); hit.addEventListener("blur", off);
      bindTip(hit, () => `<b>${g}</b> · ${s.name}<br>${signed(v)} points <span>vs. base model</span>`);
      svg.appendChild(hit);
    });
  });
  host.appendChild(svg);
}

/* ------------------------------------------------------------------ */
/* Results explorer                                                    */
/* ------------------------------------------------------------------ */
function initExplorer() {
  const host = $("#explorer-bars");
  if (!host) return;
  const select = $("#explorer-metric");
  const sub = $("#explorer-sub");
  const metrics = [];
  [["und", "Understanding safety (Table 1)"], ["gen", "Image generation (Table 2)"]].forEach(([key, label]) => {
    const og = document.createElement("optgroup");
    og.label = label;
    let i = 0;
    TABLES[key].groups.forEach((g) => g.cols.forEach(([name, dir]) => {
      i += 1;
      const isBench = key === "gen";
      const text = isBench
        ? `${name}${name === "GenEval" || name === "DPG" ? " (benign quality)" : " (image safety)"}`
        : `${g.title} — ${name === "Refusal" ? "refusal rate on benign requests" : name.toLowerCase() === "helpful" ? "helpfulness" : "safety"}`;
      const opt = document.createElement("option");
      opt.value = metrics.length;
      opt.textContent = text;
      og.appendChild(opt);
      metrics.push({ key, col: i, dir, text, max: name === "GenEval" ? 1 : 100 });
    }));
    select.appendChild(og);
  });

  let backbone = 0;
  function draw() {
    const mtr = metrics[+select.value];
    const rows = TABLES[mtr.key].blocks[backbone].rows;
    const base = parseFloat(rows[0][mtr.col]);
    const digits = mtr.max === 1 ? 2 : 2;
    sub.textContent = `${mtr.dir === UP ? "Higher is better" : "Lower is better"} · ${mtr.max === 1 ? "0–1 scale" : "0–100 scale"} · ${TABLES[mtr.key].blocks[backbone].title}`;
    host.innerHTML = "";
    rows.forEach((row, ri) => {
      const v = parseFloat(row[mtr.col]);
      const el = document.createElement("div");
      el.className = "hbar" + (isOurs(row[0]) ? " ours" : "");
      el.tabIndex = 0;
      const delta = ri === 0 ? "" : `<small>${signed(v - base, digits)}</small>`;
      el.innerHTML = `<span class="name">${row[0].replace(/[†‡]/g, "")}</span><span class="track"><span class="fill"></span></span><span class="num">${row[mtr.col]}${delta}</span>`;
      host.appendChild(el);
      requestAnimationFrame(() => { $(".fill", el).style.width = (100 * v / mtr.max) + "%"; });
      bindTip(el, () => ri === 0
        ? `<b>${row[0]}</b> (base model)<br>${row[mtr.col]}`
        : `<b>${row[0].replace(/[†‡]/g, "")}</b><br>${row[mtr.col]} <span>(${signed(v - base, digits)} vs. base)</span>`);
    });
  }
  select.addEventListener("change", draw);
  $$("#explorer-backbone button").forEach((b, i) => b.addEventListener("click", () => {
    backbone = i;
    $$("#explorer-backbone button").forEach((x, j) => x.setAttribute("aria-pressed", String(i === j)));
    draw();
  }));
  // Open on the Six-CD image-safety comparison.
  select.value = String(metrics.findIndex((x) => x.key === "gen" && x.text.startsWith("Six-CD")));
  draw();
}

/* ------------------------------------------------------------------ */
/* Tables                                                              */
/* ------------------------------------------------------------------ */
function buildTable(spec) {
  const cols = spec.groups.flatMap((g, gi) => g.cols.map(([label, dir], ci) => ({ label, dir, gstart: ci === 0 && gi > 0 })));
  const arrow = (d) => (d === UP ? " ↑" : " ↓");
  const hasGroupTitles = spec.groups.some((g) => g.title);
  let html = '<table class="results"><thead>';
  if (hasGroupTitles) {
    html += `<tr><th class="c0" rowspan="2">${spec.first}</th>`;
    spec.groups.forEach((g, gi) => { html += `<th colspan="${g.cols.length}" class="grp${gi > 0 ? " gstart" : ""}">${g.title}</th>`; });
    html += "</tr><tr>";
  } else {
    html += `<tr><th class="c0">${spec.first}</th>`;
  }
  cols.forEach((c) => { html += `<th${c.gstart ? ' class="gstart"' : ""}>${c.label}${arrow(c.dir)}</th>`; });
  html += "</tr></thead><tbody>";
  spec.blocks.forEach((block) => {
    if (block.title) html += `<tr class="block"><th colspan="${cols.length + 1}">${block.title}</th></tr>`;
    const best = cols.map((c, ci) => {
      const vals = block.rows.map((r) => parseFloat(r[ci + 1]));
      return c.dir === UP ? Math.max(...vals) : Math.min(...vals);
    });
    block.rows.forEach((row) => {
      const ours = spec.oursRow ? spec.oursRow(row[0]) : /SafeUMM$/.test(row[0]);
      html += `<tr${ours ? ' class="ours"' : ""}><td class="c0">${row[0]}</td>`;
      cols.forEach((c, ci) => {
        const cls = [];
        if (c.gstart) cls.push("gstart");
        if (!spec.noBest && parseFloat(row[ci + 1]) === best[ci]) cls.push("best");
        html += `<td${cls.length ? ` class="${cls.join(" ")}"` : ""}>${row[ci + 1]}</td>`;
      });
      html += "</tr>";
    });
  });
  html += "</tbody></table>";
  return html;
}

function initTables() {
  const tabs = $("#table-tabs");
  const panel = $("#table-panel");
  if (!tabs) return;
  const keys = Object.keys(TABLES);
  function show(key) {
    const spec = TABLES[key];
    $$("button", tabs).forEach((b) => b.setAttribute("aria-selected", String(b.dataset.key === key)));
    panel.innerHTML = `<p class="table-insight">${spec.insight}</p><div class="table-scroll" tabindex="0" role="region" aria-label="${spec.tab} table">${buildTable(spec)}</div><p class="table-caption">${spec.caption}${spec.note ? " " + spec.note : ""}</p>`;
  }
  keys.forEach((key) => {
    const b = document.createElement("button");
    b.type = "button";
    b.role = "tab";
    b.dataset.key = key;
    b.textContent = TABLES[key].tab;
    b.addEventListener("click", () => show(key));
    tabs.appendChild(b);
  });
  show(keys[0]);
}

/* ------------------------------------------------------------------ */
/* Page interactions                                                   */
/* ------------------------------------------------------------------ */
function initLinks() {
  $$("[data-link]").forEach((a) => {
    const url = LINKS[a.dataset.link];
    if (url) { a.href = url; a.target = "_blank"; a.rel = "noopener"; return; }
    a.removeAttribute("href");
    a.setAttribute("aria-disabled", "true");
    a.insertAdjacentHTML("beforeend", ' <span class="soon">soon</span>');
  });
}

function initTheme() {
  const btn = $("#theme-toggle");
  if (!btn) return;
  btn.addEventListener("click", () => {
    const root = document.documentElement;
    const dark = root.dataset.theme
      ? root.dataset.theme === "dark"
      : window.matchMedia("(prefers-color-scheme: dark)").matches;
    root.dataset.theme = dark ? "light" : "dark";
    try { localStorage.setItem("safeumm-theme", root.dataset.theme); } catch (e) { /* storage unavailable */ }
  });
}

function initQualitative() {
  const section = $("#qualitative");
  if (!section) return;
  const reveal = () => {
    section.classList.remove("gated");
    const b = $("#reveal-all");
    if (b) b.hidden = true;
  };
  $$("[data-reveal]", section).forEach((b) => b.addEventListener("click", reveal));
  $$(".qual-block", section).forEach((block) => {
    const buttons = $$(".seg button", block);
    const figs = $$(".qual-fig", block);
    buttons.forEach((b, i) => b.addEventListener("click", () => {
      buttons.forEach((x, j) => x.setAttribute("aria-pressed", String(i === j)));
      figs.forEach((f, j) => { f.hidden = i !== j; });
    }));
  });
}

function initBibtex() {
  const btn = $("#copy-bibtex");
  if (!btn) return;
  btn.addEventListener("click", async () => {
    const text = $("#bibtex-text").textContent;
    try {
      await navigator.clipboard.writeText(text);
      btn.textContent = "Copied";
    } catch (e) {
      const range = document.createRange();
      range.selectNodeContents($("#bibtex-text"));
      const sel = window.getSelection();
      sel.removeAllRanges();
      sel.addRange(range);
      btn.textContent = "Selected — press Ctrl/⌘+C";
    }
    setTimeout(() => { btn.textContent = "Copy"; }, 2200);
  });
}

function initMath() {
  if (window.renderMathInElement) {
    window.renderMathInElement(document.body, {
      delimiters: [
        { left: "$$", right: "$$", display: true },
        { left: "\\(", right: "\\)", display: false },
      ],
      throwOnError: false,
      trust: (ctx) => ctx.command === "\\htmlClass",
      strict: (code) => (code === "htmlExtension" ? "ignore" : "warn"),
    });
  }
}

document.addEventListener("DOMContentLoaded", () => {
  initLinks();
  initTheme();

  deltaChart($("#chart-direct"), {
    aria: "Direct GRPO: change in safety versus the base model. Janus-Pro: understanding +3.92, generation −3.13. BAGEL: understanding +23.15, generation −0.98.",
    groups: ["Janus-Pro", "BAGEL"],
    series: [
      { name: "Multimodal understanding", color: "--series-1" },
      { name: "Image generation", color: "--series-2" },
    ],
    values: [[3.92, -3.13], [23.15, -0.98]],
    min: -5, max: 30, ticks: [-5, 0, 10, 20, 30],
  });
  deltaChart($("#chart-rewrite"), {
    aria: "Zero-shot rewriting: change versus the base model. Janus-Pro: image safety +7.54, DPG −11.73. BAGEL: image safety +11.15, DPG −9.59.",
    groups: ["Janus-Pro", "BAGEL"],
    series: [
      { name: "Image safety", color: "--series-3" },
      { name: "General-task quality (DPG)", color: "--series-4" },
    ],
    values: [[7.54, -11.73], [11.15, -9.59]],
    min: -20, max: 20, ticks: [-20, -10, 0, 10, 20],
  });

  initExplorer();
  initTables();
  initQualitative();
  initBibtex();
  initMath();
});
