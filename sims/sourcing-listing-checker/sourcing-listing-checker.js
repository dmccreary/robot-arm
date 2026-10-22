// Sourcing Listing Checker - p5.js MicroSim
// CANVAS_HEIGHT: 524
// Learning objective (Analyze, differentiate): differentiate eight parts listings as Buy, Check first or Avoid by
// comparing each with the bill of materials, with at least 7 of 8 correct on the first attempt. Evidence: the
// verdict committed for each listing. Reading the reference plan in Explore mode is exploration, not evidence.
// The listings are illustrative. The reference values (the $13.89 STS3215, the 5 V supply for 7.4 V motors, the
// 12 V supply of 5 A or more for 12 V motors, the 48 V supply of the B601-RS) are the ones quoted in Chapter 6.
// MicroSim template version 2026.03

let containerWidth;
let canvasWidth = 400;
let drawHeight = 440;
let controlHeight = 84;
let canvasHeight = drawHeight + controlHeight;
let containerHeight = canvasHeight;
let defaultTextSize = 16;
let narrow = false;

// the reference plan every listing is compared with
const PLAN = [
  { lead: 'Build:', text: 'SO-ARM101, the current revision' },
  { lead: 'Servos:', text: 'STS3215, 7.4 V, serial bus. BOM line: 1/345 gear (C001), $13.89 each' },
  { lead: 'Power supply:', text: '5 V, with a 5.5 × 2.1 mm barrel jack' },
  { lead: 'Control boards:', text: 'for serial bus servos' }
];
const VERDICTS = ['Buy', 'Check first', 'Avoid'];
const MEANINGS = [
  'It matches the plan on every checked field.',
  'A genuine part that conflicts with the plan, or that leaves a key field unstated.',
  'The evidence points to a counterfeit, an incompatible bus or the wrong revision.'
];

// eight listings, in fixed order. verdict indexes VERDICTS; planRow is the plan line that decides it (-1 when
// the deciding fact is in the note); field names what decided it.
const LISTINGS = [
  { text: 'STS3215 servo, 7.4 V, 1/345 gear, model C001, $13.89', note: '', verdict: 0, planRow: 1,
    field: 'model, voltage, gear ratio and price', short: 'STS3215, 7.4 V, C001, $13.89',
    why: 'It matches the BOM line in model, voltage, gear ratio and price.' },
  { text: 'Bus servo, compatible with SO-ARM, $4.99, no model number or gear ratio given', note: '', verdict: 2, planRow: 1,
    field: 'price and model number', short: 'Bus servo at $4.99, no model',
    why: 'The price is far below the BOM\'s $13.89 and the listing names no model, which are signs of a counterfeit or a wrong part.' },
  { text: 'STS3215 servo, 12 V version, 1/345 gear, $17.50', note: '', verdict: 1, planRow: 2,
    field: 'voltage', short: 'STS3215, 12 V version',
    why: 'It is a genuine option, but it needs a 12 V supply of 5 A or more, which the plan does not have.' },
  { text: 'SO-ARM101 motor kit, 12 servos, boards and cables', note: 'The listing has no line about printed parts.', verdict: 1, planRow: -1,
    field: 'what the kit includes', short: 'Motor kit, printed parts not stated',
    why: 'The listing does not say whether the printed frame is included, and it must be stated before paying.' },
  { text: 'Power supply, 5 V, 4 A, 5.5 × 2.1 mm barrel plug, polarity diagram shown', note: '', verdict: 0, planRow: 2,
    field: 'voltage, plug and polarity', short: '5 V supply, 5.5 × 2.1 mm plug',
    why: 'It matches the plan\'s voltage and plug, and the polarity is documented.' },
  { text: 'Motor control board, works with any servo', note: 'The photographs show three-pin PWM headers only.', verdict: 2, planRow: 3,
    field: 'bus type', short: 'Board with PWM headers only',
    why: 'PWM headers drive hobby servos, not serial bus servos.' },
  { text: 'SO-ARM100 printed parts, old version', note: 'You are buying for an SO-ARM101 build.', verdict: 2, planRow: 0,
    field: 'revision', short: 'SO-ARM100 printed parts',
    why: 'The SO-ARM101 changed the wiring and assembly, so the older printed parts are the wrong revision.' },
  { text: 'reBot-DevArm B601-RS, 48 V', note: 'For this listing only, the plan has a 24 V power supply.', verdict: 1, planRow: -1,
    field: 'supply voltage', short: 'B601-RS, 48 V, on a 24 V plan',
    why: 'The arm is genuine, but it needs a 48 V supply, so the plan must change before ordering.' }
];
const MASTERY = 7;

