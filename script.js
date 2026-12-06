
'use strict';

// Central unit configuration: kilograms per unit.
const UNITS = Object.freeze({
  mg: { name: 'Milligram', symbol: 'mg', kg: 0.000001 },
  g: { name: 'Gram', symbol: 'g', kg: 0.001 },
  kg: { name: 'Kilogram', symbol: 'kg', kg: 1 },
  t: { name: 'Metric tonne', symbol: 't', kg: 1000 },
  oz: { name: 'Avoirdupois ounce', symbol: 'oz', kg: 0.028349523125 },
  lb: { name: 'Avoirdupois pound', symbol: 'lb', kg: 0.45359237 },
  st: { name: 'Stone', symbol: 'st', kg: 6.35029318 }
});

for (const unit of Object.values(UNITS)) Object.freeze(unit);

const MAX_INPUT = 1e12;
const MIN_POSITIVE = 1e-300;

const NUMBER_PATTERN =
  /^\+?(?:\d+(?:\.\d*)?|\.\d+)(?:[eE][+-]?\d+)?$/;

const $ = id => document.getElementById(id);

const form = $('converter-form');
const valueField = $('value');
const fromField = $('from');
const toField = $('to');

const feedback = $('feedback');
const placeholder = $('placeholder');
const resultContent = $('result-content');

let latestResult = '';
let latestFormula = '';

function isSupportedUnit(key) {
  return Object.prototype.hasOwnProperty.call(UNITS, key);
}

function parseValue(raw) {
  const text = raw.trim();

  if (!NUMBER_PATTERN.test(text)) {
    throw new Error(
      'Use a non-negative number, such as 2.5 or 1e3.'
    );
  }

  const value = Number(text);

  if (!Number.isFinite(value) || value > MAX_INPUT) {
    throw new Error(
      'Enter a finite value up to 1 trillion.'
    );
  }

  const mantissa = text.split(/[eE]/)[0];
  const nonzeroText = /[1-9]/.test(mantissa);

  if (
    nonzeroText &&
    (value === 0 || value < MIN_POSITIVE)
  ) {
    throw new Error(
      'Positive values must be at least 1e-300.'
    );
  }

  return value;
}

// Pure conversion function: no DOM access.
function convert(value, source, target) {
  if (!isSupportedUnit(source) || !isSupportedUnit(target)) {
    throw new Error('Choose supported units.');
  }

  if (
    !Number.isFinite(value) ||
    value < 0 ||
    value > MAX_INPUT
  ) {
    throw new Error(
      'The value is outside the supported range.'
    );
  }

  if (value === 0 || source === target) {
    return value;
  }

  const result =
    value * UNITS[source].kg / UNITS[target].kg;

  if (!Number.isFinite(result)) {
    throw new Error(
      'The converted value is outside the numeric range.'
    );
  }

  return result;
}

function formatNumber(number) {
  if (number === 0) return '0';

  const abs = Math.abs(number);

  if (abs >= 1e15 || abs < 1e-7) {
    return number.toExponential(6).replace(/\.?0+e/, 'e');
  }

  return new Intl.NumberFormat('en-US', {
    maximumSignificantDigits: 10
  }).format(number);
}

function clearResult() {
  placeholder.classList.remove('hidden');
  resultContent.classList.add('hidden');

  latestResult = '';
  latestFormula = '';
}

function clearFeedback() {
  feedback.textContent = '';

  valueField.removeAttribute('aria-invalid');
  fromField.removeAttribute('aria-invalid');
  toField.removeAttribute('aria-invalid');
}

function showError(field, message) {
  clearResult();

  feedback.textContent = message;
  field.setAttribute('aria-invalid', 'true');
  field.focus();
}

function populateUnits() {
  for (const [key, unit] of Object.entries(UNITS)) {
    const label = `${unit.name} (${unit.symbol})`;

    fromField.add(new Option(label, key));
    toField.add(new Option(label, key));
  }

  fromField.value = 'kg';
  toField.value = 'g';
}

function performConversion() {
  clearFeedback();
  clearResult();

  let value;

  try {
    value = parseValue(valueField.value);
  } catch (error) {
    showError(valueField, error.message);
    return false;
  }

  const source = fromField.value;
  const target = toField.value;

  if (!isSupportedUnit(source)) {
    showError(fromField, 'Choose a supported From unit.');
    return false;
  }

  if (!isSupportedUnit(target)) {
    showError(toField, 'Choose a supported To unit.');
    return false;
  }

  try {
    const result = convert(value, source, target);

    const sourceUnit = UNITS[source];
    const targetUnit = UNITS[target];

    const formatted = formatNumber(result);
    const inputFormatted = formatNumber(value);

    latestResult = `${formatted} ${targetUnit.symbol}`;

    latestFormula =
      `${inputFormatted} ${sourceUnit.symbol} × ` +
      `${sourceUnit.kg} / ${targetUnit.kg} = ` +
      `${formatted} ${targetUnit.symbol}`;

    $('result-caption').textContent =
      `${sourceUnit.name} → ${targetUnit.name}`;

    $('answer').textContent = formatted;

    $('answer-unit').textContent =
      targetUnit.name + ' (' + targetUnit.symbol + ')';

    $('formula').textContent = latestFormula;

    placeholder.classList.add('hidden');
    resultContent.classList.remove('hidden');

    return true;

  } catch (error) {
    showError(valueField, error.message);
    return false;
  }
}

function handleEdit() {
  clearResult();
  clearFeedback();
}

// Form submission
form.addEventListener('submit', event => {
  event.preventDefault();
  performConversion();
});

// Clear previous result when input or units change
valueField.addEventListener('input', handleEdit);
fromField.addEventListener('change', handleEdit);
toField.addEventListener('change', handleEdit);

// Reset functionality
form.addEventListener('reset', () => {
  clearFeedback();
  clearResult();

  requestAnimationFrame(() => valueField.focus());
});

// Swap From and To units
$('swap').addEventListener('click', () => {
  const old = fromField.value;

  fromField.value = toField.value;
  toField.value = old;

  handleEdit();
});

// Toast notification
function showToast(message) {
  const toast = $('toast');

  toast.textContent = message;
  toast.classList.add('show');

  clearTimeout(showToast.timer);

  showToast.timer = setTimeout(() => {
    toast.classList.remove('show');
  }, 1800);
}

// Copy functionality
async function copyText(text) {
  if (!text) return;

  try {
    await navigator.clipboard.writeText(text);
    showToast('Copied to clipboard');

  } catch {
    const temp = document.createElement('textarea');

    temp.value = text;
    document.body.appendChild(temp);

    temp.select();
    document.execCommand('copy');

    temp.remove();

    showToast('Copied to clipboard');
  }
}

$('copy').addEventListener('click', () => {
  copyText(latestResult);
});

$('copy-formula').addEventListener('click', () => {
  copyText(latestFormula);
});

// Quick conversion buttons
document.querySelectorAll('.quick').forEach(button => {
  button.addEventListener('click', () => {
    valueField.value = button.dataset.value;
    fromField.value = button.dataset.from;
    toField.value = button.dataset.to;

    performConversion();

    $('value').scrollIntoView({
      behavior: 'smooth',
      block: 'center'
    });
  });
});

// Initialize application
populateUnits();
clearResult();
clearFeedback();
