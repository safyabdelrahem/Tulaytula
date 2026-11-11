/* ========================================
   TULAYTULA - Coming Soon countdown (vanilla JS)
   ======================================== */

// Easy to change: launch date/time
const LAUNCH_DATE = new Date('2026-12-31T00:00:00');

// 7-segment LCD digit maps (segments a-g)
//   a
// f   b
//   g
// e   c
//   d
const SEGMENTS = {
  0: 'abcdef',
  1: 'bc',
  2: 'abdeg',
  3: 'abcdg',
  4: 'bcfg',
  5: 'acdfg',
  6: 'acdefg',
  7: 'abc',
  8: 'abcdefg',
  9: 'abcdfg'
};

// Segment geometry in a 60x100 viewBox.
// Each segment is a filled <polygon> with 45-degree-chamfered ends.
// Only the active segments for a digit are drawn (no ghost/inactive segments).
// Thickness: 9px. Gaps between segments: 2px.
const SEG_POLYS = {
  a: '12,4 48,4 44,13 16,13',
  b: '50,6 50,44 41,40 41,10',
  c: '50,56 50,94 41,90 41,60',
  d: '12,96 48,96 44,87 16,87',
  e: '10,56 10,94 19,90 19,60',
  f: '10,6 10,44 19,40 19,10',
  g: '12,46 48,46 44,54 16,54'
};

const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)');

function digitSVG(d) {
  const on = SEGMENTS[d];
  let polys = '';
  for (const seg of 'abcdefg') {
    if (!on.includes(seg)) continue;
    polys +=
      '<polygon points="' +
      SEG_POLYS[seg] +
      '" fill="#0B1A3B" focusable="false" aria-hidden="true"/>';
  }
  return (
    '<svg viewBox="0 0 60 100" xmlns="http://www.w3.org/2000/svg" ' +
    'focusable="false" aria-hidden="true">' +
    polys +
    '</svg>'
  );
}

function setDigit(el, value) {
  const html = digitSVG(value);
  if (el.innerHTML === html) return;
  if (!prefersReduced.matches) {
    el.style.opacity = '0';
  }
  el.innerHTML = html;
  if (!prefersReduced.matches) {
    requestAnimationFrame(() => {
      el.style.opacity = '1';
    });
  }
}

function renderGroup(group, value, minDigits) {
  const s = String(value).padStart(minDigits, '0');
  const container = document.getElementById('cs-digits-' + group);
  // Ensure enough digit boxes exist (days may exceed 2 digits)
  while (container.children.length < s.length) {
    const box = document.createElement('div');
    box.className = 'cs-digit';
    container.appendChild(box);
  }
  s.split('').forEach((ch, i) => {
    setDigit(container.children[i], parseInt(ch, 10));
  });
}

function updateCountdown() {
  const now = new Date();
  let diff = LAUNCH_DATE - now;
  if (diff < 0) diff = 0;

  const totalSec = Math.floor(diff / 1000);
  const days = Math.floor(totalSec / 86400);
  const hours = Math.floor((totalSec % 86400) / 3600);
  const minutes = Math.floor((totalSec % 3600) / 60);

  renderGroup('days', days, 2);
  renderGroup('hours', hours, 2);
  renderGroup('minutes', minutes, 2);

  const container = document.getElementById('cs-countdown');
  container.setAttribute(
    'aria-label',
    days + ' days, ' + hours + ' hours, ' + minutes + ' minutes until launch'
  );
}

document.addEventListener('DOMContentLoaded', () => {
  updateCountdown();
  setInterval(updateCountdown, 1000);
});
