// --- Greeting, Date, and Live Clock Functionality ---

// 1. Updates the main greeting (Runs once on load)
function updateGreeting() {
  const greetingElement = document.getElementById("greeting-text");
  const now = new Date();
  const hour = now.getHours();

  let greeting = "Good evening";
  if (hour >= 5 && hour < 12) {
    greeting = "Good morning";
  } else if (hour >= 12 && hour < 17) {
    greeting = "Good afternoon";
  } else if (hour >= 17 && hour < 22) {
    greeting = "Good evening";
  } else {
    greeting = "Up late";
  }

  const savedName = localStorage.getItem("vibe_username") || "Sumit";

  if (greetingElement) {
    greetingElement.innerHTML = `${greeting}, <br>
      <span class="highlight" id="user-name-display">${savedName}</span> 
      <span class="wave">👋</span>`;
  }
}

// 2. Updates the live clock and dates (Runs every second)
function updateLiveClock() {
  const dateElement = document.getElementById("date-text");
  const dateElementPanel = document.getElementById("date-text-panel");

  const now = new Date();

  // Format Date: "Thursday, 12 June"
  const dateOptions = { weekday: "long", day: "numeric", month: "long" };
  const formattedDate = now.toLocaleDateString("en-US", dateOptions);

  // Format Time: "10:24 AM"
  const timeOptions = { hour: "numeric", minute: "2-digit", hour12: true };
  const formattedTime = now.toLocaleTimeString("en-US", timeOptions);

  // Main Dashboard Date stays static
  if (dateElement) {
    dateElement.textContent = formattedDate;
  }

  // Settings Panel: Force flexbox to push time to the far right
  if (dateElementPanel) {
    dateElementPanel.style.display = "flex";
    dateElementPanel.style.justifyContent = "space-between";
    dateElementPanel.style.alignItems = "center";

    // Inject Date on the left, Time on the right
    dateElementPanel.innerHTML = `
      <span>${formattedDate}</span> 
      <span style="font-size: 0.9em; opacity: 0.7;">${formattedTime}</span>
    `;
  }
}

// 3. Boot it all up
document.addEventListener("DOMContentLoaded", () => {
  updateGreeting(); // Set the "Good morning, Sumit" text
  updateLiveClock(); // Set the initial time immediately
  setInterval(updateLiveClock, 1000); // Keep the clock ticking every 1 second
});
