const envelopeWrapper = document.getElementById('envelopeWrapper');
const envelope = document.getElementById('envelope');
const waxSeal = document.getElementById('waxSeal');
const letter = document.getElementById('letter');
const closeBtn = document.getElementById('closeBtn');

function openLetter() {
  if (envelope.classList.contains('is-open')) return;
  envelope.classList.add('is-open');
  envelopeWrapper.classList.add('is-open');
  letter.setAttribute('aria-hidden', 'false');
}

function closeLetter(event) {
  event.stopPropagation();
  envelope.classList.remove('is-open');
  envelopeWrapper.classList.remove('is-open');
  letter.setAttribute('aria-hidden', 'true');
}

waxSeal.addEventListener('click', (event) => {
  event.stopPropagation();
  openLetter();
});

envelope.addEventListener('click', () => {
  if (!envelope.classList.contains('is-open')) {
    openLetter();
  }
});

envelope.addEventListener('keydown', (event) => {
  if ((event.key === 'Enter' || event.key === ' ') && !envelope.classList.contains('is-open')) {
    event.preventDefault();
    openLetter();
  }
});

closeBtn.addEventListener('click', closeLetter);


/* ===== Minijogo: a menina colhe as flores e monta o buquê ===== */
(function () {
  const game = document.getElementById('game');
  const scene = document.querySelector('.scene');
  const cv = document.getElementById('gameCanvas');
  const ctx = cv.getContext('2d');
  const slotsEl = document.getElementById('slots');
  const msg = document.getElementById('gameMsg');
  const W = 360, H = 480, DPR = 2, TOTAL = 7, SPEED = 2.8;
  const EMOJIS = ['🌸', '🌷', '🌼', '🌹', '🌻', '🌺', '💮'];
  cv.width = W * DPR; cv.height = H * DPR; ctx.scale(DPR, DPR);

  const girl = { x: W / 2, y: H - 70 };
  let target = null, dragging = false, finished = false, got = 0;
  const keys = {}, pops = [], flowers = [];

  for (let i = 0; i < 400 && flowers.length < TOTAL; i++) {
    const x = 40 + Math.random() * (W - 80), y = 120 + Math.random() * (H - 220);
    if (flowers.every(f => Math.hypot(f.x - x, f.y - y) > 70) && Math.hypot(x - girl.x, y - girl.y) > 90) {
      flowers.push({ x, y, e: EMOJIS[flowers.length], got: false, p: Math.random() * 6 });
    }
  }
  const tufts = Array.from({ length: 45 }, () => ({ x: Math.random() * W, y: 20 + Math.random() * (H - 20) }));
  for (let i = 0; i < TOTAL; i++) slotsEl.appendChild(document.createElement('span'));

  function setTarget(e) {
    const r = cv.getBoundingClientRect();
    target = { x: (e.clientX - r.left) * W / r.width, y: (e.clientY - r.top) * H / r.height };
  }
  cv.addEventListener('pointerdown', e => { dragging = true; setTarget(e); });
  cv.addEventListener('pointermove', e => { if (dragging) setTarget(e); });
  addEventListener('pointerup', () => { dragging = false; });
  addEventListener('keydown', e => { keys[e.key.toLowerCase()] = true; });
  addEventListener('keyup', e => { keys[e.key.toLowerCase()] = false; });

  function update() {
    let dx = 0, dy = 0;
    if (keys.arrowleft || keys.a) dx -= 1;
    if (keys.arrowright || keys.d) dx += 1;
    if (keys.arrowup || keys.w) dy -= 1;
    if (keys.arrowdown || keys.s) dy += 1;
    if (dx || dy) {
      target = null;
      const n = Math.hypot(dx, dy);
      girl.x += dx / n * SPEED; girl.y += dy / n * SPEED;
    } else if (target) {
      const d = Math.hypot(target.x - girl.x, target.y - girl.y);
      if (d < SPEED) target = null;
      else { girl.x += (target.x - girl.x) / d * SPEED; girl.y += (target.y - girl.y) / d * SPEED; }
    }
    girl.x = Math.min(W - 20, Math.max(20, girl.x));
    girl.y = Math.min(H - 20, Math.max(95, girl.y));
    flowers.forEach(f => {
      if (!f.got && Math.hypot(f.x - girl.x, f.y - girl.y) < 30) {
        f.got = true; got++;
        pops.push({ x: f.x, y: f.y, t: 0 });
        const s = slotsEl.children[got - 1];
        s.textContent = f.e; s.classList.add('filled');
      }
    });
    if (got === TOTAL && !finished) finish();
  }

  function emoji(ch, x, y, size) {
    ctx.font = size + 'px "Apple Color Emoji","Segoe UI Emoji",sans-serif';
    ctx.fillText(ch, x, y);
  }

  function draw(t) {
    const g = ctx.createLinearGradient(0, 0, 0, H);
    g.addColorStop(0, '#d9f2c4'); g.addColorStop(1, '#9fd47a');
    ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
    ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillStyle = '#6fb04d';
    tufts.forEach(u => emoji('ᴗ', u.x, u.y, 14));
    const items = flowers.filter(f => !f.got).map(f => ({ y: f.y, f }));
    items.push({ y: girl.y, girl: true });
    items.sort((a, b) => a.y - b.y).forEach(it => {
      if (it.girl) {
        const walking = target || keys.arrowleft || keys.arrowright || keys.arrowup || keys.arrowdown || keys.w || keys.a || keys.s || keys.d;
        const bob = walking ? Math.sin(t / 90) * 3 : 0;
        ctx.fillStyle = 'rgba(0,0,0,0.15)';
        ctx.beginPath(); ctx.ellipse(girl.x, girl.y + 24, 18, 6, 0, 0, 7); ctx.fill();
        emoji('👧', girl.x, girl.y + bob, 46);
        if (got > 0) emoji('💐', girl.x + 24, girl.y + 10 + bob, 26);
      } else {
        const f = it.f;
        emoji(f.e, f.x, f.y + Math.sin(t / 400 + f.p) * 2, 34);
      }
    });
    pops.forEach(p => { p.t++; emoji('✨', p.x, p.y - p.t * 0.8, 24); });
    while (pops.length && pops[0].t > 40) pops.shift();
  }

  function reveal() {
    game.classList.add('fade');
    setTimeout(() => {
      game.classList.add('is-hidden');
      scene.classList.remove('is-hidden');
      scene.classList.add('fade-in');
    }, 600);
  }
  function finish() {
    finished = true;
    msg.classList.add('show');
    setTimeout(reveal, 2200);
  }
  document.getElementById('skipBtn').addEventListener('click', () => { finished = true; reveal(); });

  (function frame(t) {
    if (finished) { draw(t); if (!game.classList.contains('is-hidden')) requestAnimationFrame(frame); return; }
    update(); draw(t); requestAnimationFrame(frame);
  })(0);
})();
