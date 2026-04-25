/* =========================================
   MONTHSARY WEBSITE — Dennis & Aijane 💜💚
   script.js
   ========================================= */

// ─── Page Navigation ───────────────────────
let currentPage = 1;

function goToPage(num) {
  const prev = document.getElementById('page' + currentPage);
  const next = document.getElementById('page' + num);

  if (!next) return;

  prev.classList.remove('active');
  next.classList.add('active');
  currentPage = num;

  // Page-specific init
  if (num === 2) initPage2();
  if (num === 3) initPage3();
  if (num === 4) initPage4();
}

// ─── PAGE 1: Loading → auto advance to Page 2 ─────────
window.addEventListener('DOMContentLoaded', () => {
  // Auto proceed after ~3s
  setTimeout(() => {
    goToPage(2);
  }, 3200);
});

// ─── PAGE 2: Floating Emojis ──────────────────────────
function initPage2() {
  const container = document.getElementById('floatingEmojis');
  container.innerHTML = '';
  const emojis = ['💜', '💚', '🌸', '🌿', '✨', '💫', '🌹', '🤍', '💕', '🌺'];
  for (let i = 0; i < 18; i++) {
    const el = document.createElement('span');
    el.classList.add('float-emoji');
    el.textContent = emojis[Math.floor(Math.random() * emojis.length)];
    el.style.left = Math.random() * 100 + 'vw';
    el.style.bottom = '-2rem';
    el.style.animationDuration = (6 + Math.random() * 8) + 's';
    el.style.animationDelay = (Math.random() * 6) + 's';
    el.style.fontSize = (0.9 + Math.random() * 1.2) + 'rem';
    container.appendChild(el);
  }
}

// ─── ENVELOPE: Open / Close ──────────────────────────
let isOpen = false;

function openEnvelope() {
  if (isOpen) return;
  isOpen = true;

  const flap    = document.getElementById('envFlap');
  const letter  = document.getElementById('letter');
  const btnOpen = document.getElementById('btnOpen');
  const btnClose = document.getElementById('btnClose');
  const hearts  = document.getElementById('envHearts');

  flap.classList.add('opened');

  setTimeout(() => {
    letter.classList.add('open');
    launchHearts(hearts);
  }, 500);

  btnOpen.style.display = 'none';
  btnClose.style.display = 'block';

  // Show love question after 1.5s
  setTimeout(() => {
    document.getElementById('loveQuestion').classList.add('show');
  }, 1500);
}

function closeEnvelope() {
  if (!isOpen) return;
  isOpen = false;

  const flap    = document.getElementById('envFlap');
  const letter  = document.getElementById('letter');
  const btnOpen = document.getElementById('btnOpen');
  const btnClose = document.getElementById('btnClose');
  const hearts  = document.getElementById('envHearts');

  letter.classList.remove('open');
  setTimeout(() => {
    flap.classList.remove('opened');
  }, 300);

  hearts.innerHTML = '';

  btnOpen.style.display = 'block';
  btnClose.style.display = 'none';

  document.getElementById('loveQuestion').classList.remove('show');
}

function launchHearts(container) {
  container.innerHTML = '';
  const colors = ['#bf5fff', '#9b30ff', '#ff69b4', '#e040fb', '#7b00cc'];

  for (let i = 0; i < 12; i++) {
    const heart = document.createElement('div');
    heart.style.cssText = `
      position: absolute;
      font-size: ${0.8 + Math.random() * 1.2}rem;
      left: ${20 + Math.random() * 60}%;
      bottom: 60px;
      opacity: 0;
      animation: heartRise ${1.5 + Math.random() * 2}s ease-out ${Math.random() * 0.8}s forwards;
      color: ${colors[Math.floor(Math.random() * colors.length)]};
      text-shadow: 0 0 8px ${colors[Math.floor(Math.random() * colors.length)]};
      filter: drop-shadow(0 0 6px #bf5fff);
    `;
    heart.textContent = '💜';
    container.appendChild(heart);
  }

  // inject keyframe if not present
  if (!document.getElementById('heartRiseStyle')) {
    const s = document.createElement('style');
    s.id = 'heartRiseStyle';
    s.textContent = `
      @keyframes heartRise {
        0%   { opacity:0; transform: translateY(0) scale(0.6); }
        20%  { opacity:1; }
        100% { opacity:0; transform: translateY(-180px) scale(1.3) rotate(${Math.random()*40-20}deg); }
      }
    `;
    document.head.appendChild(s);
  }
}

