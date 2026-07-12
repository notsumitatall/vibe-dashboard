// --- 1. Settings Panel Toggle ---
const settingsPanel = document.getElementById("settings-panel");
const settingsBtn = document.getElementById("settings-btn");

// Open/Close on Icon Click
settingsBtn.addEventListener("click", (e) => {
  e.stopPropagation(); // Prevents instant closing
  if (settingsPanel.style.display === "none") {
    settingsPanel.style.display = "flex";
  } else {
    settingsPanel.style.display = "none";
  }
});

// Close when clicking anywhere outside the panel
document.addEventListener("DOMContentLoaded", () => {
  const nameInput = document.getElementById("inline-name-input");
  const saveBtn = document.getElementById("inline-name-save");
  const panelNameDisplay = document.getElementById("panel-name-display");
  // Grabbing the main greeting on the desktop (the span inside the h1)
  const mainGreetingDisplay = document.querySelector(
    ".greeting-section .highlight",
  );

  // 1. Load the existing name on startup
  const savedName = localStorage.getItem("vibe_username") || "User";
  if (nameInput) nameInput.value = savedName;
  if (panelNameDisplay) panelNameDisplay.textContent = savedName;
  if (mainGreetingDisplay) mainGreetingDisplay.textContent = savedName;

  // 2. The Save Function
  function updateName() {
    if (!nameInput || !saveBtn) return;

    const newName = nameInput.value.trim();
    if (newName) {
      // Save to local storage
      localStorage.setItem("vibe_username", newName);

      // Instantly update both the panel and the main screen
      if (panelNameDisplay) panelNameDisplay.textContent = newName;
      if (mainGreetingDisplay) mainGreetingDisplay.textContent = newName;

      // Visual feedback: briefly turn the button into a green checkmark
      const originalText = saveBtn.textContent;
      saveBtn.textContent = "✓";
      saveBtn.style.color = "#34a853"; // Google Green

      setTimeout(() => {
        saveBtn.textContent = originalText;
        saveBtn.style.color = "";
      }, 1000);
    }
  }

  // 3. Attach Listeners
  if (saveBtn) {
    saveBtn.addEventListener("click", updateName);
  }

  if (nameInput) {
    nameInput.addEventListener("keypress", (e) => {
      if (e.key === "Enter") {
        e.preventDefault();
        updateName();
      }
    });

    // Optional: Add a slight focus glow matching the dark aesthetic
    nameInput.addEventListener("focus", () => {
      nameInput.style.borderColor = "rgba(255,255,255,0.3)";
    });
    nameInput.addEventListener("blur", () => {
      nameInput.style.borderColor = "rgba(255,255,255,0.1)";
    });
  }

  const settingsPanel = document.getElementById("settings-panel");
  const closeSettingsBtn = document.getElementById("close-settings-btn");

  // Listen for the click on the new cross SVG
  if (closeSettingsBtn && settingsPanel) {
    closeSettingsBtn.addEventListener("click", () => {
      settingsPanel.style.display = "none";
    });
  }

  // Optional UI Polish: Make the cross turn white on hover
  if (closeSettingsBtn) {
    closeSettingsBtn.addEventListener("mouseenter", () => {
      closeSettingsBtn.style.color = "#f33636";
    });
    closeSettingsBtn.addEventListener("mouseleave", () => {
      closeSettingsBtn.style.color = "#8a959e";
    });
  }
});
// --- 2. Widget Toggle Switches ---
const toggleRows = document.querySelectorAll(".toggle-row");

toggleRows.forEach((row) => {
  row.addEventListener("click", () => {
    const switchEl = row.querySelector(".toggle-switch");
    const label = row.querySelector("span").innerText;

    // Toggle the visual switch state
    switchEl.classList.toggle("active");
    const isActive = switchEl.classList.contains("active");

    // Map the text label to the actual HTML element
    let targetEl = null;
    if (label === "Show Search Bar")
      targetEl = document.querySelector(".search-wrapper");
    if (label === "Show Shortcuts")
      targetEl = document.querySelector(".quick-links");
    if (label === "Show Quotes")
      targetEl = document.querySelector(".quote-widget");
    if (label === "Show Focus")
      targetEl = document.querySelector(".focus-widget");
    if (label === "Show Tasks")
      targetEl = document.querySelector(".todo-widget");
    if (label === "Show Weather")
      targetEl = document.getElementById("weather-text");

    // Hide or Show the target element instantly
    if (targetEl) {
      targetEl.style.display = isActive ? "" : "none";
    }
  });
});

// --- 3. Footer Icon Interactions ---
const zenBtn = document.getElementById("zen-mode-btn");
const appsBtn = document.getElementById("apps-toggle-btn");
const quickLinks = document.querySelector(".quick-links");
const greetingSection = document.querySelector(".greeting-section");

// The Triangle Button: Toggles "Zen Mode" (Hides the giant greeting text)
if (zenBtn) {
  zenBtn.addEventListener("click", () => {
    greetingSection.style.opacity =
      greetingSection.style.opacity === "0" ? "1" : "0";
  });
}

// The Squares Button: Toggles the shortcut grid on and off
if (appsBtn) {
  appsBtn.addEventListener("click", () => {
    quickLinks.style.opacity = quickLinks.style.opacity === "0" ? "1" : "0";
    // Need to add pointer-events toggle so you don't accidentally click invisible icons
    quickLinks.style.pointerEvents =
      quickLinks.style.opacity === "0" ? "none" : "auto";
  });
}

// --- Master Reset Functionality (Inline Confirmation) ---
document.addEventListener("DOMContentLoaded", () => {
  const resetBtn = document.getElementById("master-reset-btn");
  let resetTimeout;
  let isConfirming = false;

  if (resetBtn) {
    // Optional: Hover effect
    resetBtn.addEventListener("mouseenter", () => {
      resetBtn.style.background = "rgba(255, 107, 107, 0.1)";
    });
    resetBtn.addEventListener("mouseleave", () => {
      resetBtn.style.background = "transparent";
    });

    resetBtn.addEventListener("click", () => {
      if (!isConfirming) {
        // FIRST CLICK: Trigger the warning state
        isConfirming = true;

        // Update button appearance
        resetBtn.innerHTML = `
          <span style="line-height: 1;">Click again to confirm</span>
        `;
        resetBtn.style.color = "#ff4757"; // Brighter danger red
        resetBtn.style.borderColor = "rgba(255, 71, 87, 0.6)";

        // Set a timer to revert back to normal after 3 seconds
        resetTimeout = setTimeout(() => {
          isConfirming = false;
          resetBtn.innerHTML = `
            <span style="line-height: 1;">Reset All Settings</span>
          `;
          resetBtn.style.color = "#ff6b6b";
          resetBtn.style.borderColor = "rgba(255, 107, 107, 0.2)";
        }, 3000);
      } else {
        // SECOND CLICK: Execute the reset
        clearTimeout(resetTimeout); // Stop the revert timer
        localStorage.clear(); // Wipe the data
        window.location.reload(); // Refresh the dashboard
      }
    });
  }
});

/* --- Google Apps Launcher Logic --- */
const waffleBtn = document.getElementById("waffle-btn");
const appsDropdown = document.getElementById("apps-grid-dropdown");

// Toggle the menu on click
waffleBtn.addEventListener("click", (e) => {
  e.stopPropagation(); // Prevents the click from instantly closing the menu
  appsDropdown.classList.toggle("show");
});

// Close the menu if the user clicks anywhere outside of it
document.addEventListener("click", (e) => {
  if (!appsDropdown.contains(e.target) && e.target !== waffleBtn) {
    appsDropdown.classList.remove("show");
  }
});
