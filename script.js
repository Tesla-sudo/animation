// 📚 Part 2: Functions with Parameters, Return Values, and Scope

// Function to calculate area
function calculateArea(width, height) {
  return width * height;
}

// Triggered by button
function calculateAndShowArea() {
  const width = parseFloat(document.getElementById('widthInput').value);
  const height = parseFloat(document.getElementById('heightInput').value);
  const result = calculateArea(width, height);
  const output = document.getElementById('areaResult');

  if (!isNaN(result)) {
    output.textContent = `Area: ${result} square units.`;
  } else {
    output.textContent = "Please enter valid numbers.";
  }
}

// Local vs Global scope example
let globalMessage = "I'm a global variable";

function scopeDemo() {
  let localMessage = "I'm a local variable";
  console.log(globalMessage); // Accessible
  console.log(localMessage);  // Accessible
}

// Uncomment to test in browser console
// scopeDemo();
// console.log(localMessage); // Error: not defined


// 🎬 Part 3: JS triggers CSS animations

// Animate Box
const box = document.getElementById('animatedBox');
document.getElementById('animateBoxBtn').addEventListener('click', () => {
  box.classList.remove('animate'); // Reset animation
  void box.offsetWidth; // Force reflow
  box.classList.add('animate'); // Trigger animation
});

// Modal open/close logic
const modal = document.getElementById('modal');
const openModalBtn = document.getElementById('openModalBtn');
const closeModalBtn = document.getElementById('closeModalBtn');

openModalBtn.addEventListener('click', () => {
  modal.classList.remove('hidden');
});

closeModalBtn.addEventListener('click', () => {
  modal.classList.add('hidden');
});
