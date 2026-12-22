import { M } from "./master.mjs?v=0.3.0";
import { Game, time } from "./game.mjs?v=0.3.0";
import { fit, render, bloom, preview } from "./render.mjs?v=0.3.0";
const $ = (s) => document.querySelector(s);
const glyphs = {
  N: "M0 32V0H9L23 18V0H32V32H23L9 14V32Z",
  O: "M0 7L7 0H32V25L25 32H0ZM9 10V24H21L23 22V8H11Z",
  V: "M0 0H10L16 21L22 0H32L21 32H11Z",
  A: "M0 32L11 0H21L32 32H22L21 27H11L10 32ZM13 20H19L16 9Z",
  B: "M0 0H27L32 5V13L28 16L32 19V27L27 32H0ZM9 7V13H22V7ZM9 19V25H22V19Z",
  L: "M0 0H10V24H30V32H0Z",
  M: "M0 32V0H9L16 12L23 0H32V32H23V15L16 26L9 15V32Z",
};
document.title = M.title;
$("#version").textContent = "v" + M.version;
$("h1").ariaLabel = M.title;
if ([...M.title].every((v) => glyphs[v] || v === " "))
  $("h1").innerHTML = [...M.title]
    .map((v) =>
      v === " "
        ? "<i></i>"
        : '<svg viewBox="0 0 32 32"><path fill-rule="evenodd" d="' +
          glyphs[v] +
          '"/></svg>',
    )
    .join("");
else $("h1").textContent = M.title;
const key = "capybara-games2.v1";
let best = 0,
  prefs = { ...M.defaults, colors: [...M.defaults.colors] };
try {
  const data = JSON.parse(localStorage.getItem(key));
  if (Number.isSafeInteger(data.best) && data.best >= 0) best = data.best;
  for (const k of ["gain", "offset"]) {
    const input = $("#" + k);
    if (
      Number.isFinite(data[k]) &&
      data[k] >= +input.min &&
      data[k] <= +input.max
    )
      prefs[k] = data[k];
  }
  if (typeof data.sound === "boolean") prefs.sound = data.sound;
  if (
    Array.isArray(data.colors) &&
    data.colors.length === 4 &&
    data.colors.every(
      (i) => Number.isInteger(i) && i >= 0 && i < M.palette.length,
    )
  )
    prefs.colors = data.colors;
} catch {}
function store() {
  try {
    localStorage.setItem(key, JSON.stringify({ ...prefs, best }));
  } catch {}
}
let audio,
  lastSound = {};
function unlock() {
  if (!prefs.sound) return;
  try {
    audio ??= new (window.AudioContext || window.webkitAudioContext)();
    audio.resume().catch(() => {});
  } catch {}
}
function beep(name) {
  if (!audio || !prefs.sound) return;
  const t = audio.currentTime;
  if (t - lastSound[name] < 0.04) return;
  lastSound[name] = t;
  const [start, end, len, volume] = M.audio.tones[name],
    o = audio.createOscillator(),
    g = audio.createGain();
  o.frequency.setValueAtTime(start, t);
  o.frequency.exponentialRampToValueAtTime(end, t + len);
  g.gain.setValueAtTime(M.audio.volume * volume, t);
  g.gain.exponentialRampToValueAtTime(0.0001, t + len);
  o.connect(g).connect(audio.destination);
  o.start(t);
  o.stop(t + len);
}
const field = $("#field"),
  hearts = $("#hearts"),
  progress = $("#progress");
let state,
  g,
  c,
  drag,
  last,
  acc = 0,
  hud = "";
