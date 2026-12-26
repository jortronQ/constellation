// Convert the viewport term to reference rem, not to the user’s enlarged root.
function updateDisplay() {
  const referenceRem = 16;
  const viewportTerm = window.innerWidth * 0.025 / referenceRem;
  document.documentElement.style.setProperty('--display-fit', `${2 + viewportTerm}rem`);
}
updateDisplay();
window.addEventListener('resize', updateDisplay);
