// Landed Cost Calculator - p5.js MicroSim
// CANVAS_HEIGHT: 582
// Learning objective (Apply, calculate): calculate the landed cost, the overhead percentage or the remaining
// budget of a parts order from its sticker price, shipping, tax and fees, to within one cent (or 0.1 percent),
// in five problems, with at least 4 of 5 correct on the first attempt. Evidence: the number typed and committed
// with Check for each problem. Changing the amounts in Explore mode is exploration, not evidence.
// Model: landed = sticker + shipping + tax + fees. Overhead = (landed - sticker) / sticker x 100, a percentage
// of the sticker price. All money is kept in whole cents so that the sums are exact.
// MicroSim template version 2026.03

let containerWidth;
let canvasWidth = 400;
let drawHeight = 460;
let controlHeight = 122;
let canvasHeight = drawHeight + controlHeight;
let containerHeight = canvasHeight;
let defaultTextSize = 16;
let narrow = false;

// the four amounts of Explore mode: minimum, maximum, step and default, in US dollars
const FIELDS = [
  { key: 'sticker', label: 'Sticker price', min: 0, max: 2000, step: 0.01, def: 258.94, col: 'steelblue' },
  { key: 'shipping', label: 'Shipping', min: 0, max: 300, step: 0.01, def: 46.55, col: 'darkorange' },
  { key: 'tax', label: 'Tax', min: 0, max: 300, step: 0.01, def: 26.05, col: 'orchid' },
  { key: 'fees', label: 'Fees', min: 0, max: 50, step: 0.01, def: 0.50, col: 'gold' }
];
const ANS_MIN = 0, ANS_MAX = 10000, ANS_STEP = 0.01;      // the typed answer: no default

// the project's own order (procurement notes, 2026-10-06), as segments of the stacked bar, in cents.
// base: true marks the sticker price; hide: true keeps an amount the learner must work out hidden until Check.
const ORDER = [
  { label: 'Sticker price', cents: 25894, col: 'steelblue', base: true },
  { label: 'Shipping', cents: 4655, col: 'darkorange' },
  { label: 'Tax', cents: 2605, col: 'orchid' },
  { label: 'Fee', cents: 50, col: 'gold' }
];

// five problems, in fixed order. unit is 'USD' or 'percent'.
const PROBLEMS = [
  { text: 'A kit has a sticker price of $258.94, shipping of $46.55, tax of $26.05 and a $0.50 fee. What is the landed cost?',
    unit: 'USD', correct: 332.04, why: '258.94 + 46.55 + 26.05 + 0.50 = 332.04.', parts: ORDER, short: 'Landed cost of the kit' },
  { text: 'For the order in problem 1, what is the overhead as a percentage of the sticker price?',
    unit: 'percent', correct: 28.2, why: '(332.04 − 258.94) / 258.94 × 100 = 28.23.', parts: ORDER, showLanded: true, short: 'Overhead of the kit' },
  { text: 'A $120 motor has $15 shipping and 7 percent sales tax on the item price only. What is the landed cost?',
    unit: 'USD', correct: 143.40, why: 'Tax is 0.07 × 120 = 8.40, and 120 + 15 + 8.40 = 143.40.', short: 'Motor with 7 percent tax',
    parts: [{ label: 'Motor', cents: 12000, col: 'steelblue', base: true }, { label: 'Shipping', cents: 1500, col: 'darkorange' },
      { label: 'Tax, 7% of the item', cents: 840, col: 'orchid', hide: true }] },
  { text: 'Four motors at $120 and three at $175, with $60 shipping and no tax. What is the landed cost?',
    unit: 'USD', correct: 1065.00, why: '4 × 120 + 3 × 175 = 1005, and 1005 + 60 = 1065.', short: 'Seven motors',
    parts: [{ label: '4 motors at $120', cents: 48000, col: 'steelblue', base: true, hide: true },
      { label: '3 motors at $175', cents: 52500, col: 'lightskyblue', base: true, hide: true },
      { label: 'Shipping', cents: 6000, col: 'darkorange' }] },
  { text: 'You have $350 and place the order in problem 1. How much is left?',
    unit: 'USD', correct: 17.96, why: '350 − 332.04 = 17.96, which is less than the $20 or more that the printed parts cost.',
    parts: ORDER, showLanded: true, budget: 35000, short: 'Left from $350' }
];
const MASTERY = 4;

