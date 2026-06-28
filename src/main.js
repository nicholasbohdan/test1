import "./styles.css";
import { inviteConfig as defaultConfig } from "./config.js";

const clone = (v) => JSON.parse(JSON.stringify(v));
const config = clone(defaultConfig);
const state = { scene: 0, timer: null, playing: false, muted: true, started: false };

const app = document.querySelector("#app");

function daysUntil(iso) {
  const target = new Date(iso).getTime();
  const now = Date.now();
  const diff = Math.max(0, target - now);
  return {
    days: Math.floor(diff / 86400000),
    hours: Math.floor((diff / 3600000) % 24),
    minutes: Math.floor((diff / 60000) % 60),
    seconds: Math.floor((diff / 1000) % 60)
  };
}

function render() {
  const s = config.scenes[state.scene];
  document.documentElement.style.setProperty("--accent", config.appearance.accent);
  document.documentElement.style.setProperty("--accent-2", config.appearance.accent2);
  document.documentElement.style.setProperty("--ink", config.appearance.ink);
  document.documentElement.style.setProperty("--paper", config.appearance.paper);

  app.innerHTML = `
    <div class="page-shell">
      <section class="invite-card" aria-label="Pixel wedding invitation">
        <div class="scene scene--${s.theme}" data-scene="${s.id}">
          <div class="pixel-sky" aria-hidden="true">
            <i class="star s1"></i><i class="star s2"></i><i class="star s3"></i><i class="star s4"></i>
            <i class="cloud c1"></i><i class="cloud c2"></i>
          </div>

          <header class="topbar">
            <span class="status-dot"></span>
            <span>${config.couple.monogram}</span>
            <button id="soundBtn" class="icon-btn" aria-label="Toggle music">${state.muted ? "♪×" : "♪"}</button>
          </header>

          <div class="scene-copy">
            <p class="eyebrow">${s.eyebrow}</p>
            <h1>${s.title}</h1>
            <p>${s.subtitle}</p>
          </div>

          <div class="art-stage">
            <img class="scene-art" src="${s.image}" alt="" onerror="this.style.display='none'" />
            <img class="character character--left" src="${s.character1}" alt="Partner one pixel character" />
            <img class="character character--right" src="${s.character2}" alt="Partner two pixel character" />
            <div class="ground-shadow"></div>
          </div>

          <div class="pixel-ground" aria-hidden="true"></div>

          <nav class="scene-nav" aria-label="Invitation chapters">
            ${config.scenes.map((item, i) => `<button class="nav-dot ${i === state.scene ? "is-active" : ""}" data-index="${i}" aria-label="Open ${item.title}"></button>`).join("")}
          </nav>

          <div class="scene-controls">
            <button id="prevBtn" class="pixel-btn secondary">← Back</button>
            <button id="nextBtn" class="pixel-btn">${state.scene === config.scenes.length - 1 ? "Details" : "Next →"}</button>
          </div>
        </div>
      </section>

      <section class="details-panel" id="details">
        <p class="eyebrow">THE FINAL LEVEL</p>
        <h2>Celebrate with ${config.couple.partner1} & ${config.couple.partner2}</h2>
        <p class="lead">${config.couple.tagline}</p>
        <div class="countdown" id="countdown"></div>
        <div class="info-grid">
          <article><span>Date</span><strong>${config.wedding.dateLabel}</strong></article>
          <article><span>Time</span><strong>${config.wedding.timeLabel}</strong></article>
          <article><span>Venue</span><strong>${config.wedding.venue}</strong><small>${config.wedding.address}</small></article>
        </div>
        <div class="actions">
          <a class="pixel-btn" href="${config.wedding.mapsUrl}" target="_blank" rel="noreferrer">Open map</a>
          <a class="pixel-btn secondary" href="${config.wedding.rsvpUrl}" target="_blank" rel="noreferrer">RSVP</a>
        </div>
      </section>

      <footer>Made with tiny pixels and a lot of love.</footer>
    </div>
    <audio id="music" loop preload="none" src="${config.audio.music}"></audio>
    ${new URLSearchParams(location.search).has("edit") ? editorMarkup() : ""}
  `;
  bindEvents();
  updateCountdown();
}

