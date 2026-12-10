// Select document elements
const rimsButton = document.querySelector("#rims");
const hoodButton = document.querySelector("#hood");
const spoilButton = document.querySelector("#spoil");
const fbumpButton = document.querySelector("#fbump");
const rbumpButton = document.querySelector("#rbump");
const skirtButton = document.querySelector("#skirt");
const tintButton = document.querySelector("#tint");
const towButton = document.querySelector("#tow");
const total = document.querySelector("#total");

// Data arrays for each part
// Array structure: [Button Name, Price, In Cart Flag]
let rimsData = [rimsButton, 1200, 0];
let hoodData = [hoodButton, 600, 0];
let spoilData = [spoilButton, 175, 0];
let fbumpData = [fbumpButton, 350, 0];
let rbumpData = [rbumpButton, 300, 0];
let skirtData = [skirtButton, 150, 0];
let tintData = [tintButton, 60, 0];
let towData = [towButton, 20, 0];
let numTotal = 0;

// Function for updating cart on button click
function cartUpdate(data) {
  if (data[2] === 0) {                         // Check In Cart False
    numTotal += data[1];                       // Add price to total
    total.textContent = "Total: $" + numTotal; // Update display
    data[0].textContent = "Remove From Cart";  // Update button
    data[2] += 1;                              // Flag item as In Cart
  } else if (data[2] === 1) {                  // Reverse function
    numTotal -= data[1];
    total.textContent = "Total: $" + numTotal; 
    data[0].textContent = "Add To Cart";  
    data[2] -= 1;
  }
}

// Call cartUpdate function on click
rimsButton.addEventListener("click", () => {cartUpdate(rimsData);});
hoodButton.addEventListener("click", () => {cartUpdate(hoodData);});
spoilButton.addEventListener("click", () => {cartUpdate(spoilData);});
fbumpButton.addEventListener("click", () => {cartUpdate(fbumpData);});
rbumpButton.addEventListener("click", () => {cartUpdate(rbumpData);});
skirtButton.addEventListener("click", () => {cartUpdate(skirtData);});
tintButton.addEventListener("click", () => {cartUpdate(tintData);});
towButton.addEventListener("click", () => {cartUpdate(towData);});