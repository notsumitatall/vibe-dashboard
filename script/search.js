document.addEventListener("DOMContentLoaded", () => {
  // Grab all our elements
  const searchInput = document.getElementById("search-input");
  const suggestionsBox = document.getElementById("search-suggestions");
  const engineToggleBtn = document.getElementById("engine-toggle-btn");
  const engineDropdown = document.getElementById("engine-dropdown");
  const engineOptions = document.querySelectorAll(".engine-option");
  let debounceTimer;

  // 1. Core Search Function (Takes the query and routes it to the active engine)
  function executeSearch(query) {
    if (!query) return;
    const activeEngine = document.querySelector(".engine-option.active");
    const engineUrl = activeEngine
      ? activeEngine.dataset.url
      : "https://www.google.com/search?q=";
    window.location.href = engineUrl + encodeURIComponent(query);
  }

  // 2. Handle hitting "Enter" in the input field
  if (searchInput) {
    searchInput.addEventListener("keypress", (e) => {
      if (e.key === "Enter") {
        e.preventDefault();
        executeSearch(searchInput.value.trim());
      }
    });

    // 3. Live Auto-Suggestions Logic
    searchInput.addEventListener("input", (e) => {
      const query = e.target.value.trim();

      if (!query) {
        if (suggestionsBox) suggestionsBox.style.display = "none";
        return;
      }

      clearTimeout(debounceTimer);
      debounceTimer = setTimeout(async () => {
        try {
          const response = await fetch(
            `https://suggestqueries.google.com/complete/search?client=firefox&q=${encodeURIComponent(query)}`,
          );
          const data = await response.json();
          const suggestions = data[1];

          if (!suggestionsBox) return;
          suggestionsBox.innerHTML = "";

          if (suggestions.length === 0) {
            suggestionsBox.style.display = "none";
            return;
          }

          suggestions.slice(0, 5).forEach((sug) => {
            const div = document.createElement("div");
            div.className = "suggestion-item";
            div.textContent = sug;

            div.onclick = () => {
              searchInput.value = sug;
              suggestionsBox.style.display = "none";
              executeSearch(sug);
            };

            suggestionsBox.appendChild(div);
          });

          suggestionsBox.style.display = "block";
        } catch (error) {
          console.error("Failed to fetch suggestions:", error);
        }
      }, 250);
    });
  }

  // 4. Engine Dropdown Logic
  if (engineToggleBtn && engineDropdown) {
    // Toggle Menu Open/Closed using the CSS class
    engineToggleBtn.addEventListener("click", (e) => {
      e.preventDefault();
      e.stopPropagation();

      engineDropdown.classList.toggle("show");

      if (suggestionsBox) suggestionsBox.style.display = "none";
    });

    // Handle clicking a specific search engine option
    engineOptions.forEach((option) => {
      option.addEventListener("click", (e) => {
        e.stopPropagation();

        // Remove active class from all, add to clicked
        engineOptions.forEach((opt) => opt.classList.remove("active"));
        const selectedOption = e.currentTarget;
        selectedOption.classList.add("active");

        // Update placeholder and refocus
        if (searchInput) {
          searchInput.placeholder = `Search ${selectedOption.dataset.name}...`;
          searchInput.focus();
        }

        // Hide the dropdown by removing the class
        engineDropdown.classList.remove("show");
      });
    });
  }

  // 5. Global "Click Outside" handler to hide floating menus
  document.addEventListener("click", (e) => {
    if (suggestionsBox && !e.target.closest(".search-wrapper")) {
      suggestionsBox.style.display = "none";
    }

    if (
      engineDropdown &&
      !e.target.closest("#engine-toggle-btn") &&
      !e.target.closest("#engine-dropdown")
    ) {
      engineDropdown.classList.remove("show");
    }
  });
});
