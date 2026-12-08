
//JS FILE FOR INTERACTIVITY
let count = 0;

const countOutput = document.getElementById("count");
const countButton = document.getElementById("countButton");
const resetButton = document.getElementById("resetButton");

//Count btn function
countButton.addEventListener("click", function () {
  count += 1;
  countOutput.textContent = count;
});

//reset btn function
resetButton.addEventListener("click", function () {
  count = 0;
  countOutput.textContent = count;
});
