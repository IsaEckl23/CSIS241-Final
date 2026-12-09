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

// Only allow 4 digits in the year box
yearInput.addEventListener("input", function () {
  if (yearInput.value.length > 4) {
    yearInput.value = yearInput.value.slice(0, 4);
  }
});

// Press Enter in the year box to check, same as clicking the button
yearInput.addEventListener("keydown", function (event) {
  if (event.key === "Enter") {
    checkEligibility();
  }
});