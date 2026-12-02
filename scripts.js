// ELIGIBILITY CHECKER

const checkBtn = document.getElementById("check-btn");
const yearInput = document.getElementById("car-year");
const result = document.getElementById("result");

// Named function that checks year
function checkEligibility() {
  if (yearInput.value === "") {
  result.textContent = "Please enter a model year first.";
  return;
}
  const carYear = Number(yearInput.value);       // the year they typed
  const thisYear = new Date().getFullYear();     // the current year
  const age = thisYear - carYear;                // how old the car is

  if (age >= 25) {
    result.textContent = "Eligible! This car is old enough to import.";
  } else {
    result.textContent = "Ineligible. " + (25 - age) + " more years to go.";     //Claude AI assisted to add the (25 - age) +
  }

    yearInput.value = "";   // clears the box after checking
}

checkBtn.addEventListener("click", checkEligibility);


// CART CALCULATOR

const rimsButton = document.querySelector("#rims");
const total = document.querySelector("#total");

let numTotal = 0;
let rimsData = [rimsButton, 200, 0];

function cartUpdate(data) {
  if (data[2] === 0) {
    numTotal += data[1];
    total.textContent = "$" + numTotal;
    data[2] += 1;
  } else if (data[2] === 1) {
    numTotal -= data[1];
    total.textContent = "$" + numTotal;
    data[2] -= 1;
  }
}

rimsButton.addEventListener("click", () => cartUpdate(rimsData));