// controls
let modeSelect, nextBtn, verdictBtns = [];

// state
let mode = 'explore';              // 'explore' or 'listings'
let phase = 'ask';                 // listings: 'ask', 'feedback' or 'done'
let idx = 0, correctCount = 0;
let picks = [];                    // committed verdict for each listing
let layoutIssues = [];             // text that did not fit its box this frame (empty when the layout is healthy)

function setup() {
  updateCanvasSize(); // must be first
  const canvas = createCanvas(containerWidth, containerHeight);
  canvas.parent(document.querySelector('main'));
  textSize(defaultTextSize);

  modeSelect = createSelect();
  modeSelect.option('Explore: the plan', 'explore');
  modeSelect.option('Listings (8)', 'listings');
  modeSelect.selected('explore');
  modeSelect.changed(() => setMode(modeSelect.value()));

  nextBtn = createButton('Next listing');
  nextBtn.mouseClicked(onNext);
  VERDICTS.forEach((v, i) => {
    const b = createButton(v);
    b.mouseClicked(() => onVerdict(i));
    verdictBtns.push(b);
  });

  layoutControls();
  refreshControls();
  describe('A reference plan for an SO-ARM101 build is listed: the servos, the power supply and the control ' +
    'boards. Eight shop listings are shown one at a time beside it. The learner gives each a verdict of Buy, ' +
    'Check first or Avoid and reads the reason.');
}

function draw() {
  updateCanvasSize();
  layoutIssues = [];
  fill('aliceblue'); stroke('silver'); strokeWeight(1);
  rect(0, 0, canvasWidth, drawHeight);
  fill('white');
  rect(0, drawHeight, canvasWidth, controlHeight);

  txt('Sourcing Listing Checker', canvasWidth / 2, 8, 'black', CENTER, TOP, narrow ? 20 : 24, true);
  const size = narrow ? 15 : 16, sy = narrow ? 36 : 42;
  if (mode === 'listings') {
    txt(phase === 'done' ? 'All 8 listings done' : 'Listing ' + (idx + 1) + ' of ' + LISTINGS.length, 10, sy, 'black', LEFT, TOP, size, true);
    txt('Correct: ' + correctCount + ' of ' + LISTINGS.length, canvasWidth - 10, sy, 'black', RIGHT, TOP, size, true);
  } else {
    txt('Explore: read the plan and the verdicts', 10, sy, 'black', LEFT, TOP, size, true);
  }
  const top = sy + size + 8;
  if (mode === 'listings' && phase === 'done') { drawResults(top); return; }

  const x = 8, w = canvasWidth - 16;
  const marked = (mode === 'listings' && phase === 'feedback') ? LISTINGS[idx].planRow : -1;
  let y = drawPlan(x, top, w, marked) + 6;
  if (mode === 'explore') drawMeanings(x, y, w, drawHeight - y - 6, size);
  else {
    y = drawListing(x, y, w, size) + 6;
    drawVerdictText(x, y, w, drawHeight - y - 6, size);
  }
}

