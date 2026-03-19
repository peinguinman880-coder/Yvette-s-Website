const reasons = [
  "I love how your smile can fix the entire mood of a day.",
  "I love how even ordinary time with you never feels ordinary.",
  "I love how pretty you are, and somehow your heart is still prettier.",
  "I love how you make small moments feel important.",
  "I love how being with you feels both exciting and peaceful at the same time.",
  "I love how every memory with you already feels worth keeping forever.",
  "I love how you make me want to build beautiful things just to match how I see you.",
  "I love how one afternoon with you can feel bigger than a whole universe."
];

function randomOf(arr) {
  return arr[Math.floor(Math.random() * arr.length)];
}

function setupPetals() {
  const groups = document.querySelectorAll('.petals');
  groups.forEach((petals) => {
    petals.innerHTML = '';
    for (let i = 0; i < 14; i += 1) {
      const el = document.createElement('span');
      el.className = 'petal';
      el.style.left = `${Math.random() * 100}%`;
      el.style.animationDuration = `${12 + Math.random() * 12}s`;
      el.style.animationDelay = `${Math.random() * -20}s`;
      petals.appendChild(el);
    }
  });

  const sparkles = document.querySelector('.sparkles');
  if (!sparkles) return;
  sparkles.innerHTML = '';
  for (let i = 0; i < 18; i += 1) {
    const el = document.createElement('span');
    el.className = 'sparkle';
    el.style.left = `${Math.random() * 100}%`;
    el.style.top = `${Math.random() * 100}%`;
    el.style.animationDuration = `${9 + Math.random() * 10}s`;
    el.style.animationDelay = `${Math.random() * -12}s`;
    sparkles.appendChild(el);
  }
}

function setupPolaroids() {
  document.querySelectorAll('.polaroid').forEach((card) => {
    card.addEventListener('click', () => card.classList.toggle('flipped'));
  });
}

function setupReasons() {
  const btn = document.getElementById('newReason');
  const out = document.getElementById('reasonOutput');
  if (!btn || !out) return;
  let idx = Math.floor(Math.random() * reasons.length);
  const render = () => {
    out.textContent = reasons[idx % reasons.length];
    idx += 1;
  };
  btn.addEventListener('click', render);
  render();
}

function setupHomeGoodies() {
  const compliment = document.getElementById('complimentCarousel');
  if (compliment) {
    const lines = [
      'You make even this website feel prettier just by opening it.',
      'Your smile still has a 100% success rate at fixing my mood.',
      'You turn ordinary moments into permanent favorites.',
      'You are cute in every timeline, even the chaotic ones.',
      'You make me want to keep building little worlds for us.'
    ];
    let idx = 0;
    const spin = () => {
      compliment.textContent = lines[idx % lines.length];
      idx += 1;
    };
    spin();
    setInterval(spin, 9000);
  }

  const form = document.getElementById('wishForm');
  const input = document.getElementById('wishInput');
  const list = document.getElementById('wishList');
  if (form && input && list) {
    const key = 'resonance-wish-jar';
    let wishes = [];
    try {
      wishes = JSON.parse(localStorage.getItem(key) || '[]');
    } catch (e) {
      wishes = [];
    }
    const renderWish = () => {
      if (!wishes.length) {
        list.innerHTML = '<div class="mini-card">No wishes yet. Add one and we will keep it here.</div>';
        return;
      }
      list.innerHTML = wishes.map((w) => `<div class="mini-card">${w}</div>`).join('');
    };
    renderWish();
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const val = input.value.trim();
      if (!val) return;
      wishes.unshift(val);
      wishes = wishes.slice(0, 16);
      localStorage.setItem(key, JSON.stringify(wishes));
      input.value = '';
      renderWish();
    });
  }

  const promptBtn = document.getElementById('memoryPromptBtn');
  const promptOut = document.getElementById('memoryPrompt');
  if (promptBtn && promptOut) {
    const prompts = [
      'Which tiny moment with me still replays in your head the most?',
      'What is one date you would relive exactly as it was?',
      'Which photo on this site feels the most "us" to you?',
      'What is one small thing I do that always makes you smile?',
      'What is your favorite quiet memory of us?'
    ];
    const showPrompt = () => {
      promptOut.textContent = randomOf(prompts);
    };
    promptBtn.addEventListener('click', showPrompt);
    showPrompt();
  }

  const fortuneOut = document.getElementById('loveFortune');
  if (fortuneOut) {
    const fortunes = [
      'Today favors soft conversations and warm laughs.',
      'A tiny moment today will become a favorite memory later.',
      'The universe recommends one extra hug and one extra snack together.',
      'You two are currently aligned with maximum cozy energy.',
      'Today is perfect for choosing each other again in small ways.'
    ];
    const dayKey = new Date().toISOString().slice(0, 10);
    const savedDay = localStorage.getItem('resonance-fortune-day');
    const savedText = localStorage.getItem('resonance-fortune-text');
    if (savedDay === dayKey && savedText) {
      fortuneOut.textContent = savedText;
    } else {
      const text = randomOf(fortunes);
      fortuneOut.textContent = text;
      localStorage.setItem('resonance-fortune-day', dayKey);
      localStorage.setItem('resonance-fortune-text', text);
    }
  }
}

