// ===== FAVORITES (cars.html) =====
// New technique used: localStorage - saves favorites in the browser so they're
// still there after the user leaves the page and comes back.


// Grab elements from the page
const favButtons = document.querySelectorAll(".fav-btn");
const favList = document.getElementById("fav-list");


// Load saved favorites
// localStorage only stores text. JSON.parse turns the saved text back into an array.
// [] = nothing saved yet.
let favorites = JSON.parse(localStorage.getItem("favorites")) || [];


// Save the favorites
// JSON.stringify turns the array into text so it can be stored.
function saveFavorites() {
  localStorage.setItem("favorites", JSON.stringify(favorites));
}


// Show the favorites list at bottom of page
function showFavorites() {
  favList.innerHTML = "";   // clear the old list first

  if (favorites.length === 0) {
    // YOUR TURN: message to show when there are no favorites
    favList.innerHTML = "<li>No favorites added.<br>Click the Favorite button to add!</li>";
  } else {
    for (let i = 0; i < favorites.length; i++) {
      const item = document.createElement("li");
      item.textContent = favorites[i];
      favList.appendChild(item);
    }
  }
}


// Updates each star button to match what's saved
function updateButtons() {
  for (let i = 0; i < favButtons.length; i++) {
    const button = favButtons[i];
    const carName = button.dataset.car;   // reads data-car="..." from the HTML

    if (favorites.includes(carName)) {
      // Is favorited
      button.textContent = "★ Favorite";
      button.setAttribute("aria-pressed", "true");
    } else {
      // Not favorited
      button.textContent = "☆ Favorite";
      button.setAttribute("aria-pressed", "false");
    }
  }
}


// Add or remove the car
function toggleFavorite(carName) {
  if (favorites.includes(carName)) {
    favorites = favorites.filter(function (name) {
      return name !== carName;
    });
  } else {
    favorites.push(carName);
  }

  saveFavorites();
  showFavorites();
  updateButtons();
}

for (let i = 0; i < favButtons.length; i++) {
  favButtons[i].addEventListener("click", function () {
    toggleFavorite(favButtons[i].dataset.car);
  });
}

// Show saved favorites when page loads
showFavorites();
updateButtons();