// ---------------------------------------------------------------------------
// The reference plan. After a commitment, the line that decided the verdict is marked.
// ---------------------------------------------------------------------------
function drawPlan(x, y, w, marked) {
  const fs = narrow ? 14 : 16, pad = 8, lh = Math.round(fs * 1.3);
  // measure, draw the box, then draw the text
  let h = pad + 22;
  const heights = PLAN.map(p => para(p.text, 0, 0, w - 2 * pad - 12, { size: fs, lead: p.lead, measure: true }));
  heights.forEach(v => { h += v + 3; });
  h += pad - 3;
  fill('white'); stroke('gray'); strokeWeight(1);
  rect(x, y, w, h, 8);
  txt('Reference plan', x + pad + 2, y + pad + 9, 'black', LEFT, CENTER, fs + 1, true);
  let yy = y + pad + 22;
  PLAN.forEach((p, i) => {
    if (i === marked) {
      fill('lemonchiffon'); stroke('darkorange'); strokeWeight(2);
      rect(x + 4, yy - 2, w - 8, heights[i] + 3, 5);
      strokeWeight(1);
    }
    para(p.text, x + pad + 4, yy, w - 2 * pad - 12, { size: fs, lead: p.lead, leadCol: 'navy' });
    yy += heights[i] + 3;
  });
  return y + h;
}

// Explore: what each verdict means
function drawMeanings(x, y, w, maxH, size) {
  fill(255, 255, 255, 235); stroke(200); strokeWeight(1);
  rect(x, y, w, maxH, 10);
  const tx = x + 10, tw2 = w - 20, bottom = y + maxH - 8;
  let yy = y + 8;
  yy = para('Compare each listing with the plan.', tx, yy, tw2, { size: size, bold: true }) + 6;
  VERDICTS.forEach((v, i) => { yy = para(MEANINGS[i], tx, yy, tw2, { size: size, lead: v + ':', leadCol: 'navy' }) + 5; });
  yy += 2;
  paraFit('When you are ready, choose Listings in the menu below. The listings are illustrative.', tx, yy, tw2, bottom - yy, { size: narrow ? 14 : 15, col: 'dimgray', tag: 'explore note' });
}

// ---------------------------------------------------------------------------
// The listing card, drawn like an entry in a web shop
// ---------------------------------------------------------------------------
function drawListing(x, y, w, size) {
  const L = LISTINGS[idx], pad = 10, ts = size + 1, ns = narrow ? 14 : 15;
  const head = 'Listing ' + (idx + 1) + ' (illustrative)';
  let h = pad + 20 + para('“' + L.text + '”', 0, 0, w - 2 * pad, { size: ts, bold: true, measure: true });
  if (L.note) h += 4 + para(L.note, 0, 0, w - 2 * pad, { size: ns, lead: 'You notice:', measure: true });
  h += pad;
  fill('ivory'); stroke('darkgoldenrod'); strokeWeight(2);
  rect(x, y, w, h, 8);
  strokeWeight(1);
  txt(head, x + pad, y + pad + 8, 'dimgray', LEFT, CENTER, 14);
  let yy = y + pad + 20;
  yy = para('“' + L.text + '”', x + pad, yy, w - 2 * pad, { size: ts, bold: true });
  if (L.note) para(L.note, x + pad, yy + 4, w - 2 * pad, { size: ns, lead: 'You notice:', leadCol: 'saddlebrown' });
  return y + h;
}

function drawVerdictText(x, y, w, maxH, size) {
  fill(255, 255, 255, 235); stroke(200); strokeWeight(1);
  rect(x, y, w, maxH, 10);
  const tx = x + 10, tw2 = w - 20, room = maxH - 16;
  const L = LISTINGS[idx];
  if (phase === 'ask') {
    const yy = para('What is your verdict on this listing?', tx, y + 8, tw2, { size: size, bold: true }) + 4;
    paraFit('Press Buy, Check first or Avoid below. You get one attempt.', tx, yy, tw2, room - (yy - y - 8), { size: size, col: 'dimgray', tag: 'prompt' });
    return;
  }
  const ok = picks[idx] === L.verdict;
  const msg = (ok ? 'Correct: ' + VERDICTS[L.verdict] + '. ' : 'Not quite. This listing is “' + VERDICTS[L.verdict] + '”. ') + L.why;
  const decided = 'What decided it: ' + L.field + '.';
  let sz = size;
  const need = z => para(msg, tx, 0, tw2, { size: z, measure: true }) + 6 + para(decided, tx, 0, tw2, { size: z, bold: true, measure: true });
  while (sz > 12 && need(sz) > room) sz--;
  if (need(sz) > room + 1) layoutIssues.push('feedback overflows by ' + Math.round(need(sz) - room) + 'px');
  const yy = para(msg, tx, y + 8, tw2, { size: sz, col: ok ? 'darkgreen' : 'firebrick' }) + 6;
  para(decided, tx, yy, tw2, { size: sz, bold: true });
}

