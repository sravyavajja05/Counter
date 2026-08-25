// --- Counter Logic ---
let count = 0;
const countElement = document.getElementById("count");
const increaseBtn = document.getElementById("increaseBtn");
const decreaseBtn = document.getElementById("decreaseBtn");
const resetBtn = document.getElementById("resetBtn");

increaseBtn.addEventListener("click", () => {
    count++;
    countElement.textContent = count;
});

decreaseBtn.addEventListener("click", () => {
    count--;
    countElement.textContent = count;
});

resetBtn.addEventListener("click", () => {
    count = 0;
    countElement.textContent = count;
});