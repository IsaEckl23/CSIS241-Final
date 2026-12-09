const rimsButton = document.querySelector("#rims");
const spoilButton = document.querySelector("#spoil");
const fbumpButton = document.querySelector("#fbump");
const rbumpButton = document.querySelector("#rbump");
const total = document.querySelector("#total");
const partlist = document.querySelector("#partlist");

let rimsData = [rimsButton, 1200, 0]; // Array structure: [Button Name, Price, In Cart Flag]
let spoilData = [spoilButton, 175, 0];
let fbumpData = [fbumpButton, 350, 0];
let rbumpData = [rbumpButton, 300, 0];
let numTotal = 0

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

rimsButton.addEventListener("click", () => {cartUpdate(rimsData);}); // Call cartUpdate function on click
spoilButton.addEventListener("click", () => {cartUpdate(spoilData);});
fbumpButton.addEventListener("click", () => {cartUpdate(fbumpData);});
rbumpButton.addEventListener("click", () => {cartUpdate(rbumpData);});