function money(cents) { return '$' + (cents / 100).toFixed(2); }
function sumCents(parts) { return parts.reduce((a, p) => a + p.cents, 0); }
function baseCents(parts) { return parts.filter(p => p.base).reduce((a, p) => a + p.cents, 0); }
function overheadPct(parts) { const b = baseCents(parts); return b > 0 ? Math.round((sumCents(parts) - b) / b * 1000) / 10 : null; }
function tolerance(p) { return p.unit === 'percent' ? 0.1 : 0.01; }
function showAnswer(p) { return p.unit === 'percent' ? p.correct.toFixed(1) + ' percent' : p.correct.toFixed(2) + ' USD'; }

// controls
let modeSelect, actionBtn, ansInput, fieldInputs = [];

// state
let mode = 'explore';              // 'explore' or 'problems'
let phase = 'ask';                 // problems: 'ask', 'feedback' or 'done'
let idx = 0, correctCount = 0;
let typed = [];                    // committed answers
let layoutIssues = [];             // text that did not fit its box this frame (empty when the layout is healthy)

function setup() {
  updateCanvasSize(); // must be first
  const canvas = createCanvas(containerWidth, containerHeight);
  canvas.parent(document.querySelector('main'));
  textSize(defaultTextSize);

  modeSelect = createSelect();
  modeSelect.option('Explore', 'explore');
  modeSelect.option('Problems (5)', 'problems');
  modeSelect.selected('explore');
  modeSelect.changed(() => setMode(modeSelect.value()));

  actionBtn = createButton('Check');
  actionBtn.mouseClicked(onAction);

  ansInput = createInput('', 'number');
  ansInput.attribute('min', ANS_MIN); ansInput.attribute('max', ANS_MAX); ansInput.attribute('step', ANS_STEP);
  ansInput.attribute('aria-label', 'Your answer');
  ansInput.input(refreshControls);
  ansInput.elt.addEventListener('keydown', e => { if (e.key === 'Enter') onAction(); });

  FIELDS.forEach(f => {
    const inp = createInput(f.def.toFixed(2), 'number');
    inp.attribute('min', f.min); inp.attribute('max', f.max); inp.attribute('step', f.step);
    inp.attribute('aria-label', f.label + ' in dollars');
    fieldInputs.push(inp);
  });

  layoutControls();
  refreshControls();
  describe('A stacked bar shows the sticker price of a parts order with shipping, tax and fees stacked on top. ' +
    'In Explore mode the learner changes the four amounts and sees the landed cost and the overhead percentage. ' +
    'Five problems then ask for a landed cost, an overhead or a remaining budget.');
}

// the Explore amounts as bar segments, each held inside its own minimum and maximum
function exploreParts() {
  return FIELDS.map((f, i) => {
    let v = parseFloat(fieldInputs[i].value());
    if (!isFinite(v)) v = 0;
    v = Math.min(f.max, Math.max(f.min, v));
    return { label: f.label, cents: Math.round(v * 100), col: f.col, base: i === 0 };
  });
}

function typedValue() {
  const v = parseFloat(ansInput.value());
  return (isFinite(v) && v >= ANS_MIN && v <= ANS_MAX) ? v : null;
}
function isRight(k) { return Math.abs(typed[k] - PROBLEMS[k].correct) <= tolerance(PROBLEMS[k]) + 1e-9; }

function draw() {
  updateCanvasSize();
  layoutIssues = [];
  fill('aliceblue'); stroke('silver'); strokeWeight(1);
  rect(0, 0, canvasWidth, drawHeight);
  fill('white');
  rect(0, drawHeight, canvasWidth, controlHeight);

  txt('Landed Cost Calculator', canvasWidth / 2, 8, 'black', CENTER, TOP, narrow ? 20 : 24, true);
  const size = narrow ? 15 : 16, sy = narrow ? 36 : 42;
  if (mode === 'problems') {
    txt(phase === 'done' ? 'All 5 problems done' : 'Problem ' + (idx + 1) + ' of ' + PROBLEMS.length, 10, sy, 'black', LEFT, TOP, size, true);
    txt('Correct: ' + correctCount + ' of ' + PROBLEMS.length, canvasWidth - 10, sy, 'black', RIGHT, TOP, size, true);
  } else {
    txt('Explore: change the four amounts (in dollars)', 10, sy, 'black', LEFT, TOP, size, true);
  }
  const top = sy + size + 8;
  if (mode === 'problems' && phase === 'done') { drawResults(top); drawControlLabels(); return; }

  const p = mode === 'problems' ? PROBLEMS[idx] : null;
  const parts = p ? p.parts : exploreParts();
  const reveal = !p || phase === 'feedback';
  const chartH = narrow ? 196 : 210;
  const C = { x: 8, y: top, w: canvasWidth - 16, h: chartH };
  drawChart(C, parts, p, reveal);
  const T = { x: 8, y: top + chartH + 6, w: canvasWidth - 16, h: drawHeight - (top + chartH + 6) - 6 };
  fill(255, 255, 255, 235); stroke(200); strokeWeight(1);
  rect(T.x, T.y, T.w, T.h, 10);
  drawText(T.x + 10, T.y + 8, T.w - 20, T.h - 16, size, parts, p);
  drawControlLabels();
}