function setupGlobalVisualGoodies() {
  const progress = document.createElement('div');
  progress.className = 'scroll-progress';
  document.body.appendChild(progress);

  const updateProgress = () => {
    const max = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
    const ratio = Math.min(1, Math.max(0, window.scrollY / max));
    progress.style.width = `${ratio * 100}%`;
  };
  window.addEventListener('scroll', updateProgress, { passive: true });
  updateProgress();

  const aura = document.createElement('div');
  aura.className = 'cursor-aura';
  document.body.appendChild(aura);
  window.addEventListener('mousemove', (evt) => {
    aura.style.transform = `translate3d(${evt.clientX}px, ${evt.clientY}px, 0)`;
  });
}

function setupSecret() {
  const btn = document.getElementById('secretButton');
  const msg = document.getElementById('secretMessage');
  if (!btn || !msg) return;
  btn.addEventListener('click', () => {
    msg.hidden = false;
    msg.innerHTML = "You clicked it, didn't you?<br><br>Okay fine.<br><strong>I love you.</strong>";
  });
}

function setupCapsule() {
  const form = document.getElementById('capsuleForm');
  const field = document.getElementById('capsuleText');
  const status = document.getElementById('capsuleStatus');
  const echo = document.getElementById('capsuleEcho');
  if (!form || !field || !status || !echo) return;

  const saved = localStorage.getItem('resonance-capsule');
  if (saved) {
    field.value = saved;
    echo.textContent = saved;
  }

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const text = field.value.trim();
    localStorage.setItem('resonance-capsule', text);
    status.textContent = text ? 'Saved for future anniversaries.' : 'Saved an empty page for later.';
    echo.textContent = text;
  });
}

function setupReveal() {
  const els = document.querySelectorAll('.reveal');
  if (!els.length) return;

  if (typeof window.IntersectionObserver !== 'function') {
    els.forEach((el) => el.classList.add('visible'));
    return;
  }

  const obs = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        obs.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });

  els.forEach((el) => obs.observe(el));
}