function editorMarkup() {
  return `<aside class="editor">
    <button id="closeEditor" class="editor-close">×</button>
    <h2>Preview editor</h2>
    <p>Uploads are preview-only. For deployment, copy files into <code>public/assets</code> and update <code>src/config.js</code>.</p>
    <label>Scene background<input id="sceneUpload" type="file" accept="image/*"></label>
    <label>Partner 1<input id="p1Upload" type="file" accept="image/*"></label>
    <label>Partner 2<input id="p2Upload" type="file" accept="image/*"></label>
    <label>Music<input id="musicUpload" type="file" accept="audio/*"></label>
    <button id="downloadConfig" class="pixel-btn">Download config</button>
  </aside>`;
}

function bindEvents() {
  document.querySelector("#nextBtn")?.addEventListener("click", () => {
    if (state.scene === config.scenes.length - 1) {
      document.querySelector("#details")?.scrollIntoView({ behavior: "smooth" });
    } else setScene(state.scene + 1);
  });
  document.querySelector("#prevBtn")?.addEventListener("click", () => setScene((state.scene - 1 + config.scenes.length) % config.scenes.length));
  document.querySelectorAll(".nav-dot").forEach(btn => btn.addEventListener("click", () => setScene(Number(btn.dataset.index))));
  document.querySelector("#soundBtn")?.addEventListener("click", toggleMusic);
  bindEditor();
  startAutoAdvance();
}

function setScene(index) {
  state.scene = index;
  render();
}

function startAutoAdvance() {
  clearTimeout(state.timer);
  const duration = config.scenes[state.scene].duration || 7000;
  state.timer = setTimeout(() => {
    if (state.scene < config.scenes.length - 1) setScene(state.scene + 1);
  }, duration);
}

async function toggleMusic() {
  const audio = document.querySelector("#music");
  state.muted = !state.muted;
  if (!state.muted) {
    try { await audio.play(); } catch { state.muted = true; }
  } else audio.pause();
  document.querySelector("#soundBtn").textContent = state.muted ? "♪×" : "♪";
}

function updateCountdown() {
  const el = document.querySelector("#countdown");
  if (!el) return;
  const t = daysUntil(config.wedding.dateISO);
  el.innerHTML = [[t.days,"Days"],[t.hours,"Hours"],[t.minutes,"Min"],[t.seconds,"Sec"]]
    .map(([n,l]) => `<div><strong>${String(n).padStart(2,"0")}</strong><span>${l}</span></div>`).join("");
  setTimeout(updateCountdown, 1000);
}

function previewFile(inputId, setter) {
  document.querySelector(inputId)?.addEventListener("change", e => {
    const file = e.target.files?.[0];
    if (!file) return;
    setter(URL.createObjectURL(file));
    render();
  });
}

function bindEditor() {
  const editor = document.querySelector(".editor");
  if (!editor) return;
  previewFile("#sceneUpload", url => config.scenes[state.scene].image = url);
  previewFile("#p1Upload", url => config.scenes.forEach(s => s.character1 = url));
  previewFile("#p2Upload", url => config.scenes.forEach(s => s.character2 = url));
  document.querySelector("#musicUpload")?.addEventListener("change", e => {
    const file = e.target.files?.[0];
    if (file) config.audio.music = URL.createObjectURL(file);
    render();
  });
  document.querySelector("#closeEditor")?.addEventListener("click", () => editor.remove());
  document.querySelector("#downloadConfig")?.addEventListener("click", () => {
    const blob = new Blob([`export const inviteConfig = ${JSON.stringify(config, null, 2)};\n`], {type:"text/javascript"});
    const a = document.createElement("a"); a.href = URL.createObjectURL(blob); a.download = "config.js"; a.click();
  });
}

render();
