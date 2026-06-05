// Conversion logic
function toC(val, unit) {
  if (unit === 'C') return val;
  if (unit === 'F') return (val - 32) * 5 / 9;
  if (unit === 'K') return val - 273.15;
}

function fromC(celsius, toUnit) {
  if (toUnit === 'C') return celsius;
  if (toUnit === 'F') return (celsius * 9 / 5) + 32;
  if (toUnit === 'K') return celsius + 273.15;
}

function fmt(num) {
  if (num === null || isNaN(num)) return '—';
  return parseFloat(num.toFixed(4)).toString();
}

// State
let activeUnit = 'C';

// DOM refs
const inputEl = document.getElementById('inputValue');
const valC = document.getElementById('val-C');
const valF = document.getElementById('val-F');
const valK = document.getElementById('val-K');
const unitBtns = document.querySelectorAll('.unit-btn');
const resultCards = document.querySelectorAll('.result-card');

function animateValue(el) {
  el.classList.remove('updated');
  void el.offsetWidth; // reflow
  el.classList.add('updated');
}

function convert() {
  const raw = parseFloat(inputEl.value);
  if (inputEl.value === '' || isNaN(raw)) {
    valC.textContent = '—';
    valF.textContent = '—';
    valK.textContent = '—';
    return;
  }

  const celsius = toC(raw, activeUnit);

  const results = {
    C: fromC(celsius, 'C'),
    F: fromC(celsius, 'F'),
    K: fromC(celsius, 'K'),
  };

  // Validate Kelvin (can't go below 0K)
  if (results.K < 0) {
    valC.textContent = '⚠ Below abs. zero';
    valF.textContent = '⚠ Below abs. zero';
    valK.textContent = '⚠ Below abs. zero';
    return;
  }

  [valC, valF, valK].forEach(el => animateValue(el));
  valC.textContent = fmt(results.C) + ' °C';
  valF.textContent = fmt(results.F) + ' °F';
  valK.textContent = fmt(results.K) + ' K';
}

// Unit button toggle
unitBtns.forEach(btn => {
  btn.addEventListener('click', () => {
    unitBtns.forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    activeUnit = btn.dataset.unit;

    // Highlight active result card
    resultCards.forEach(card => card.classList.remove('active'));
    const activeCard = document.getElementById('res-' + activeUnit);
    if (activeCard) activeCard.classList.add('active');

    convert();
  });
});

// Live input
inputEl.addEventListener('input', convert);

// Copy buttons
document.querySelectorAll('.copy-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    const targetId = btn.dataset.target;
    const value = document.getElementById(targetId).textContent;
    if (value === '—' || value.includes('⚠')) return;
    navigator.clipboard.writeText(value).then(() => showToast());
  });
});

function showToast() {
  const toast = document.getElementById('toast');
  toast.classList.add('show');
  setTimeout(() => toast.classList.remove('show'), 1800);
}

// Reference bar quick-fill
document.querySelectorAll('.ref-item').forEach(item => {
  item.addEventListener('click', () => {
    const c = parseFloat(item.dataset.c);
    // Set to Celsius mode
    unitBtns.forEach(b => b.classList.remove('active'));
    document.querySelector('[data-unit="C"]').classList.add('active');
    activeUnit = 'C';

    resultCards.forEach(card => card.classList.remove('active'));
    document.getElementById('res-C').classList.add('active');

    inputEl.value = c;
    convert();
  });
});

// Init highlight
document.getElementById('res-C').classList.add('active');
