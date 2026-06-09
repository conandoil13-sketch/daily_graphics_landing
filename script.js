const root = document.documentElement;
const meter = document.querySelector(".scroll-meter span");
const follower = document.querySelector(".cursor-follower");
const motionToggle = document.querySelector("[data-motion-toggle]");
const heroImage = document.querySelector("#random-hero-image");
const heroCanvas = document.querySelector("#hero-canvas");
const phoneCanvas = document.querySelector("#phone-canvas");
const archiveGrid = document.querySelector("[data-archive-grid]");
const scenes = Array.from(document.querySelectorAll("[data-scene]"));
const parallaxItems = Array.from(document.querySelectorAll("[data-parallax]"));
const revealItems = Array.from(document.querySelectorAll("[data-reveal]"));
const unlockItems = Array.from(document.querySelectorAll("[data-unlock]"));
const MOTION_STORAGE_KEY = "log-motionless";
// Hero random pool: add square files named hero1.png through hero5.png in assets/hero/.
const heroCandidates = [
  "./assets/hero/hero1.png",
  "./assets/hero/hero2.png",
  "./assets/hero/hero3.png",
  "./assets/hero/hero4.png",
  "./assets/hero/hero5.png",
];
const ARCHIVE_MAX_ITEMS = 48;
const ARCHIVE_MIN_SLOTS = 12;

if ("scrollRestoration" in history) {
  history.scrollRestoration = "manual";
}

function resetScrollToTop() {
  window.scrollTo({ top: 0, left: 0, behavior: "auto" });
}

resetScrollToTop();

function resetScrollAfterBrowserRestore() {
  const startedAt = performance.now();
  function holdTop() {
    resetScrollToTop();
    if (performance.now() - startedAt < 1600) {
      requestAnimationFrame(holdTop);
    }
  }
  holdTop();
}

const motion = {
  page: 0,
  targetPage: 0,
  scenes: new Map(scenes.map((scene) => [scene, { current: 0, target: 0 }])),
  parallax: new Map(parallaxItems.map((item) => [item, { current: 0, target: 0 }])),
  unlocks: new Map(unlockItems.map((item) => [item, { current: 0, target: 0 }])),
};

function clamp(value, min = 0, max = 1) {
  return Math.max(min, Math.min(max, value));
}

function isMotionless() {
  return root.classList.contains("motionless");
}

function setMotionless(enabled) {
  // Exhibition fallback: disables scroll-driven transforms and remembers the setting on this browser.
  root.classList.toggle("motionless", enabled);
  if (motionToggle) {
    motionToggle.setAttribute("aria-pressed", String(enabled));
    motionToggle.textContent = enabled ? "Still" : "Motion";
  }
  localStorage.setItem(MOTION_STORAGE_KEY, enabled ? "true" : "false");

  if (enabled) {
    parallaxItems.forEach((item) => {
      item.style.transform = "";
    });
    scenes.forEach((scene) => {
      scene.style.setProperty("--scene-progress", "1");
    });
    unlockItems.forEach((item) => {
      item.style.setProperty("--unlock-progress", "1");
    });
  }
}

function readScrollTargets() {
  const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
  motion.targetPage = maxScroll > 0 ? window.scrollY / maxScroll : 0;

  scenes.forEach((scene) => {
    const rect = scene.getBoundingClientRect();
    const progress = clamp((window.innerHeight - rect.top) / (window.innerHeight + rect.height));
    motion.scenes.get(scene).target = progress;
  });

  parallaxItems.forEach((item) => {
    const speed = Number(item.dataset.parallax || 0);
    const rect = item.getBoundingClientRect();
    const centerOffset = rect.top + rect.height / 2 - window.innerHeight / 2;
    motion.parallax.get(item).target = centerOffset * speed;
  });

  unlockItems.forEach((item) => {
    const scene = item.closest("[data-scene]") || item;
    const rect = scene.getBoundingClientRect();
    const start = window.innerHeight * 0.82;
    const end = window.innerHeight * 0.08;
    const raw = (start - rect.top) / (start - end);
    const progress = clamp(raw);
    motion.unlocks.get(item).target = progress * progress * (3 - 2 * progress);
  });
}

function updateMotionFrame() {
  readScrollTargets();

  motion.page += (motion.targetPage - motion.page) * 0.12;
  root.style.setProperty("--progress", motion.page.toFixed(4));
  if (meter) meter.style.width = `${motion.page * 100}%`;

  if (isMotionless()) {
    requestAnimationFrame(updateMotionFrame);
    return;
  }

  scenes.forEach((scene) => {
    const state = motion.scenes.get(scene);
    state.current += (state.target - state.current) * 0.11;
    scene.style.setProperty("--scene-progress", state.current.toFixed(4));
  });

  parallaxItems.forEach((item) => {
    const state = motion.parallax.get(item);
    state.current += (state.target - state.current) * 0.1;
    item.style.transform = `translate3d(0, ${state.current.toFixed(2)}px, 0)`;
  });

  unlockItems.forEach((item) => {
    const state = motion.unlocks.get(item);
    state.current += (state.target - state.current) * 0.085;
    item.style.setProperty("--unlock-progress", state.current.toFixed(4));
  });

  requestAnimationFrame(updateMotionFrame);
}

const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      entry.target.classList.toggle("is-visible", entry.isIntersecting);
    });
  },
  { threshold: 0.18, rootMargin: "0px 0px -8% 0px" },
);