function update() {
  progress.style.transform = "scaleX(" + (1 - g.elapsed / M.waveSeconds) + ")";
  const clock = time(g.t),
    id = [clock, g.life, g.wave].join("/");
  if (id === hud) return;
  hud = id;
  $("strong").textContent = clock;
  hearts.innerHTML = Array.from({ length: M.lives }, (_, i) => {
    const col = i < g.life ? "#ff648d" : "#444d58";
    return (
      '<svg viewBox="-11 -11 22 22"><path fill="' +
      col +
      '" d="M0 9C-20 -4 -6 -13 0 -6C6 -13 20 -4 0 9Z"/></svg>'
    );
  }).join("");
  hearts.ariaLabel = g.life + " / " + M.lives;
  $("#number").textContent = "WAVE " + String(g.wave + 1).padStart(2, "0");
  const direction =
    g.pattern.family === 0
      ? ""
      : g.pattern.family === 1
        ? g.fromBottom
          ? " ↑"
          : " ↓"
        : g.mirror
          ? " ←"
          : " →";
  $("#pattern").textContent = g.pattern.name + direction;
}
function resize() {
  drag = null;
  if (state === "home") c = fit($("#art"));
  else if (state === "settings") c = fit($("#preview"));
  else {
    c = fit(field);
    if (g) {
      g.h = c.h;
      g.move(0, 0);
      g.oldY = g.y;
      render(c, g, prefs.colors);
    }
  }
}
function show(s) {
  state = s;
  drag = null;
  last = null;
  acc = 0;
  for (const el of document.querySelectorAll("section"))
    el.hidden = el.id !== s;
  document.querySelectorAll("b").forEach((el) => (el.textContent = time(best)));
  resize();
}
function start() {
  unlock();
  g = null;
  show("play");
  g = new Game(c.h, prefs.offset, beep);
  hud = "";
  update();
}
function dialog(s, caption, title, action, leave) {
  state = s;
  drag = null;
  $("#overlay").hidden = false;
  $("#message").textContent = caption;
  $("h2").textContent = title;
  $("#action").textContent = action;
  $("#leave").textContent = leave;
  $("#overlay .best").hidden = s !== "result";
}
function pause() {
  if (state === "play")
    dialog("pause", "PAUSED", "一時停止", "再開", "タイトルへ戻る");
}
function finish() {
  const record = Math.floor(g.t) > best;
  if (record) {
    best = Math.floor(g.t);
    store();
    $("#overlay b").textContent = time(best);
  }
  dialog(
    "result",
    record ? "NEW BEST" : "TIME",
    time(g.t),
    "再挑戦",
    "タイトルへ戻る",
  );
}
$(".start").onclick = start;
$("#stop").onpointerdown = (event) => {
  event.preventDefault();
  pause();
};
$("#stop").onclick = pause;
$("#action").onclick = () => {
  if (state === "result") start();
  else if (state === "confirm") {
    state = "play";
    pause();
  } else {
    unlock();
    show("play");
  }
};
$("#leave").onclick = () => {
  if (state === "pause")
    dialog(
      "confirm",
      "QUIT",
      "プレイを終了しますか？",
      "キャンセル",
      "終了してタイトルへ",
    );
  else show("home");
};
window.addEventListener("resize", resize);
document.addEventListener("visibilitychange", () => {
  if (document.hidden) pause();
});
window.addEventListener("pagehide", pause);
window.addEventListener("blur", pause);
field.oncontextmenu = (e) => e.preventDefault();
field.onpointerdown = (e) => {
  if (state !== "play" || drag) return;
  field.setPointerCapture(e.pointerId);
  drag = {
    id: e.pointerId,
    x: e.clientX,
    y: e.clientY,
    scale: M.width / field.clientWidth,
  };
};
field.onpointermove = (e) => {
  if (!drag || e.pointerId !== drag.id) return;
  const k = drag.scale * prefs.gain;
  // Map the ship to a virtual finger position. Rebase on every
  // touch, tapering the separation to zero at the bottom boundary.
  const bottom = g.h - M.radius;
  const offset = Math.min(bottom / 3, prefs.offset);
  const start = bottom - 2 * offset;
  const finger = g.y + Math.min(offset, (bottom - g.y) / 2);
  const target = finger + (e.clientY - drag.y) * k;
  const y =
    target <= start + offset ? target - offset : bottom - 2 * (bottom - target);
  g.move((e.clientX - drag.x) * k, y - g.y);
  drag.x = e.clientX;
  drag.y = e.clientY;
};
field.onpointerup =
  field.onpointercancel =
  field.onlostpointercapture =
    (e) => {
      if (drag?.id === e.pointerId) drag = null;
    };
let tab = 0;
const swatch = (i) =>
  i === 22
    ? "linear-gradient(125deg,red,yellow,lime,cyan,blue,magenta)"
    : i === 23
      ? "conic-gradient(#ff527d 25%,#fcea6e 25% 50%,#5cfbc1 50% 75%,#a398ff 75%)"
      : M.palette[i];
const tabs = ["自機", "縦の波", "横の波", "放射"].map((name, i) => {
  const b = document.createElement("button");
  b.textContent = name;
  b.onclick = () => {
    tab = i;
    sync();
  };
  $("nav").append(b);
  return b;
});
const choices = M.palette.map((v, i) => {
  const b = document.createElement("button");
  b.style.background = swatch(i);
  b.ariaLabel =
    i < 21
      ? ["赤", "橙", "黄", "緑", "水色", "青", "紫"][Math.floor(i / 3)] +
        [" 薄い", " 標準", " 濃い"][i % 3]
      : i === 21
        ? "白"
        : v;
  b.onclick = () => {
    prefs.colors[tab] = i;
    sync();
  };
  $("#palette").append(b);
  return b;
});
function sync() {
  tabs.forEach((b, i) => {
    b.setAttribute("aria-pressed", tab === i);
    b.style.setProperty("--color", swatch(prefs.colors[i]));
  });
  choices.forEach((b, i) =>
    b.setAttribute("aria-pressed", i === prefs.colors[tab]),
  );
  for (const k of ["gain", "offset"]) {
    const r = $("#" + k);
    r.value = prefs[k];
    r.nextElementSibling.value =
      k === "gain" ? prefs[k].toFixed(2) + "×" : prefs[k] + " px";
  }
  $("#sound").checked = prefs.sound;
}
$("#settings").oninput = (e) => {
  const r = e.target;
  prefs[r.id] = r.type === "checkbox" ? r.checked : +r.value;
  sync();
};
$("#config").onclick = () => {
  sync();
  show("settings");
};
$("#reset").onclick = () => {
  prefs = { ...M.defaults, colors: [...M.defaults.colors] };
  sync();
};
$("#save").onclick = () => {
  store();
  show("home");
};
function frame(now) {
  const delta = last === null ? 0 : Math.min(0.15, (now - last) / 1000);
  last = now;
  if (state === "home") bloom(c, now / 1000);
  if (state === "settings") preview(c, now / 1000, prefs.colors);
  if (state === "play") {
    acc += delta;
    while (acc >= M.step && g.life) {
      g.step();
      acc -= M.step;
    }
    update();
    render(c, g, prefs.colors);
    if (!g.life) finish();
  }
  requestAnimationFrame(frame);
}
show("home");
requestAnimationFrame(frame);
