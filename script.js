const scene = document.getElementById("scene");
const petalLayer = document.getElementById("petals");
const starsLayer = document.getElementById("stars");
const wish = document.getElementById("wish");
const wishButton = document.getElementById("wishButton");
const music = document.getElementById("backgroundMusic");
const musicButton = document.getElementById("musicButton");
const photoFrame = document.getElementById("photoFrame");
const heart = document.getElementById("heart");
const treeLeft = document.getElementById("treeLeft");
const treeRight = document.getElementById("treeRight");

/* 🎵 MUSIK */
async function playMusic() {
  try {
    await music.play();
    musicButton.textContent = "♫ Pause music";
    musicButton.setAttribute("aria-label", "Jeda musik");
  } catch {
    musicButton.textContent = "♫ Play music";
    musicButton.setAttribute("aria-label", "Putar musik");
  }
}
musicButton.addEventListener("click", async (e) => {
  e.stopPropagation();
  if (music.paused) await playMusic();
  else {
    music.pause();
    musicButton.textContent = "♫ Play music";
    musicButton.setAttribute("aria-label", "Putar musik");
  }
});

/* 🌸 KELOPAK JATUH */
function addFallingPetals(count = 36) {
  for (let i = 0; i < count; i++) {
    const p = document.createElement("span");
    p.className = "falling";
    const size = 6 + Math.random() * 9;
    p.style.left = `${Math.random() * 100}%`;
    p.style.setProperty("--s", `${size}px`);
    p.style.setProperty("--d", `${9 + Math.random() * 13}s`);
    p.style.setProperty("--delay", `${-Math.random() * 20}s`);
    p.style.setProperty("--drift", `${-100 + Math.random() * 200}px`);
    p.style.setProperty("--spin", `${180 + Math.random() * 720}deg`);
    p.style.setProperty("--o", `${.3 + Math.random() * .5}`);
    petalLayer.appendChild(p);
  }
}

/* ✨ BINTANG */
function addStars(count = 55) {
  for (let i = 0; i < count; i++) {
    const s = document.createElement("i");
    s.className = "sparkle";
    s.style.left = `${Math.random() * 100}%`;
    s.style.top = `${Math.random() * 100}%`;
    s.style.setProperty("--t", `${1.5 + Math.random() * 3}s`);
    s.style.animationDelay = `${Math.random() * 3}s`;
    starsLayer.appendChild(s);
  }
}
addFallingPetals();
addStars();

/* 🌊 EFEK KLIK DI LATAR */
function createRipple(x, y) {
  const r = document.createElement("span");
  r.className = "ripple";
  r.style.left = `${x}px`;
  r.style.top = `${y}px`;
  scene.appendChild(r);
  setTimeout(() => r.remove(), 900);
}

function createBurst(x, y, count = 7) {
  for (let i = 0; i < count; i++) {
    const p = document.createElement("span");
    p.className = "burst-petal";
    const angle = Math.random() * Math.PI * 2;
    const dist = 60 + Math.random() * 90;
    p.style.left = `${x}px`;
    p.style.top = `${y}px`;
    p.style.setProperty("--tx", `${Math.cos(angle) * dist}px`);
    p.style.setProperty("--ty", `${Math.sin(angle) * dist}px`);
    p.style.setProperty("--rot", `${Math.random() * 720 - 360}deg`);
    scene.appendChild(p);
    setTimeout(() => p.remove(), 1100);
  }
}

scene.addEventListener("click", (e) => {
  // abaikan klik di tombol/elemen khusus
  if (e.target.closest("button, .photo-frame, .heart, .tree")) return;
  const rect = scene.getBoundingClientRect();
  const x = e.clientX - rect.left;
  const y = e.clientY - rect.top;
  createRipple(x, y);
  createBurst(x, y, 8);
});

/* 🖼️ KLIK FOTO — zoom + percikan kelopak */
photoFrame.addEventListener("click", (e) => {
  e.stopPropagation();
  photoFrame.classList.toggle("zoom");
  const rect = photoFrame.getBoundingClientRect();
  const cx = rect.left + rect.width / 2;
  const cy = rect.top + rect.height / 2;
  createBurst(cx, cy, 14);
  addFallingPetals(10);
});

/* ❤️ KLIK HATI — denyut + pecahan */
heart.addEventListener("click", (e) => {
  e.stopPropagation();
  heart.classList.remove("burst");
  void heart.offsetWidth;
  heart.classList.add("burst");
  const rect = heart.getBoundingClientRect();
  createBurst(rect.left + rect.width / 2, rect.top + rect.height / 2, 10);
});

/* 🌸 KLIK POHON — bunga bergoyang */
function shakeTree(tree) {
  tree.classList.remove("shake");
  void tree.offsetWidth;
  tree.classList.add("shake");
  setTimeout(() => tree.classList.remove("shake"), 850);
}
[treeLeft, treeRight].forEach((tree) => {
  tree.style.pointerEvents = "auto";
  tree.addEventListener("click", (e) => {
    e.stopPropagation();
    shakeTree(tree);
    const rect = tree.getBoundingClientRect();
    createBurst(rect.left + rect.width / 2, rect.top + rect.height * 0.3, 10);
    addFallingPetals(8);
  });
});

/* 💗 MAKE A WISH */
wishButton.addEventListener("click", (e) => {
  e.stopPropagation();
  wish.classList.add("show");
  wishButton.textContent = "A wish for you 💗";
  addFallingPetals(16);
  const rect = wishButton.getBoundingClientRect();
  createBurst(rect.left + rect.width / 2, rect.top, 12);
  if (music.paused) playMusic();
  setTimeout(() => wish.classList.remove("show"), 4500);
});