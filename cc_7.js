// Coding Challenge 07: Small Business Website: Creating a Dynamic and Styled Landing Page

// Select the input, button, and CTA headline
const headlineInput = document.getElementById("headlineInput");
const updateButton = document.getElementById("updateButton");
const ctaHeadline = document.getElementById("ctaHeadline");

// Add an event listener to update the CTA text
updateButton.addEventListener("click", function () {
  const newHeadline = headlineInput.value;

  if (newHeadline.trim() !== "") {
    ctaHeadline.textContent = newHeadline;
    headlineInput.value = "";
  } else {
    alert("Please enter a new headline.");
  }
});