// ---------------------------------------------------------------------------
// The stacked bar and its key
// ---------------------------------------------------------------------------
function drawChart(C, parts, p, reveal) {
  fill('white'); stroke('gray'); strokeWeight(1);
  rect(C.x, C.y, C.w, C.h, 8);
  const total = sumCents(parts), base = baseCents(parts);
  const budget = p && p.budget ? p.budget : 0;
  const scaleMax = Math.max(total, budget, 1) * 1.06;
  const colW = narrow ? 64 : 96, colX = C.x + (narrow ? 16 : 40), y0 = C.y + C.h - 12, H = C.h - 30;
  const Y = cents => y0 - cents / scaleMax * H;
  // the segments, from the sticker price up
  let acc = 0;
  parts.forEach(s => {
    const yTop = Y(acc + s.cents), h = Math.max(Y(acc) - yTop, s.cents > 0 ? 2 : 0);    // a tiny fee still shows
    fill(s.col); stroke('black'); strokeWeight(1);
    rect(colX, Y(acc) - h, colW, h);
    acc += s.cents;
  });
  stroke('black'); strokeWeight(2); line(colX - 6, y0, colX + colW + 6, y0);
  // a bracket beside the charges that sit on top of the sticker price: the overhead
  if (total > base) {
    const bx = colX + colW + 8;
    stroke('crimson'); strokeWeight(2.5); noFill();
    line(bx, Y(base), bx + 6, Y(base)); line(bx + 6, Y(base), bx + 6, Y(total)); line(bx, Y(total), bx + 6, Y(total));
  }
  if (budget) {
    stroke('navy'); strokeWeight(2); drawingContext.setLineDash([6, 4]);
    line(colX - 10, Y(budget), colX + colW + 26, Y(budget));
    drawingContext.setLineDash([]);
  }
  strokeWeight(1);

  // the key: one line per segment from the top of the stack down, then the totals
  const kx = colX + colW + (narrow ? 26 : 50), kw = Math.min(C.x + C.w - 10 - kx, 400);
  const fs = narrow ? 14 : 16;
  const rows = [];
  if (budget) rows.push({ sw: 'dash', text: 'Budget', val: money(budget) });
  parts.slice().reverse().forEach(s => rows.push({ sw: s.col, text: s.label, val: (s.hide && !reveal) ? '?' : money(s.cents) }));
  const knowLanded = reveal || (p && p.showLanded);
  rows.push({ sw: null, text: 'Landed cost', val: knowLanded ? money(total) : '?', bold: true, rule: true });
  const oh = overheadPct(parts);
  const knowOverhead = !p || (reveal && idx >= 1);          // problem 1 must not give away problem 2
  rows.push({ sw: 'bracket', text: 'Overhead', val: !knowOverhead ? '?' : (oh === null ? 'no sticker price' : money(total - base) + ' = ' + oh.toFixed(1) + '%') });
  if (budget) rows.push({ sw: null, text: 'Left over', val: reveal ? money(budget - total) : '?', bold: true });
  const rh = Math.min(26, (C.h - 16) / rows.length);
  let y = C.y + 8 + rh / 2;
  rows.forEach(r => {
    if (r.rule) { stroke('silver'); strokeWeight(1); line(kx, y - rh / 2, kx + kw, y - rh / 2); }
    if (r.sw === 'dash') { stroke('navy'); strokeWeight(2); drawingContext.setLineDash([4, 3]); line(kx, y, kx + 14, y); drawingContext.setLineDash([]); }
    else if (r.sw === 'bracket') { stroke('crimson'); strokeWeight(2.5); noFill(); line(kx + 3, y - 6, kx + 9, y - 6); line(kx + 9, y - 6, kx + 9, y + 6); line(kx + 3, y + 6, kx + 9, y + 6); }
    else if (r.sw) { fill(r.sw); stroke('black'); strokeWeight(1); rect(kx, y - 7, 14, 14); }
    strokeWeight(1);
    textSize(fs); textStyle(BOLD);
    const vw = tw(r.val); textStyle(NORMAL);
    lineFit(r.text, kx + 22, y + 1, kw - 22 - vw - 8, { size: fs, bold: r.bold });
    txt(r.val, kx + kw, y + 1, r.val === '?' ? 'dimgray' : 'black', RIGHT, CENTER, fs, true);
    y += rh;
  });
}

