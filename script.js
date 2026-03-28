let activeField = "input1";
let yValue = 0;
let selectedFormula = 1; // default

function setActive(fieldId) {
  if (fieldId === "input1") {
    activeField = fieldId;
  }
}

function add(value) {
  document.getElementById(activeField).value += value;
}

function clearField() {
  document.getElementById(activeField).value = "";
}

function deleteLast() {
  let field = document.getElementById(activeField);
  field.value = field.value.slice(0, -1);
}

// Set percentage
function setY(value) {
  yValue = value;
  document.getElementById("input2").value = value ;
}

// Select formula
function setFormula(num) {
  selectedFormula = num;

  let buttons = document.querySelectorAll(".formula-select button");

  buttons.forEach(btn => btn.classList.remove("active"));
  buttons[num - 1].classList.add("active");
}
// Calculate
function calculate() {
  let x = parseFloat(document.getElementById("input1").value) || 0;
  let y = yValue / 100;

  let result = 0;

  if (selectedFormula === 1) {
    // 🔥 Formula 1: Upper Buffer
    result = x + (x * y);

  } else if (selectedFormula === 2) {
    // 🔥 Formula 2: Lower Buffer
    result = x - (x * y);
  }

  document.getElementById("result").value = result;
}