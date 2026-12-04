const rimsButton = document.querySelector("#rims");
const spoilButton = document.querySelector("#spoil");
const fbumpButton = document.querySelector("#fbump");
const rbumpButton = document.querySelector("#rbump");
const total = document.querySelector("#total");

let numTotal = 0;
let rimsData = [rimsButton, 1000, 0];
let spoilData = [spoilButton, 200, 0];
let fbumpData = [fbumpButton, 175, 0];
let rbumpData = [rbumpButton, 150, 0];

function cartUpdate(data) {
  if (data[2] === 0) {
    numTotal += data[1];
    total.textContent = "Total: $" + numTotal;
    data[0].textContent = "Remove From Cart";
    data[2] += 1;
  } else if (data[2] === 1) {
    numTotal -= data[1];
    total.textContent = "Total: $" + numTotal;
    data[0].textContent = "Add To Cart";
    data[2] -= 1;
  }
}

rimsButton.addEventListener("click", () => {cartUpdate(rimsData);});
spoilButton.addEventListener("click", () => {cartUpdate(spoilData);});
fbumpButton.addEventListener("click", () => {cartUpdate(fbumpData);});
rbumpButton.addEventListener("click", () => {cartUpdate(rbumpData);});