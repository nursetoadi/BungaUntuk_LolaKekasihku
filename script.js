const scene = document.getElementById("scene");
const petalLayer = document.getElementById("petals");
const starsLayer = document.getElementById("stars");
const wish = document.getElementById("wish");
const wishButton = document.getElementById("wishButton");
const music = document.getElementById("backgroundMusic");
const musicButton = document.getElementById("musicButton");
const photoFrame = document.getElementById("photoFrame");
const heart = document.getElementById("heart");
const balloonLeft = document.getElementById("balloonLeft");
const balloonRight = document.getElementById("balloonRight");
const cake = document.getElementById("cake");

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

function addFallingPetals(count = 34) {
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

function createRipple(x, y) {
  const r = document.createElement("span");
  r.className = "ripple";
  r.style.left = `${x}px`;
  r.style.top = `${y}px`;
  scene.appendChild(r);
  setTimeout(() => r.remove(), 900);
}
function createBurst(x, y, count = 8) {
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
  if (e.target.closest("button, .photo-frame, .heart, .balloon, .cake")) return;
  const rect = scene.getBoundingClientRect();
  const x = e.clientX - rect.left;
  const y = e.clientY - rect.top;
  createRipple(x, y);
  createBurst(x, y, 8);
});

photoFrame.addEventListener("click", (e) => {
  e.stopPropagation();
  photoFrame.classList.toggle("zoom");
  const r = photoFrame.getBoundingClientRect();
  createBurst(r.left + r.width / 2, r.top + r.height / 2, 14);
  addFallingPetals(10);
});

heart.addEventListener("click", (e) => {
  e.stopPropagation();
  heart.classList.remove("burst");
  void heart.offsetWidth;
  heart.classList.add("burst");
  const r = heart.getBoundingClientRect();
  createBurst(r.left + r.width / 2, r.top + r.height / 2, 10);
});

function popBalloon(balloon) {
  balloon.classList.remove("pop");
  void balloon.offsetWidth;
  balloon.classList.add("pop");
  const r = balloon.getBoundingClientRect();
  createBurst(r.left + r.width / 2, r.top + r.height * 0.35, 12);
  setTimeout(() => balloon.classList.remove("pop"), 550);
}
[balloonLeft, balloonRight].forEach((b) => {
  b.addEventListener("click", (e) => {
    e.stopPropagation();
    popBalloon(b);
  });
});

cake.addEventListener("click", (e) => {
  e.stopPropagation();
  const r = cake.getBoundingClientRect();
  createBurst(r.left + r.width / 2, r.top, 16);
  addFallingPetals(12);
  wish.classList.add("show");
  setTimeout(() => wish.classList.remove("show"), 4000);
});

wishButton.addEventListener("click", (e) => {
  e.stopPropagation();
  wish.classList.add("show");
  wishButton.textContent = "A wish for you 💗";
  addFallingPetals(16);
  const r = wishButton.getBoundingClientRect();
  createBurst(r.left + r.width / 2, r.top, 12);
  if (music.paused) playMusic();
  setTimeout(() => wish.classList.remove("show"), 4500);
});