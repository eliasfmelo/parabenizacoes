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
  const card = document.getElementById('flowerCard');
  const W = 360, H = 480, DPR = 2, SPEED = 2.8;

  // Mensagem de cada flor, na ordem em que são colhidas
  const MENSAGENS = [
    'Cada flor aqui guarda uma memória boa, uma risada no corredor e tudo o que te trouxe até este momento.',
    'Você cresceu, superou desafios e floresceu muito mais do que imagina ao longo desses anos.',
    'Os dias de aula chegam ao fim, mas as histórias e os laços construídos nesse tempo ficam para sempre.',
    'Fechar o ciclo do ensino médio é como terminar de montar um buquê: dá orgulho olhar para tudo o que foi colhido.',
    'O mundo lá fora é imenso e cheio de novos jardins esperando para você explorar no seu próprio ritmo.',
    'Que a próxima fase venha leve, cheia de descobertas incríveis e com a mesma luz que você trouxe até aqui.',
    'O ensino médio acabou, mas a sua melhor primavera está apenas começando. Voa!'
  ];
  const TOTAL = MENSAGENS.length;

  // Flores desenhadas. Para usar fotos, coloque flores/flor1.png ... flores/flor7.png
  const ESTILOS = [
    { n: 8, l: 30, w: 8, c: '#ffb3d1', s: '#f48fb1', m: '#ffd54f', r: 9 },
    { n: 5, l: 30, w: 15, c: '#e53935', s: '#b71c1c', m: '#3e2723', r: 8 },
    { n: 14, l: 34, w: 5, c: '#ffca28', s: '#f9a825', m: '#6d4c41', r: 15 },
    { n: 6, l: 32, w: 11, c: '#ba68c8', s: '#8e24aa', m: '#fff176', r: 7 },
    { n: 12, l: 32, w: 6, c: '#ffffff', s: '#cfd8dc', m: '#ffd54f', r: 9 },
    { n: 6, l: 30, w: 12, c: '#ff9800', s: '#e65100', m: '#fff3e0', r: 6 },
    { n: 5, l: 30, w: 13, c: '#64b5f6', s: '#1e88e5', m: '#fff59d', r: 7 }
  ];
  function desenharFlor(c) {
    const s = document.createElement('canvas'); s.width = 100; s.height = 140;
    const x = s.getContext('2d');
    x.strokeStyle = '#4f8f3a'; x.lineWidth = 5; x.beginPath();
    x.moveTo(50, 70); x.quadraticCurveTo(46, 105, 50, 136); x.stroke();
    x.fillStyle = '#5fa944';
    x.beginPath(); x.ellipse(36, 108, 14, 6, -0.6, 0, 7); x.fill();
    x.beginPath(); x.ellipse(64, 98, 14, 6, 0.6, 0, 7); x.fill();
    x.translate(50, 50);
    for (let i = 0; i < c.n; i++) {
      x.save(); x.rotate(i * 2 * Math.PI / c.n);
      x.fillStyle = c.c; x.strokeStyle = c.s; x.lineWidth = 1.5;
      x.beginPath(); x.ellipse(0, -c.l / 2 - 6, c.w, c.l / 2, 0, 0, 7); x.fill(); x.stroke();
      x.restore();
    }
    x.fillStyle = c.m; x.beginPath(); x.arc(0, 0, c.r, 0, 7); x.fill();
    return s;
  }
  const sprites = ESTILOS.map(desenharFlor);
  const srcs = sprites.map(s => s.toDataURL());
  sprites.forEach((_, i) => {           // se existir foto, ela substitui o desenho
    const img = new Image();
    img.onload = () => { sprites[i] = img; srcs[i] = img.src; };
    img.src = 'flores/flor' + (i + 1) + '.png';
  });

  cv.width = W * DPR; cv.height = H * DPR; ctx.scale(DPR, DPR);
  const girl = { x: 55, y: H - 45 };
  let target = null, dragging = false, finished = false, paused = false, got = 0;
  const keys = {}, pops = [];
  // Flores enfileiradas em uma trilha sinuosa, de baixo para cima
  const flowers = Array.from({ length: TOTAL }, (_, i) => {
    const t = i / (TOTAL - 1);
    return { x: W / 2 + Math.sin(t * Math.PI * 2) * 95, y: 405 - t * 265, i, got: false, p: i * 1.3 };
  });
  const tufts = Array.from({ length: 45 }, () => ({ x: Math.random() * W, y: 20 + Math.random() * (H - 20) }));
  for (let i = 0; i < TOTAL; i++) slotsEl.appendChild(document.createElement('span'));

  function setTarget(e) {
    const r = cv.getBoundingClientRect();
    target = { x: (e.clientX - r.left) * W / r.width, y: (e.clientY - r.top) * H / r.height };
  }
  cv.addEventListener('pointerdown', e => { if (paused) return; dragging = true; setTarget(e); });
  cv.addEventListener('pointermove', e => { if (dragging && !paused) setTarget(e); });
  addEventListener('pointerup', () => { dragging = false; });
  addEventListener('keydown', e => { keys[e.key.toLowerCase()] = true; });
  addEventListener('keyup', e => { keys[e.key.toLowerCase()] = false; });

  function mostrarMensagem() {
    paused = true; target = null; dragging = false;
    document.getElementById('flowerNum').textContent = 'Flor ' + got + ' de ' + TOTAL;
    document.getElementById('flowerText').textContent = MENSAGENS[got - 1];
    document.getElementById('flowerNext').textContent = got === TOTAL ? 'Montar o buquê 💐' : 'Continuar';
    card.classList.add('show');
  }
  document.getElementById('flowerNext').addEventListener('click', () => {
    card.classList.remove('show');
    if (got === TOTAL) finish(); else paused = false;
  });

  function update() {
    if (paused || finished) return;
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
    const f = flowers.find(f => !f.got && Math.hypot(f.x - girl.x, f.y - girl.y) < 32);
    if (f) {
      f.got = true; got++;
      pops.push({ x: f.x, y: f.y - 30, t: 0 });
      const slot = slotsEl.children[got - 1];
      const im = document.createElement('img'); im.src = srcs[f.i]; im.alt = '';
      slot.appendChild(im); slot.classList.add('filled');
      mostrarMensagem();
    }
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
        const walking = !paused && !finished && (target || keys.arrowleft || keys.arrowright || keys.arrowup || keys.arrowdown || keys.w || keys.a || keys.s || keys.d);
        const bob = walking ? Math.sin(t / 90) * 3 : 0;
        ctx.fillStyle = 'rgba(0,0,0,0.15)';
        ctx.beginPath(); ctx.ellipse(girl.x, girl.y + 24, 18, 6, 0, 0, 7); ctx.fill();
        emoji('👧', girl.x, girl.y + bob, 46);
        if (got > 0) emoji('💐', girl.x + 24, girl.y + 10 + bob, 26);
      } else {
        const f = it.f, sp = sprites[f.i];
        const w = 52, h = Math.min(86, w * sp.height / sp.width);
        ctx.drawImage(sp, f.x - w / 2, f.y - h + 8 + Math.sin(t / 400 + f.p) * 1.5, w, h);
      }
    });
    pops.forEach(p => { p.t++; emoji('✨', p.x, p.y - p.t * 0.8, 24); });
    while (pops.length && pops[0].t > 40) pops.shift();
  }

  function reveal() {
    card.classList.remove('show');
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
    update(); draw(t);
    if (!game.classList.contains('is-hidden')) requestAnimationFrame(frame);
  })(0);
})();
