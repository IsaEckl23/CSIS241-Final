const rimsButton = document.querySelector("#rims");
const spoilerButton = document.querySelector("#spoiler");
const fbumpButton = document.querySelector("#fbump");
const rbumpButton = document.querySelector("#rbump");
const total = document.querySelector("#total");

let numTotal = 0;
let rimsData = [rimsButton, 1000, 0];
let spoilerData = [spoilerButton, 200, 0];
let fbumpData = [fbumpButton, 150, 0];
let rbumpData = [rbumpButton, 175, 0];

function cartUpdate(event, data) {
  event.preventDefault();
  if (data[2] === 0) {
    numTotal += data[1];
    total.textContent = "$" + numTotal;
    data[0].textContent = "Remove From Cart";
    data[2] += 1;
  } else if (data[2] === 1) {
    numTotal -= data[1];
    total.textContent = "$" + numTotal;
    data[0].textContent = "Add To Cart";
    data[2] -= 1;
  }
}

rimsButton.addEventListener("click", (event) => {cartUpdate(event, rimsData);});
spoilerButton.addEventListener("click", (event) => {cartUpdate(event, spoilerData);});
fbumpButton.addEventListener("click", (event) => {cartUpdate(event, fbumpData);});
rbumpButton.addEventListener("click", (event) => {cartUpdate(event, rbumpData);});