revealItems.forEach((item) => revealObserver.observe(item));

motionToggle?.addEventListener("click", () => {
  setMotionless(!isMotionless());
});

window.addEventListener("scroll", readScrollTargets, { passive: true });
window.addEventListener("resize", readScrollTargets);
window.addEventListener("load", resetScrollAfterBrowserRestore);
window.addEventListener("pageshow", resetScrollAfterBrowserRestore);
window.addEventListener("beforeunload", resetScrollToTop);
window.addEventListener("pointermove", (event) => {
  if (!follower) return;
  root.style.setProperty("--mx", `${event.clientX}px`);
  root.style.setProperty("--my", `${event.clientY}px`);
});

function hash(value) {
  let result = 2166136261;
  for (let index = 0; index < value.length; index += 1) {
    result ^= value.charCodeAt(index);
    result = Math.imul(result, 16777619);
  }
  return result >>> 0;
}

function rngFrom(seed) {
  let state = hash(seed) || 1;
  return function random() {
    state += 0x6d2b79f5;
    let next = state;
    next = Math.imul(next ^ (next >>> 15), next | 1);
    next ^= next + Math.imul(next ^ (next >>> 7), next | 61);
    return ((next ^ (next >>> 14)) >>> 0) / 4294967296;
  };
}

function drawPixelGraphic(canvas, seed, density = 0.18) {
  if (!canvas) return;
  const context = canvas.getContext("2d");
  const size = canvas.width;
  const cells = 48;
  const pixel = size / cells;
  const random = rngFrom(seed);
  const palette = ["#151512", "#5de23d", "#b3ea6c", "#8b17ad", "#8b17ad", "#6b6b66"];

  context.imageSmoothingEnabled = false;
  context.fillStyle = "#f8f7f2";
  context.fillRect(0, 0, size, size);

  for (let y = 0; y < cells; y += 1) {
    for (let x = 0; x < cells; x += 1) {
      const wave = Math.sin((x + random() * 8) * 0.22) + Math.cos((y + random() * 6) * 0.18);
      const active = random() < density || Math.abs(wave) > 1.45;
      if (!active) continue;
      context.fillStyle = palette[Math.floor(random() * palette.length)];
      context.fillRect(Math.floor(x * pixel), Math.floor(y * pixel), Math.ceil(pixel), Math.ceil(pixel));
    }
  }

  context.strokeStyle = "rgba(21, 21, 18, 0.18)";
  context.lineWidth = Math.max(1, pixel * 0.45);
  for (let line = 0; line < 5; line += 1) {
    const p = Math.floor(random() * cells) * pixel;
    context.beginPath();
    if (random() > 0.5) {
      context.moveTo(p, 0);
      context.lineTo(p, size);
    } else {
      context.moveTo(0, p);
      context.lineTo(size, p);
    }
    context.stroke();
  }
}

function imageExists(src) {
  return new Promise((resolve) => {
    const image = new Image();
    image.onload = () => resolve(src);
    image.onerror = () => resolve(null);
    image.src = src;
  });
}

async function setRandomHeroImage() {
  // Random hero image: only existing files are used, so missing hero2-hero5 files are safe.
  if (!heroImage || !heroCanvas) return;
  const existing = (await Promise.all(heroCandidates.map(imageExists))).filter(Boolean);
  const selected = existing[Math.floor(Math.random() * existing.length)];

  if (!selected) {
    drawPixelGraphic(heroCanvas, "LOG-hero", 0.12);
    heroCanvas.hidden = false;
    heroImage.hidden = true;
    return;
  }

  heroImage.src = selected;
  heroImage.hidden = false;
  heroCanvas.hidden = true;
}

function renderArchiveSlot(index, src = "") {
  const button = document.createElement("button");
  button.type = "button";
  button.setAttribute("aria-label", src ? `생성 그래픽 ${index}` : `그래픽 자리 ${index}`);

  if (src) {
    const image = document.createElement("img");
    image.src = src;
    image.alt = `LOG 생성 그래픽 ${index}`;
    button.append(image);
  }

  return button;
}

async function renderArchiveGrid() {
  if (!archiveGrid) return;

  const candidates = Array.from({ length: ARCHIVE_MAX_ITEMS }, (_, index) => {
    const itemNumber = index + 1;
    return {
      itemNumber,
      src: `./assets/archive/archive${itemNumber}.png`,
    };
  });
  const existing = await Promise.all(
    candidates.map(async ({ itemNumber, src }) => ({
      itemNumber,
      src: await imageExists(src),
    })),
  );
  const images = existing.filter((item) => item.src);
  const slotCount = Math.max(ARCHIVE_MIN_SLOTS, Math.ceil(images.length / 4) * 4);

  archiveGrid.replaceChildren(
    ...Array.from({ length: slotCount }, (_, index) => {
      const image = images[index];
      return renderArchiveSlot(image?.itemNumber || index + 1, image?.src || "");
    }),
  );
}

const storedMotionPreference = localStorage.getItem(MOTION_STORAGE_KEY);
const systemReducedMotion = window.matchMedia?.("(prefers-reduced-motion: reduce)")?.matches;
setMotionless(storedMotionPreference ? storedMotionPreference === "true" : Boolean(systemReducedMotion));

setRandomHeroImage();
renderArchiveGrid();
drawPixelGraphic(phoneCanvas, "LOG-phone", 0.16);
readScrollTargets();
updateMotionFrame();
