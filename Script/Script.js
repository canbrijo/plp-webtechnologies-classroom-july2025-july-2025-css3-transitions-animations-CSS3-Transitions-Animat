let globalCounter = 0;

// Function with parameters + return value
function addNumbers(a, b) {
  return a + b;
}

// Demonstrating scope
function incrementGlobalCounter() {
  let localIncrement = 1; // local scope
  globalCounter += localIncrement;
  return globalCounter; // returns updated counter
}

// Reusable function to toggle class
function toggleClass(element, className) {
  element.classList.toggle(className);
}

/*
 Combining CSS & JS
*/

const box = document.querySelector(".box");
const animateBtn = document.getElementById("animateBtn");
const popupBtn = document.getElementById("popupBtn");
const popup = document.getElementById("popup");
const closePopup = document.getElementById("closePopup");

// Animate box when button clicked
animateBtn.addEventListener("click", () => {
  toggleClass(box, "animate");
  console.log("Box animation triggered! Counter:", incrementGlobalCounter());
});

// Show popup
popupBtn.addEventListener("click", () => {
  popup.classList.add("show");
  console.log("Sum test:", addNumbers(5, 10));
});

// Close popup
closePopup.addEventListener("click", () => {
  popup.classList.remove("show");
});
