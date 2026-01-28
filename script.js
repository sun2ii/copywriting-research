// ====================
// GOOGLE FONTS LOADER
// ====================

// Dynamically load a Google Font by injecting a <link> tag
const loadFont = (fontName) => {
  const existingLink = document.querySelector(`link[data-font="${fontName}"]`);
  if (existingLink) return; // Already loaded

  const link = document.createElement('link');
  link.href = `https://fonts.googleapis.com/css2?family=${fontName.replace(/ /g, '+')}:wght@100;200;300;400;500;600;700;800;900&display=swap`;
  link.rel = 'stylesheet';
  link.dataset.font = fontName;
  document.head.appendChild(link);
};

// Load default font on page load
loadFont('Inter');

// ====================
// STATE & ELEMENTS
// ====================

const stage = document.getElementById('stage');
const stageImage = document.getElementById('stageImage');
const textLayer = document.getElementById('textLayer');
const imageUpload = document.getElementById('imageUpload');
const fontSelect = document.getElementById('fontSelect');
const fontSize = document.getElementById('fontSize');
const fontWeight = document.getElementById('fontWeight');
const lineHeight = document.getElementById('lineHeight');
const letterSpacing = document.getElementById('letterSpacing');
const textColor = document.getElementById('textColor');
const bgColor = document.getElementById('bgColor');
const bgToggle = document.getElementById('bgToggle');
const resetPosition = document.getElementById('resetPosition');

// Value display spans
const fontSizeValue = document.getElementById('fontSizeValue');
const fontWeightValue = document.getElementById('fontWeightValue');
const lineHeightValue = document.getElementById('lineHeightValue');
const letterSpacingValue = document.getElementById('letterSpacingValue');

// ====================
// IMAGE UPLOAD
// ====================

imageUpload.addEventListener('change', (e) => {
  const file = e.target.files[0];
  if (!file) return;

  const reader = new FileReader();
  reader.onload = (event) => {
    stageImage.src = event.target.result;
    stageImage.style.display = 'block';
    stage.classList.add('has-image');
  };
  reader.readAsDataURL(file);
});

// ====================
// TYPOGRAPHY CONTROLS
// ====================

// Font selector
fontSelect.addEventListener('change', (e) => {
  const selectedFont = e.target.value;
  loadFont(selectedFont);
  textLayer.style.fontFamily = `'${selectedFont}', sans-serif`;
});

// Font size
fontSize.addEventListener('input', (e) => {
  const value = e.target.value;
  textLayer.style.fontSize = `${value}px`;
  fontSizeValue.textContent = value;
});

// Font weight
fontWeight.addEventListener('input', (e) => {
  const value = e.target.value;
  textLayer.style.fontWeight = value;
  fontWeightValue.textContent = value;
});

// Line height
lineHeight.addEventListener('input', (e) => {
  const value = e.target.value;
  textLayer.style.lineHeight = value;
  lineHeightValue.textContent = value;
});

// Letter spacing
letterSpacing.addEventListener('input', (e) => {
  const value = e.target.value;
  textLayer.style.letterSpacing = `${value}px`;
  letterSpacingValue.textContent = value;
});

// Text color
textColor.addEventListener('input', (e) => {
  textLayer.style.color = e.target.value;
});

// Background color
bgColor.addEventListener('input', (e) => {
  textLayer.style.backgroundColor = e.target.value;
});

// Background toggle
bgToggle.addEventListener('change', (e) => {
  if (e.target.checked) {
    textLayer.style.backgroundColor = bgColor.value;
    textLayer.style.padding = '12px 20px';
  } else {
    textLayer.style.backgroundColor = 'transparent';
    textLayer.style.padding = '0';
  }
});

// ====================
// DRAG FUNCTIONALITY
// ====================

let isDragging = false;
let dragOffsetX = 0;
let dragOffsetY = 0;

textLayer.addEventListener('mousedown', (e) => {
  // Don't drag if user is editing text
  if (textLayer.classList.contains('editing')) return;

  isDragging = true;
  textLayer.classList.add('dragging');

  // Calculate offset from mouse to element's current position
  const rect = textLayer.getBoundingClientRect();
  dragOffsetX = e.clientX - rect.left;
  dragOffsetY = e.clientY - rect.top;

  e.preventDefault();
});

document.addEventListener('mousemove', (e) => {
  if (!isDragging) return;

  const stageRect = stage.getBoundingClientRect();

  // Calculate new position relative to stage
  let newX = e.clientX - stageRect.left - dragOffsetX;
  let newY = e.clientY - stageRect.top - dragOffsetY;

  // Update position using absolute positioning
  textLayer.style.left = `${newX}px`;
  textLayer.style.top = `${newY}px`;
  textLayer.style.transform = 'none'; // Remove centering transform
});

document.addEventListener('mouseup', () => {
  if (isDragging) {
    isDragging = false;
    textLayer.classList.remove('dragging');
  }
});

// ====================
// CONTENTEDITABLE
// ====================

// Double-click to enter edit mode
textLayer.addEventListener('dblclick', (e) => {
  textLayer.classList.add('editing');
  e.stopPropagation();
});

// When user clicks outside, disable editing mode
document.addEventListener('click', (e) => {
  if (!textLayer.contains(e.target)) {
    textLayer.classList.remove('editing');
  }
});

// ====================
// RESET POSITION
// ====================

resetPosition.addEventListener('click', () => {
  textLayer.style.left = '50%';
  textLayer.style.top = '50%';
  textLayer.style.transform = 'translate(-50%, -50%)';
});