// ---------------------------------------------------------------------------
// The formulas (Explore), the problem or the feedback
// ---------------------------------------------------------------------------
function drawText(x, y, w, maxH, size, parts, p) {
  if (!p) {
    const total = sumCents(parts), base = baseCents(parts), oh = overheadPct(parts);
    const d = c => (c / 100).toFixed(2);
    let yy = para('Landed cost = sticker + shipping + tax + fees = ' + parts.map(s => d(s.cents)).join(' + ') + ' = ' + money(total), x, y, w, { size: size }) + 6;
    yy = para('Overhead = (landed − sticker) / sticker × 100 = ' + (oh === null ? 'not defined when the sticker price is 0'
      : '(' + d(total) + ' − ' + d(base) + ') / ' + d(base) + ' × 100 = ' + oh.toFixed(1) + ' percent'), x, yy, w, { size: size }) + 6;
    const note = oh === null ? 'Enter a sticker price above 0 to see the overhead.'
      : 'The extra charges add ' + money(total - base) + ', which is ' + oh.toFixed(1) + ' percent on top of the sticker price.';
    paraFit(note, x, yy, w, maxH - (yy - y), { size: size, bold: true, col: 'navy', tag: 'explore note' });
    return;
  }
  if (phase === 'ask') {
    const tip = 'Type your answer in ' + (p.unit === 'percent' ? 'percent' : 'dollars') + ' and press Check. You get one attempt.';
    const th = para(tip, x, 0, w, { size: narrow ? 14 : 15, measure: true });
    const yy = paraFit(p.text, x, y, w, maxH - th - 4, { size: size, bold: true, tag: 'problem' }) + 4;
    para(tip, x, yy, w, { size: narrow ? 14 : 15, col: 'dimgray' });
    return;
  }
  const ok = isRight(idx);
  const msg = (ok ? 'Correct: ' : 'Not quite. The answer is ') + showAnswer(p) + '. ' + p.why;
  let sz = size;
  const need = z => para(p.text, x, 0, w, { size: z, measure: true }) + 6 + para(msg, x, 0, w, { size: z, measure: true });
  while (sz > 12 && need(sz) > maxH) sz--;
  if (need(sz) > maxH + 1) layoutIssues.push('feedback overflows by ' + Math.round(need(sz) - maxH) + 'px');
  const yy = para(p.text, x, y, w, { size: sz, col: 'dimgray' }) + 6;
  para(msg, x, yy, w, { size: sz, col: ok ? 'darkgreen' : 'firebrick' });
}

// ---------------------------------------------------------------------------
// The final screen
// ---------------------------------------------------------------------------
function drawResults(top) {
  const ok = correctCount >= MASTERY;
  const x = 8, w = canvasWidth - 16;
  fill(255, 255, 255, 235); stroke(200); strokeWeight(1);
  rect(x, top, w, 300, 10);
  let y = top + 10;
  txt('Correct: ' + correctCount + ' of ' + PROBLEMS.length, x + 12, y, 'black', LEFT, TOP, 20, true);
  y += 30;
  y = para(ok ? 'Mastery reached (4 of 5 or better).' : 'Mastery is 4 of 5. Press Try again.', x + 12, y, w - 24,
    { size: 16, bold: true, col: ok ? 'darkgreen' : 'firebrick' }) + 10;
  const fs = narrow ? 14 : 16;
  PROBLEMS.forEach((p, i) => {
    if (i % 2 === 0) { fill('whitesmoke'); noStroke(); rect(x + 6, y, w - 12, 32, 4); }
    drawMark(x + 22, y + 16, isRight(i), 6);
    const ans = p.unit === 'percent' ? p.correct.toFixed(1) + '%' : '$' + p.correct.toFixed(2);
    textSize(fs); textStyle(BOLD);
    const aw = tw(ans); textStyle(NORMAL);
    lineFit((i + 1) + '. ' + p.short, x + 40, y + 17, w - 52 - aw - 12, { size: fs });
    txt(ans, x + w - 12, y + 17, 'black', RIGHT, CENTER, fs, true);
    y += 32;
  });
  y += 8;
  para('The landed cost is the price you really pay. The overhead is measured against the sticker price.', x + 12, y, w - 24, { size: narrow ? 15 : 16, col: 'dimgray' });
}