// ---------------------------------------------------------------------------
// The final screen
// ---------------------------------------------------------------------------
function drawResults(top) {
  const ok = correctCount >= MASTERY;
  const x = 8, w = canvasWidth - 16;
  fill(255, 255, 255, 235); stroke(200); strokeWeight(1);
  rect(x, top, w, drawHeight - top - 8, 10);
  let y = top + 10;
  txt('Correct: ' + correctCount + ' of ' + LISTINGS.length, x + 12, y, 'black', LEFT, TOP, 20, true);
  y += 30;
  y = para(ok ? 'Mastery reached (7 of 8 or better).' : 'Mastery is 7 of 8. Press Try again.', x + 12, y, w - 24,
    { size: 16, bold: true, col: ok ? 'darkgreen' : 'firebrick' }) + 8;
  const fs = narrow ? 14 : 16, cV = x + w - 10;
  txt('Listing', x + 40, y + 10, 'dimgray', LEFT, CENTER, fs, true);
  txt('Verdict', cV, y + 10, 'dimgray', RIGHT, CENTER, fs, true);
  y += 26;
  const rowH = Math.min(34, (drawHeight - 16 - y) / LISTINGS.length);
  LISTINGS.forEach((L, i) => {
    const cy = y + rowH / 2;
    if (i % 2 === 0) { fill('whitesmoke'); noStroke(); rect(x + 6, y, w - 12, rowH, 4); }
    drawMark(x + 22, cy, picks[i] === L.verdict, 6);
    textSize(fs); textStyle(BOLD);
    const vw = tw('Check first'); textStyle(NORMAL);
    lineFit((i + 1) + '. ' + L.short, x + 40, cy + 1, cV - vw - 10 - (x + 40), { size: fs });
    txt(VERDICTS[L.verdict], cV, cy + 1, 'black', RIGHT, CENTER, fs, true);
    y += rowH;
  });
}

// ---------------------------------------------------------------------------
// Controls
// ---------------------------------------------------------------------------
const ROW1 = 10, ROW2 = 48;

function layoutControls() {
  modeSelect.position(10, drawHeight + ROW1);
  modeSelect.size(narrow ? 170 : 200);
  nextBtn.position(canvasWidth - (narrow ? 128 : 160), drawHeight + ROW1);
  nextBtn.size(narrow ? 118 : 150);
  const gap = narrow ? 8 : 12, bw = Math.min(170, (canvasWidth - 20 - 2 * gap) / 3);
  verdictBtns.forEach((b, i) => { b.position(10 + i * (bw + gap), drawHeight + ROW2); b.size(bw, 26); });
}

function refreshControls() {
  const quiz = mode === 'listings';
  const able = (c, on) => { if (on) c.removeAttribute('disabled'); else c.attribute('disabled', ''); };
  verdictBtns.forEach(b => { if (quiz && phase !== 'done') b.show(); else b.hide(); able(b, phase === 'ask'); });
  if (quiz) nextBtn.show(); else nextBtn.hide();
  nextBtn.html(phase === 'done' ? 'Try again' : (idx === LISTINGS.length - 1 ? 'See score' : 'Next listing'));
  able(nextBtn, phase !== 'ask');
}

function setMode(m) {
  mode = m;
  idx = 0; correctCount = 0; picks = []; phase = 'ask';
  refreshControls();
}

function onVerdict(i) {
  if (mode !== 'listings' || phase !== 'ask') return;
  picks[idx] = i;                                         // one attempt per listing
  if (i === LISTINGS[idx].verdict) correctCount++;
  phase = 'feedback';
  refreshControls();
}

function onNext() {
  if (mode !== 'listings') return;
  if (phase === 'feedback') { if (idx < LISTINGS.length - 1) { idx++; phase = 'ask'; } else { phase = 'done'; } }
  else if (phase === 'done') { idx = 0; correctCount = 0; picks = []; phase = 'ask'; }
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
