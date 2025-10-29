// Generate a random hex color string like #a1b2c3
function randomHexColor() {
  const hex = Math.floor(Math.random() * 0xFFFFFF).toString(16).padStart(6, '0');
  return `#${hex}`;
}

document.addEventListener('DOMContentLoaded', () => {
  const btn = document.getElementById('colorBtn');
  const label = document.getElementById('colorLabel');
  if (!btn) return;

  function setRandomBackground() {
    const color = randomHexColor();
    document.body.style.backgroundColor = color;
    if (label) label.textContent = color;
  }

  btn.addEventListener('click', setRandomBackground);
});

// Export for testing (if used in a bundler/test environment)
if (typeof module !== 'undefined' && module.exports) {
  module.exports = { randomHexColor };
}