// ---------------------------------------------------------------------------
// Controls
// ---------------------------------------------------------------------------
const ROW1 = 10, ROW2 = 48, ROW3 = 86;

function layoutControls() {
  modeSelect.position(10, drawHeight + ROW1);
  modeSelect.size(narrow ? 150 : 180);
  actionBtn.position(canvasWidth - (narrow ? 128 : 160), drawHeight + ROW1);
  actionBtn.size(narrow ? 118 : 150);
  ansInput.position(narrow ? 170 : 200, drawHeight + ROW2 - 1);
  ansInput.size(narrow ? 100 : 120);
  // the four Explore amounts: two per row
  const colW = (canvasWidth - 20) / 2, lab = narrow ? 76 : 130;
  fieldInputs.forEach((inp, i) => {
    inp.position(10 + (i % 2) * colW + lab, drawHeight + (i < 2 ? ROW2 : ROW3) - 1);
    inp.size(Math.min(colW - lab - 14, 110));
  });
}

function drawControlLabels() {
  const fs = narrow ? 15 : 16;
  if (mode === 'explore') {
    const colW = (canvasWidth - 20) / 2;
    FIELDS.forEach((f, i) => txt(narrow ? (i === 0 ? 'Sticker:' : f.label + ':') : f.label + ' ($):', 10 + (i % 2) * colW, drawHeight + (i < 2 ? ROW2 : ROW3) + 12, 'black', LEFT, CENTER, fs));
  } else if (phase !== 'done') {
    txt('Your answer (' + (PROBLEMS[idx].unit === 'percent' ? 'percent' : 'USD') + '):', 10, drawHeight + ROW2 + 12, 'black', LEFT, CENTER, fs);
  }
}

function refreshControls() {
  const ex = mode === 'explore';
  const show = (c, on) => { if (on) c.show(); else c.hide(); };
  const able = (c, on) => { if (on) c.removeAttribute('disabled'); else c.attribute('disabled', ''); };
  fieldInputs.forEach(inp => show(inp, ex));
  show(ansInput, !ex && phase !== 'done');
  show(actionBtn, !ex);
  if (ex) return;
  able(ansInput, phase === 'ask');
  if (phase === 'ask') { actionBtn.html('Check'); able(actionBtn, typedValue() !== null); }
  else if (phase === 'feedback') { actionBtn.html(idx === PROBLEMS.length - 1 ? 'See score' : 'Next problem'); able(actionBtn, true); }
  else { actionBtn.html('Try again'); able(actionBtn, true); }
}

function setMode(m) {
  mode = m;
  idx = 0; correctCount = 0; typed = []; phase = 'ask'; ansInput.value('');
  refreshControls();
}

function onAction() {
  if (mode !== 'problems') return;
  if (phase === 'ask') {
    if (typedValue() === null) return;
    typed[idx] = typedValue();                            // one attempt per problem
    if (isRight(idx)) correctCount++;
    phase = 'feedback';
  } else if (phase === 'feedback') {
    ansInput.value('');
    if (idx < PROBLEMS.length - 1) { idx++; phase = 'ask'; } else { phase = 'done'; }
  } else {
    idx = 0; correctCount = 0; typed = []; ansInput.value(''); phase = 'ask';
  }
  refreshControls();
}

// ---------------------------------------------------------------------------
// Text helpers. Words are wrapped by hand so that every block of text knows its own height.
// ---------------------------------------------------------------------------
function tw(s) { return (typeof fontWidth === 'function') ? fontWidth(s) : textWidth(s); }

function setFont(size, bold) { textSize(size); textStyle(bold ? BOLD : NORMAL); }