// ─── PAGE 3 ───────────────────────────────────────────
function initPage3() {
  // scroll to top
  document.getElementById('page3').scrollTo(0, 0);
}

// ─── PAGE 4: Flowers + Music ─────────────────────────
let page4Initialized = false;

function initPage4() {
  if (page4Initialized) return;
  page4Initialized = true;

  // Start music
  // 🎵 To enable music:
  // 1. Download "When I Was Your Man" by Bruno Mars as MP3
  // 2. Rename the file to: music.mp3
  // 3. Put it in the same folder as this script
  // 4. Uncomment the <audio> tag in index.html (search for "bgMusic")
  // 5. Uncomment the lines below:
 const music = document.getElementById('bgMusic');
 if (music) {
  music.volume = 0.6;
    music.play().catch(() => {}); 
 }

  // Grow grass
  const grasses = document.querySelectorAll('.grass');
  grasses.forEach((g, i) => {
    setTimeout(() => {
      g.classList.add('appear');
    }, i * 60);
  });

  // Grow flowers
  setTimeout(() => {
    document.getElementById('fl1').classList.add('grow');
  }, 600);
  setTimeout(() => {
    document.getElementById('fl2').classList.add('grow');
  }, 1000);
  setTimeout(() => {
    document.getElementById('fl3').classList.add('grow');
  }, 800);

  // Spawn fireflies
  spawnFireflies();

  // Spawn floating hearts
  spawnP4Hearts();
}

function spawnFireflies() {
  const container = document.getElementById('fireflies');
  container.innerHTML = '';
  for (let i = 0; i < 20; i++) {
    const ff = document.createElement('div');
    ff.classList.add('firefly');
    ff.style.left  = (Math.random() * 90 + 5) + 'vw';
    ff.style.top   = (Math.random() * 60 + 10) + 'vh';
    const dur  = 4 + Math.random() * 6;
    const dx   = (Math.random() * 80 - 40) + 'px';
    const dy   = -(40 + Math.random() * 60) + 'px';
    ff.style.setProperty('--dx', dx);
    ff.style.setProperty('--dy', dy);
    ff.style.animationDuration    = dur + 's';
    ff.style.animationDelay       = (Math.random() * 5) + 's';
    ff.style.width  = (2 + Math.random() * 3) + 'px';
    ff.style.height = ff.style.width;
    container.appendChild(ff);
  }
}

function spawnP4Hearts() {
  const container = document.getElementById('p4Hearts');
  container.innerHTML = '';
  const heartEmojis = ['💜', '💚', '🤍', '🌸', '💕'];

  function addHeart() {
    const h = document.createElement('div');
    h.classList.add('p4-heart');
    h.textContent = heartEmojis[Math.floor(Math.random() * heartEmojis.length)];
    h.style.left   = (5 + Math.random() * 90) + 'vw';
    h.style.bottom = (5 + Math.random() * 20) + 'vh';
    h.style.animationDuration  = (4 + Math.random() * 5) + 's';
    h.style.animationDelay     = '0s';
    h.style.fontSize           = (0.8 + Math.random() * 1) + 'rem';
    container.appendChild(h);

    setTimeout(() => h.remove(), 10000);
  }

  // Initial burst
  for (let i = 0; i < 8; i++) setTimeout(addHeart, i * 300);

  // Keep spawning
  setInterval(addHeart, 1200);
}

onload = () => {
  document.body.classList.remove("container");
};

onload = () => {
  document.body.classList.remove("container");
};