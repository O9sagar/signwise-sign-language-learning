// SignWise - Web Technology Lab project
// Shortcut for document.querySelector
const $ = s => document.querySelector(s);

// x position of each finger (index, middle, ring, pinky)
const XS = [31, 43, 55, 67];

// Finger shapes: u = up, l = up-left, r = up-right, h = hooked, c = curved, d = folded down
const FP = {
  u: x => `${x},66 ${x},20`,
  l: x => `${x},66 ${x - 11},22`,
  r: x => `${x},66 ${x + 11},22`,
  h: x => `${x},66 ${x},44 ${x + 6},36`,
  c: x => `${x},66 ${x + 2},34 ${x + 9},26`,
  d: x => `${x},66 ${x},60`
};

// Thumb positions
const TP = {
  side: "29,98 27,66",
  out: "30,98 8,80",
  across: "30,92 62,84",
  pinch: "30,96 33,56",
  under: "34,100 56,92",
  under3: "34,100 68,92",
  mid: "30,96 48,56",
  between: "30,96 40,62",
  cc: "30,98 12,80 14,52"
};

// Each letter: [fingers (index, middle, ring, pinky), thumb, rotation, guide text, needs motion]
const AL = {
  A: ["dddd","side",0,"Make a fist with your thumb resting against the side."],
  B: ["uuuu","across",0,"Fingers straight up and together; thumb folded across the palm."],
  C: ["cccc","cc",0,"Curve your fingers and thumb into the shape of a “C”."],
  D: ["uddd","pinch",0,"Index finger up; other fingers touch the thumb."],
  E: ["hhhh","under",0,"Bend your fingers down and tuck the thumb underneath."],
  F: ["duuu","pinch",0,"Touch thumb and index finger; other three fingers up."],
  G: ["uddd","side",-90,"Index finger and thumb point sideways, parallel."],
  H: ["uudd","side",-90,"Index and middle fingers point sideways together."],
  I: ["dddu","across",0,"Make a fist and raise your little finger."],
  J: ["dddu","across",0,"Sign “I”, then draw a J in the air with the pinky.",1],
  K: ["urdd","mid",0,"Index up, middle finger out; thumb touches the middle finger."],
  L: ["uddd","out",0,"Index finger up and thumb out to form an “L”."],
  M: ["dddd","under3",0,"Fist with the thumb tucked under three fingers."],
  N: ["dddd","under",0,"Fist with the thumb tucked under two fingers."],
  O: ["hhhh","pinch",0,"Fingertips meet the thumb to make an “O”."],
  P: ["urdd","mid",180,"Like “K”, but the hand points downward."],
  Q: ["uddd","side",180,"Like “G”, but the hand points downward."],
  R: ["rldd","across",0,"Cross your middle finger over your index finger."],
  S: ["dddd","across",0,"Fist with the thumb wrapped across the front."],
  T: ["dddd","between",0,"Fist with the thumb tucked between index and middle."],
  U: ["uudd","across",0,"Index and middle fingers up and held together."],
  V: ["lrdd","across",0,"Index and middle fingers up and apart — a peace sign."],
  W: ["lurd","across",0,"Index, middle and ring fingers up and spread."],
  X: ["hddd","across",0,"Fist with the index finger bent like a hook."],
  Y: ["dddu","out",0,"Extend your thumb and little finger; fold the rest."],
  Z: ["uddd","side",0,"Point the index finger and draw a “Z” in the air.",1],
};

// draws a simple SVG hand from the data above
function hand(k, w = 110) {
  const [f, t, r] = AL[k];
  const fingers = [...f].map((c, i) => `<polyline points="${FP[c](XS[i])}"/>`).join("");
  const thumb = `<polyline points="${TP[t]}"/>`;
  return `<svg viewBox="-6 4 112 112" width="${w}" role="img" aria-label="Hand shape for letter ${k}">
    <g transform="rotate(${r} 50 66)" fill="none" stroke-linecap="round" stroke-linejoin="round">
      <g class="o">${fingers}</g>
      <rect x="22" y="58" width="54" height="52" rx="16" fill="var(--ol)" stroke="none"/>
      <g class="s">${fingers}</g>
      <rect x="26" y="62" width="46" height="44" rx="13" fill="var(--skin)" stroke="none"/>
      <g class="o">${thumb}</g>
      <g class="s">${thumb}</g>
    </g>
  </svg>`;
}

// Alphabet cards
$("#abc").innerHTML = Object.keys(AL).map(k => `
  <article class="card letter">
    ${AL[k][4] ? '<span class="mo">motion</span>' : ""}
    ${hand(k)}
    <h3>${k}</h3>
    <p>${AL[k][3]}</p>
  </article>`).join("");