function wrapLines(str, maxW, size, bold) {
  setFont(size, bold);
  const out = [];
  String(str).split('\n').forEach(par => {
    let ln = '';
    par.split(' ').forEach(word => {
      let wd = word;
      while (tw(wd) > maxW && wd.length > 1) {   // a single word wider than the box
        if (ln) { out.push(ln); ln = ''; }
        let n = wd.length - 1;
        while (n > 1 && tw(wd.substring(0, n)) > maxW) n--;
        out.push(wd.substring(0, n)); wd = wd.substring(n);
      }
      const t = ln ? ln + ' ' + wd : wd;
      if (!ln || tw(t) <= maxW) ln = t; else { out.push(ln); ln = wd; }
    });
    out.push(ln);
  });
  textStyle(NORMAL);
  return out;
}

// draws wrapped text with its top-left corner at (x, y) and returns the y just below it.
// o: size, bold, col, center, lh (line height), lead (a colored label that starts the first line), leadCol, measure
function para(str, x, y, w, o) {
  o = o || {};
  const size = o.size || defaultTextSize;
  const lh = o.lh || Math.round(size * 1.3);
  const full = o.lead ? o.lead + ' ' + str : str;
  const lines = wrapLines(full, w, size, o.bold);
  if (!o.measure) {
    noStroke(); setFont(size, o.bold); textAlign(o.center ? CENTER : LEFT, TOP);
    lines.forEach((ln, i) => {
      if (i === 0 && o.lead && ln.indexOf(o.lead) === 0) {
        fill(o.leadCol || 'black'); text(o.lead, x, y);
        fill(o.col || 'black'); text(ln.substring(o.lead.length), x + tw(o.lead), y);
      } else {
        fill(o.col || 'black'); text(ln, o.center ? x + w / 2 : x, y + i * lh);
      }
    });
    textStyle(NORMAL);
  }
  return y + lines.length * lh;
}

// like para, but steps the text size down (not below o.min) until the text fits in maxH
function paraFit(str, x, y, w, maxH, o) {
  o = Object.assign({}, o || {});
  let size = o.size || defaultTextSize;
  const minSize = o.min || 12;
  const measure = s => para(str, x, y, w, Object.assign({}, o, { size: s, lh: 0, measure: true })) - y;
  while (size > minSize && measure(size) > maxH) size--;
  if (measure(size) > maxH + 1) layoutIssues.push((o.tag || 'text') + ' overflows by ' + Math.round(measure(size) - maxH) + 'px');
  return para(str, x, y, w, Object.assign({}, o, { size: size, lh: 0 }));
}

// one line of text, vertically centered on y (o.align: LEFT, CENTER or RIGHT). The size steps down until the
// line fits maxW. A line that still does not fit is reported in layoutIssues.
function lineFit(str, x, y, maxW, o) {
  o = o || {};
  let size = o.size || defaultTextSize;
  const minSize = o.min || 12;
  setFont(size, o.bold);
  while (size > minSize && tw(str) > maxW) { size--; setFont(size, o.bold); }
  if (tw(str) > maxW + 1) layoutIssues.push('line "' + str + '" is ' + Math.round(tw(str) - maxW) + 'px too wide');
  noStroke(); fill(o.col || 'black'); textAlign(o.align || LEFT, CENTER);
  text(str, x, y);
  textStyle(NORMAL);
}

// a tick (ok) or a cross (not ok), drawn with lines so it looks the same in every font
function drawMark(cx, cy, ok, s) {
  noFill(); strokeWeight(3);
  if (ok) {
    stroke('darkgreen');
    line(cx - s, cy, cx - s * 0.3, cy + s * 0.7);
    line(cx - s * 0.3, cy + s * 0.7, cx + s, cy - s * 0.7);
  } else {
    stroke('firebrick');
    line(cx - s * 0.8, cy - s * 0.8, cx + s * 0.8, cy + s * 0.8);
    line(cx - s * 0.8, cy + s * 0.8, cx + s * 0.8, cy - s * 0.8);
  }
  strokeWeight(1);
}

function txt(str, x, y, col, hAlign, vAlign, size, bold) {
  noStroke();
  fill(col || 'black');
  textAlign(hAlign || LEFT, vAlign || CENTER);
  textSize(size || defaultTextSize);
  textStyle(bold ? BOLD : NORMAL);
  text(str, x, y);
  textStyle(NORMAL);
}

function windowResized() {
  updateCanvasSize();
  resizeCanvas(containerWidth, containerHeight);
  layoutControls();
}

function updateCanvasSize() {
  const container = document.querySelector('main').getBoundingClientRect();
  containerWidth = Math.floor(container.width);
  canvasWidth = containerWidth;
  narrow = canvasWidth < 640;
}
