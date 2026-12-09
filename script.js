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