function shuffleInPlace(items) {
  const arr = [...items];
  for (let i = arr.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

function setupMemoryGame() {
  const board = document.getElementById('memoryGame');
  const movesOut = document.getElementById('memoryMoves');
  const pairsOut = document.getElementById('memoryPairs');
  const resetBtn = document.getElementById('memoryReset');
  const banner = document.getElementById('memoryWinBanner');
  if (!board || !movesOut || !pairsOut || !resetBtn) return;

  const images = [
    '/public/photos/park-selfie.jpg',
    '/public/photos/facetime-night.jpg',
    '/public/photos/in-n-out-date.jpg',
    '/public/photos/sushi-date.jpg',
    '/public/photos/plush-kiss.jpg',
    '/public/generated/bunny-dreamworld.png'
  ];

  let first = null;
  let second = null;
  let lock = false;
  let moves = 0;
  let pairs = 0;

  const update = () => {
    movesOut.textContent = `Moves: ${moves}`;
    pairsOut.textContent = `Pairs: ${pairs} / ${images.length}`;
  };

  const resetTurn = () => {
    first = null;
    second = null;
    lock = false;
  };

  const handleCard = (card) => {
    if (lock || card === first || card.classList.contains('is-matched')) return;
    card.classList.add('is-flipped');

    if (!first) {
      first = card;
      return;
    }

    second = card;
    lock = true;
    moves += 1;
    update();

    const match = first.dataset.key === second.dataset.key;
    if (match) {
      first.classList.add('is-matched');
      second.classList.add('is-matched');
      pairs += 1;
      update();
      resetTurn();
      if (banner && pairs === images.length) {
        banner.hidden = false;
      }
      return;
    }

    setTimeout(() => {
      first.classList.remove('is-flipped');
      second.classList.remove('is-flipped');
      resetTurn();
    }, 850);
  };

  const render = () => {
    board.innerHTML = '';
    if (banner) banner.hidden = true;
    first = null;
    second = null;
    lock = false;
    moves = 0;
    pairs = 0;
    update();

    const deck = shuffleInPlace(images.flatMap((src, i) => [{ src, key: i }, { src, key: i }]));
    deck.forEach(({ src, key }) => {
      const card = document.createElement('button');
      card.type = 'button';
      card.className = 'memory-card';
      card.dataset.key = String(key);
      card.innerHTML = `
        <span class="memory-card-inner">
          <span class="memory-card-face memory-card-back"></span>
          <span class="memory-card-face memory-card-front"><img src="${src}" alt="Memory card" loading="lazy" /></span>
        </span>`;
      card.addEventListener('click', () => handleCard(card));
      board.appendChild(card);
    });
  };

  resetBtn.addEventListener('click', render);
  render();
}

window.addEventListener('DOMContentLoaded', () => {
  setupPetals();
  setupPolaroids();
  setupReasons();
  setupHomeGoodies();
  setupGlobalVisualGoodies();
  setupSecret();
  setupCapsule();
  setupReveal();
  setupMemoryGame();
  setupMapOfUs();
});


function setupMapOfUs() {
  const storyCard = document.getElementById('mapStoryCard');
  const photo = document.getElementById('mapStoryPhoto');
  const title = document.getElementById('mapStoryTitle');
  const text = document.getElementById('mapStoryText');
  const pins = document.querySelectorAll('.map-pin');
  if (!storyCard || !photo || !title || !text || !pins.length) return;

  pins.forEach((pin) => {
    pin.addEventListener('click', () => {
      pins.forEach((p) => p.classList.remove('is-active'));
      pin.classList.add('is-active');
      photo.src = pin.dataset.photo || photo.src;
      title.textContent = pin.dataset.title || '';
      text.textContent = pin.dataset.copy || '';
      storyCard.classList.remove('story-pop');
      void storyCard.offsetWidth;
      storyCard.classList.add('story-pop');
    });
  });

  pins[0].classList.add('is-active');
}


function moveRandomEl(elm) {
  if (!elm) return;
  const parent = elm.closest('.choose-buttons') || elm.parentElement;
  if (!parent) return;
  const parentRect = parent.getBoundingClientRect();
  const maxX = Math.max(20, parentRect.width - elm.offsetWidth - 10);
  const maxY = Math.max(20, parentRect.height - elm.offsetHeight - 10);
  elm.style.left = `${Math.floor(Math.random() * maxX)}px`;
  elm.style.top = `${Math.floor(Math.random() * maxY)}px`;
}

function setupChooseMe() {
  const yes = document.getElementById('yesChoose');
  const no = document.getElementById('move-random');
  const msg = document.getElementById('chooseMessage');
  if (!yes || !no || !msg) return;

  no.addEventListener('mouseenter', (e) => moveRandomEl(e.target));
  no.addEventListener('click', (e) => moveRandomEl(e.target));

  yes.addEventListener('click', () => {
    msg.hidden = false;
    msg.innerHTML = "Correct choice.<br><br>I would still choose you in the Bay, in another city, in another timeline, and in every soft little afternoon we get after this one.";
  });
}

window.addEventListener('DOMContentLoaded', () => {
  setupChooseMe();
});