// Vocabulary: [category, emoji (not shown), word, how to sign it]
const V = [
  // Greetings
  ["Greetings","👋","Hello","Flat hand at your forehead like a salute, then move it outward."],
  ["Greetings","🙏","Thank you","Fingertips of a flat hand touch your chin, then move forward toward the person."],
  ["Greetings","🤝","Please","Flat hand makes small circles on your chest."],
  ["Greetings","😔","Sorry","Make a fist and rub it in circles on your chest."],
  ["Greetings","👍","Yes","Make a fist and nod it up and down like a head nodding."],
  ["Greetings","🙅","No","Tap your index and middle fingers against your thumb, like a closing beak."],
  ["Greetings","🖐️","Goodbye","Hold up an open hand and fold the fingers down and up, like a wave."],
  // Family
  ["Family","👩","Mother","Thumb of an open hand taps your chin."],
  ["Family","👨","Father","Thumb of an open hand taps your forehead."],
  ["Family","👫","Friend","Hook your index fingers together, then switch which one is on top."],
  ["Family","🏠","Family","Make “F” hands and swing them outward in a circle until the pinky sides meet."],
  ["Family","👶","Baby","Cradle your arms as if holding a baby and rock them side to side."],
  // Feelings
  ["Feelings","😊","Happy","Flat hands brush upward on your chest again and again."],
  ["Feelings","😢","Sad","Open hands in front of your face; drop them down with a sad expression."],
  ["Feelings","❤️","Love","Cross both fists over your chest like a hug."],
  ["Feelings","🤟","I love you","Extend your thumb, index finger and little finger together."],
  // Daily Life
  ["Daily Life","🍽️","Eat","Bunched fingertips tap your mouth."],
  ["Daily Life","🥤","Drink","Shape a “C” with your hand and tilt it toward your mouth."],
  ["Daily Life","💧","Water","Make a “W” (three fingers) and tap it on your chin."],
  ["Daily Life","🆘","Help","Rest a thumbs-up fist on your flat palm and lift both upward."],
  ["Daily Life","📚","Learn","Pick up knowledge from your flat palm and bring it to your forehead."],
  ["Daily Life","🏷️","Name","Make “H” hands (two fingers) and tap them crosswise twice."],
];
$("#cw").textContent = V.length;
const cats = ["All", ...new Set(V.map(v => v[0]))];

// category buttons + flip cards
function showV(c) {
  $("#chips").innerHTML = cats.map(x =>
    `<button class="chip${x == c ? " on" : ""}" data-c="${x}">${x}</button>`).join("");
  $("#vg").innerHTML = V.filter(v => c == "All" || v[0] == c).map(v => `
    <button class="flip"><span class="in">
      <span class="f fr"><h3>${v[2]}</h3><small>Tap to see how</small></span>
      <span class="f bk"><h4>${v[2]}</h4>${v[3]}</span>
    </span></button>`).join("");
  document.querySelectorAll(".flip").forEach(b => b.onclick = () => b.classList.toggle("on"));
  document.querySelectorAll("#chips .chip").forEach(b => b.onclick = () => showV(b.dataset.c));
}
showV("All");

// Fingerspelling: turn the typed text into hand signs
function spell() {
  const t = $("#nm").value.toUpperCase();
  $("#out").innerHTML = [...t].map(c =>
    c in AL ? `<div class="mini">${hand(c, 72)}<b>${c}</b></div>`
    : c == " " ? '<i class="gap"></i>' : ""
  ).join("") || '<p class="sub">Type a name above…</p>';
}
$("#nm").oninput = spell;
spell();

// simple shuffle helper used by the quiz
const sh = a => [...a].sort(() => Math.random() - .5);
let Q = {};

// start a new round: "l" = guess the letter, "w" = match the sign
function start(m) {
  Q = { m, n: 0, s: 0 };
  $("#t1").classList.toggle("on", m == "l");
  $("#t2").classList.toggle("on", m == "w");
  ask();
}

// show the next question (or the final score after 10)
function ask() {
  const box = $("#qz");
  if (Q.n == 10) {
    const msg = Q.s >= 8 ? "Fantastic!" : Q.s >= 5 ? "Good job!" : "Keep practising!";
    box.innerHTML = `<div class="res"><h3>${msg}</h3>
      <p>You scored <b>${Q.s} / 10</b></p>
      <button class="btn" id="again">Play again</button></div>`;
    $("#again").onclick = () => start(Q.m);
    return;
  }
  let q, opts, ans;
  if (Q.m == "l") {
    const ks = Object.keys(AL);
    ans = ks[Math.random() * 26 | 0];
    opts = sh([ans, ...sh(ks.filter(k => k != ans)).slice(0, 3)]);
    q = `<div class="big">${hand(ans, 170)}</div><p>Which letter is this?</p>`;
  } else {
    const v = V[Math.random() * V.length | 0];
    ans = v[2];
    opts = sh([ans, ...sh(V.map(x => x[2]).filter(x => x != ans)).slice(0, 3)]);
    q = `<p class="desc">“${v[3]}”</p><p>Which word is being signed?</p>`;
  }
  box.innerHTML = `<div class="bar"><i style="width:${Q.n * 10}%"></i></div>
    <small>Question ${Q.n + 1} of 10 · Score ${Q.s}</small>${q}
    <div class="opts">${opts.map(o => `<button class="opt" data-a="${o}">${o}</button>`).join("")}</div>
    <p id="fb"></p>`;
  box.querySelectorAll(".opt").forEach(b => b.onclick = () => {
    const ok = b.dataset.a == ans;
    if (ok) Q.s++;
    box.querySelectorAll(".opt").forEach(x => {
      x.disabled = true;
      if (x.dataset.a == ans) x.classList.add("ok");
    });
    if (!ok) b.classList.add("no");
    $("#fb").textContent = ok ? "Correct!" : "Not quite. Answer: " + ans;
    Q.n++;
    setTimeout(ask, 1200);
  });
}
$("#t1").onclick = () => start("l");
$("#t2").onclick = () => start("w");
start("l");

// click a letter card to highlight it
document.querySelectorAll(".letter").forEach(c => c.onclick = () => c.classList.toggle("pick"));

// hero: spell the word SIGN
$("#hh").innerHTML = [..."SIGN"].map(c => `<div class="mini">${hand(c, 84)}<b>${c}</b></div>`).join("");
