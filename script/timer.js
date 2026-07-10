// --- Focus Timer Functionality ---
const timerDisplay = document.getElementById("timer-display");
const startBtn = document.getElementById("start-btn");
const resetBtn = document.getElementById("reset-btn");
const settingsIcon = document.getElementById("timer-settings");

// Save the custom time in local storage so it remembers your preference!
let defaultTime =
  parseInt(localStorage.getItem("vibe_timer_default")) || 25 * 60;
let timeLeft = defaultTime;
let timerInterval = null;
let isTimerRunning = false;

// Format and update display
function updateTimerDisplay() {
  // 1. Update text
  const minutes = Math.floor(timeLeft / 60);
  const seconds = timeLeft % 60;
  timerDisplay.textContent = `${String(minutes).padStart(2, "0")}:${String(seconds).padStart(2, "0")}`;
}

// Play a gentle sound when done (Optional, uses a standard browser beep)
// --- Premium Synthesized Zen Chime ---
function playAlarm() {
  const context = new (window.AudioContext || window.webkitAudioContext)();

  // Create a master volume control (GainNode)
  const masterGain = context.createGain();
  masterGain.connect(context.destination);

  // Create an envelope (Fade in quickly, fade out slowly over 3 seconds)
  masterGain.gain.setValueAtTime(0, context.currentTime);
  masterGain.gain.linearRampToValueAtTime(0.3, context.currentTime + 0.05); // Soft attack
  masterGain.gain.exponentialRampToValueAtTime(0.001, context.currentTime + 3); // Long, echoing decay

  // Oscillator 1: The base tone (C5)
  const osc1 = context.createOscillator();
  osc1.type = "sine";
  osc1.frequency.setValueAtTime(523.25, context.currentTime);
  osc1.connect(masterGain);

  // Oscillator 2: The harmony (E5) to make it sound rich and warm
  const osc2 = context.createOscillator();
  osc2.type = "triangle";
  osc2.frequency.setValueAtTime(659.25, context.currentTime);
  osc2.connect(masterGain);

  // Play the sound
  osc1.start(context.currentTime);
  osc2.start(context.currentTime);

  // Stop the oscillators after the echo fades out
  osc1.stop(context.currentTime + 3);
  osc2.stop(context.currentTime + 3);
}

// Handle Start/Pause
startBtn.addEventListener("click", () => {
  if (isTimerRunning) {
    // Pause
    clearInterval(timerInterval);
    isTimerRunning = false;
    startBtn.innerHTML = "▶ Start";
    startBtn.style.backgroundColor = "var(--accent-green)";
  } else {
    // BUG FIX: If they hit start while at 00:00, automatically reset the time first
    if (timeLeft <= 0) {
      timeLeft = defaultTime;
    }

    // Start
    isTimerRunning = true;
    startBtn.innerHTML = "⏸ Pause";
    startBtn.style.backgroundColor = "#e0a96d"; // Warm pause color

    timerInterval = setInterval(() => {
      // BUG FIX: Only subtract if we are above zero
      if (timeLeft > 0) {
        timeLeft--;
      }
      updateTimerDisplay();

      // Trigger the alarm and stop exactly at 0
      // Trigger the alarm and stop exactly at 0
      if (timeLeft <= 0) {
        clearInterval(timerInterval);
        isTimerRunning = false;
        startBtn.innerHTML = "▶ Start";
        startBtn.style.backgroundColor = "var(--accent-green)";

        playAlarm();
        setTimeout(
          () =>
            showVibeNotification(
              "🌿 Focus session complete! Time for a break.",
            ),
          100,
        );

        // AUTO-RESET: Wait 2.5 seconds to enjoy the chime, then reset for the next session
        setTimeout(() => {
          timeLeft = defaultTime;
          updateTimerDisplay();
        }, 2500);
      }
    }, 1000);
  }
});

// Handle Reset
resetBtn.addEventListener("click", () => {
  clearInterval(timerInterval);
  isTimerRunning = false;
  timeLeft = defaultTime; // Reset to your custom default
  startBtn.innerHTML = "▶ Start";
  startBtn.style.backgroundColor = "var(--accent-green)";
  updateTimerDisplay();
});

