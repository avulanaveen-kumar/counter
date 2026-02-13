let count = 0;

const countDisplay = document.getElementById("count");
const increaseBtn = document.getElementById("increase");
const decreaseBtn = document.getElementById("decrease");

function updateUI() {
    countDisplay.textContent = count;

    // Disable buttons at limits
    increaseBtn.disabled = count >= 10;
    decreaseBtn.disabled = count <= 0;
}

increaseBtn.addEventListener("click", () => {
    if (count < 10) {
        count++;
        updateUI();
    }
});

decreaseBtn.addEventListener("click", () => {
    if (count > 0) {
        count--;
        updateUI();
    }
});

// Initialize UI
updateUI();
