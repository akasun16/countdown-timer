const timeDisplay = document.getElementById("time");
const minutesInput = document.getElementById("minutes");

let countdown;
let totalSeconds = 0;

// Update display
function updateDisplay() {

  const minutes = Math.floor(totalSeconds / 60);
  const seconds = totalSeconds % 60;

  timeDisplay.textContent =
    `${String(minutes).padStart(2, "0")}:${String(seconds).padStart(2, "0")}`;
}

// Start timer
function startTimer() {

  if (countdown) return;

  if (totalSeconds === 0) {
    totalSeconds = minutesInput.value * 60;
  }

  updateDisplay();

  countdown = setInterval(() => {

    if (totalSeconds <= 0) {

      clearInterval(countdown);

      countdown = null;

      alert("Time's Up ⏰");

      return;
    }

    totalSeconds--;

    updateDisplay();

  }, 1000);
}

// Pause timer
function pauseTimer() {

  clearInterval(countdown);

  countdown = null;
}

// Reset timer
function resetTimer() {

  clearInterval(countdown);

  countdown = null;

  totalSeconds = 0;

  timeDisplay.textContent = "00:00";

  minutesInput.value = "";
}