// Handle Custom Time (Clicking the Gear Icon)
// Grab the new input element we added to the HTML
// --- Custom Time Edit Logic ---
const timerEditContainer = document.getElementById("timer-edit-container");
const timerMinInput = document.getElementById("timer-min-input");
const timerSecInput = document.getElementById("timer-sec-input");

settingsIcon.addEventListener("click", () => {
  if (isTimerRunning) {
    // BUG FIX: Strip the inline color completely instead of trying to remember it
    timerDisplay.style.color = "#f53528";
    setTimeout(() => {
      timerDisplay.style.color = ""; // This forces it to instantly fall back to your CSS theme color
    }, 400);
    return;
  }

  // Hide the text, show the dual inputs
  timerDisplay.style.display = "none";
  timerEditContainer.style.display = "flex";

  // Calculate current minutes and seconds and pre-fill the boxes
  const currentMins = Math.floor(defaultTime / 60);
  const currentSecs = defaultTime % 60;

  timerMinInput.value = String(currentMins).padStart(2, "0");
  timerSecInput.value = String(currentSecs).padStart(2, "0");

  // Highlight the minutes box first
  timerMinInput.focus();
  timerMinInput.select();
});

// Function to calculate, save, and swap back
function saveCustomTime() {
  let inputMins = parseInt(timerMinInput.value) || 0;
  let inputSecs = parseInt(timerSecInput.value) || 0;

  // THE FIX: Hard cap the minutes at 60 for strict focus sessions
  inputMins = Math.min(inputMins, 60);
  inputSecs = Math.min(inputSecs, 59);

  // If they enter exactly 60 minutes, force the seconds to 0
  if (inputMins === 60) {
    inputSecs = 0;
  }

  const totalSeconds = inputMins * 60 + inputSecs;

  // Validate it's greater than 0
  if (totalSeconds > 0) {
    defaultTime = totalSeconds;
    timeLeft = defaultTime;
    localStorage.setItem("vibe_timer_default", defaultTime.toString());
  }

  // Swap the UI back
  timerEditContainer.style.display = "none";
  timerDisplay.style.display = "block";
  updateTimerDisplay();
}

// Save when hitting Enter on either input box
[timerMinInput, timerSecInput].forEach((input) => {
  input.addEventListener("keypress", (e) => {
    if (e.key === "Enter") saveCustomTime();
  });
});

// A safety net to save if they click outside the widget area
document.addEventListener("click", (event) => {
  // If the edit container is visible, and the click was outside the widget header (gear icon)
  // and outside the edit container itself, save the time.
  if (timerEditContainer.style.display === "flex") {
    if (
      !event.target.closest("#timer-edit-container") &&
      !event.target.closest("#timer-settings")
    ) {
      saveCustomTime();
    }
  }
});

// Initialize on load
updateTimerDisplay();

// --- Premium Toast Notification ---
function showVibeNotification(message) {
  const existing = document.getElementById("vibe-toast");
  if (existing) existing.remove();

  const toast = document.createElement("div");
  toast.id = "vibe-toast";
  toast.innerHTML = message;

  Object.assign(toast.style, {
    position: "fixed",
    top: "20px",
    left: "50%",
    transform: "translate(-50%, -20px)",
    background: "rgba(22, 23, 26, 0.75)",
    backdropFilter: "blur(16px)",
    WebkitBackdropFilter: "blur(16px)",
    color: "#e8e8e8",
    padding: "12px 24px",
    borderRadius: "50px",
    border: "1px solid rgba(255, 255, 255, 0.1)",
    boxShadow: "0 10px 30px rgba(0, 0, 0, 0.3)",
    fontSize: "0.95rem",
    fontWeight: "500",
    zIndex: "9999",
    opacity: "0",
    transition: "all 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275)",
  });

  document.body.appendChild(toast);

  setTimeout(() => {
    toast.style.transform = "translate(-50%, 0)";
    toast.style.opacity = "1";
  }, 10);

  setTimeout(() => {
    toast.style.transform = "translate(-50%, -20px)";
    toast.style.opacity = "0";
    setTimeout(() => toast.remove(), 400);
  }, 4000);
}
