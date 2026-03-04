import "./style.css";

// --- DOM elements ---
const custom = document.querySelector(".js-custom");
const bill = document.querySelector(".js-bill");
const people = document.querySelector(".js-people");
const tipOptions = document.querySelectorAll(".js-tip-options button");
const tipPerPerson = document.querySelector(".js-tip-per-person");
const totalPerPerson = document.querySelector(".js-total-per-person");
const btnReset = document.querySelector(".js-btn-reset");

// --- State ---
let tipArray = [5, 10, 15, 25, 50, 0];
let tip = 0;

// --- Function Declarations ---
function handleInput(event) {
  const target = event.target;

  if (target.matches(".js-bill")) {
    // allow values from 0 to 9 and only one .
    target.value = target.value
      .replace(/[^0-9.]/g, "")
      .replace(/(\..*)\./g, "$1");
  } else {
    target.value = target.value.replace(/\D/g, "");
  }

  if (target.matches(".js-custom")) {
    if (Number(target.value) > 100) target.value = "100";
  }

  calculateTip();
}

function updateResetState() {
  if (!bill.value && !people.value && !tip) {
    btnReset.classList.replace('bg-primary-green', 'bg-grey-500')
  } else {
    btnReset.classList.replace('bg-grey-500', 'bg-primary-green')
  }
}

function calculateTip() {
  const tipAmount = (Number(bill.value) * tip) / 100;
  const tipPerPersonAmount = tipAmount / Number(people.value);
  const totalPerPersonAmount =
    (Number(bill.value) + tipAmount) / Number(people.value);

  if (!bill.value || !people.value || people.value === "0" || !tip) {
    tipPerPerson.textContent = "$0.00";
    totalPerPerson.textContent = "$0.00";
    updateResetState();
    return;
  }

  tipPerPerson.textContent = `$${tipPerPersonAmount.toFixed(2)}`;
  totalPerPerson.textContent = `$${totalPerPersonAmount.toFixed(2)}`;

  updateResetState();
}

function reset() {
  
  // Reset all input fields
  bill.value = "";
  people.value = "";
  custom.value = "";

  // Reset tip values
  tip = 0;
  tipArray[5] = 0;

  // Reset displayed results
  tipPerPerson.textContent = "$0.00";
  totalPerPerson.textContent = "$0.00";

  // Optional: remove active class from tip buttons
  tipOptions.forEach((btn) => btn.classList.remove("active"));
  updateResetState();
}

// Reset on DOMContentLoaded and on reset button clicked
window.addEventListener("DOMContentLoaded", reset);
btnReset.addEventListener("click", reset);

// Combined event listeners for all fields
[custom, bill, people].forEach((el) => {
  el.addEventListener("keydown", (e) => {
    if (e.key === "Enter") {
    e.preventDefault();
  }
  });
  el.addEventListener("input", handleInput);
});


custom.addEventListener("input", () => {
  tipArray[5] = Number(custom.value);
  tip = tipArray[5];
  calculateTip();
});

custom.addEventListener("click", () => {
  tipOptions.forEach((option) => {
    option.classList.replace("bg-primary-green", "bg-secondary-green");
  });
});

tipOptions.forEach((option, index) => {
  option.addEventListener("click", (e) => {
    tipOptions.forEach((option) => {
      option.classList.replace("bg-primary-green", "bg-secondary-green");
    });
    option.classList.replace("bg-secondary-green", "bg-primary-green");
    e.preventDefault();
    tip = tipArray[index];
    calculateTip();
  });
});