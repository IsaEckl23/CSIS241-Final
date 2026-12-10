# JDM Cars & Parts

CSIS 241 Final Project by Brant and Isaac

**Target mastery:** Advanced

## About

This site is for people who want to import a JDM car from Japan. It shows if a car is old enough to import (the 25-year rule), what popular JDM cars cost to bring over, and has a parts market.

- `index.html`: what JDM is, the 25-year rule, and an eligibility checker
- `cars.html`: 12 JDM cars with prices and import costs, plus a favorites list
- `parts.html`: parts market with a cart

## JavaScript

**1. Saved favorites (`carscript.js`)**
New technique used: `localStorage`. Clicking Favorite on a car adds it to the My Favorites box and darkens the button. The list is saved with `localStorage`, so it's still there after you leave and come back. This helps visitors keep a shortlist of cars they're comparing.

**2. Live year limit (`importscript.js`)**
New technique used: the `input` event. The year box stops you from typing more than 4 digits, using `.slice(0, 4)` every time a key is typed. This prevents typos before you click the button.

Other JS: the eligibility checker (`checkEligibility()`) uses an if/else to show "Eligible" or how many years are left. The cart (`cartUpdate()`)(Isaac) adds and removes part prices from a total and changes button text.

## Nielsen's heuristics

| Heuristic | Example from our site | Works or needs improvement |
|---|---|---|
| Visibility of system status | Favorite button turns darker and shows ★, and the car appears in My Favorites right away | Works |
| Error prevention | Year box won't take more than 4 digits | Needs improvement: a 3-digit year like 199 still gets through |
| Error prevention | Address lines in cart can be left blank | Needs improvement: prevent submission with blank fields |
| Help users recognize, diagnose, and recover from errors | Cart doesn't save on refresh | Needs improvement: add cache to parts.html |
| User control and freedom | Click Favorite again to remove a car | Works |
| Consistency and standards | Same header, nav, and button colors on each page | Works |
| Recognition rather than recall | Favorites box stays on screen while scrolling, so you don't have to remember your picks | Works |

## Testing

We checked every page at 375px and 1200px. None of them scroll sideways, and the cars page switches to one column on small screens. We pressed Tab through each page, and every link and button could be reached with the purple focus outline showing.

## Outsider testing

Task: "Find a favorite car that's legal to import right now and figure out about how much it would cost. Pick a part to add to cart and complete purchase."

| Tester | What they did | Finished? | What we learned |
|---|---|---|---|
| 1. Aida D. | Checked if the year 2004 could be imported. Added a favorite car (Nissan Skyline GT-R R34). Picked parts and completed purchase. | Yes - Tester found it easy to use and navigate. | Navigation and features made sense without directions. |
| 2. Alaina M. | Checked the years 2004, 2010, 1980, 2001. Added and removed fav cars (Toyota AE86, Toyota Supra). Picked some parts and submited purchase. | Yes - Was able to interact and understand everything without guidance. | 25 year rule was slightly confusing. |

## Each member's work

**Brant**
- `index.html` and `importscript.js`
- `cars.html` and `carscript.js`
- `styles.css`: base styles
- README

**Isaac**
- Set up the GitHub repo
- `parts.html` and `partscript.js`
- `styles.css`: parts page styles
- README

**Both:** planning the site, testing at 375px/1200px/Tab, and outsider testing

## AI use

Brant used Claude (Anthropic AI assistant, claude.ai) for:
- Fixing CSS layout problems (header image)
- Finding free-to-use car photos on Wikimedia Commons and looking up recent sale prices
