// --- Live Weather Functionality with Custom Location Override ---
async function initWeather() {
  const weatherElement = document.getElementById("weather-text");

  // 1. INSTANT CACHE LOAD
  const cachedWeather = localStorage.getItem("vibe_weather_cache");
  if (cachedWeather) {
    weatherElement.textContent = cachedWeather;
  } else {
    weatherElement.textContent = "📍 Locating...";
  }

  try {
    // 2. CHECK FOR CUSTOM OVERRIDE
    let lat = localStorage.getItem("vibe_custom_lat");
    let lon = localStorage.getItem("vibe_custom_lon");
    let city = localStorage.getItem("vibe_custom_city");

    // If no custom location is set, fallback to auto-detecting via IP
    if (!lat || !lon || !city) {
      const geoResponse = await fetch("https://get.geojs.io/v1/ip/geo.json");
      if (geoResponse.ok) {
        const geoData = await geoResponse.json();
        lat = geoData.latitude;
        lon = geoData.longitude;
        city = geoData.city || geoData.region || "Local";
      } else {
        // Ultimate fallback
        lat = 22.5958;
        lon = 88.2636;
        city = "Local";
      }
    }

    // 3. FETCH FRESH WEATHER
    const weatherResponse = await fetch(
      `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current_weather=true`,
    );
    if (!weatherResponse.ok) throw new Error("Weather API failed to respond");
    const weatherData = await weatherResponse.json();

    const temp = Math.round(weatherData.current_weather.temperature);
    const code = weatherData.current_weather.weathercode;

    // Map standard WMO weather codes
    let icon = "☁️";
    let desc = "Cloudy";

    if (code === 0) {
      icon = "☀️";
      desc = "Clear sky";
    } else if (code === 1 || code === 2) {
      icon = "🌤️";
      desc = "Partly cloudy";
    } else if (code === 3) {
      icon = "☁️";
      desc = "Overcast";
    } else if (code >= 45 && code <= 48) {
      icon = "🌫️";
      desc = "Fog";
    } else if (code >= 51 && code <= 67) {
      icon = "🌧️";
      desc = "Rain";
    } else if (code >= 71 && code <= 77) {
      icon = "❄️";
      desc = "Snow";
    } else if (code >= 95) {
      icon = "⛈️";
      desc = "Thunderstorm";
    }

    // 4. UPDATE UI AND CACHE
    const finalWeatherString = `${icon} ${temp}°C ${desc}, ${city}`;
    if (weatherElement) weatherElement.textContent = finalWeatherString;
    localStorage.setItem("vibe_weather_cache", finalWeatherString);
  } catch (error) {
    console.error("Failed to fetch weather:", error);
    if (!cachedWeather && weatherElement) {
      const fallbackCity = localStorage.getItem("vibe_custom_city") || "Local";
      weatherElement.textContent = `☁️ Weather unavailable, ${fallbackCity}`;
    }
  }
}

// --- Geocoding & Auto-Complete Dropdown ---
document.addEventListener("DOMContentLoaded", () => {
  const locInput = document.getElementById("inline-location-input");
  const locClearBtn = document.getElementById("inline-location-clear");
  const suggestionsBox = document.getElementById("location-suggestions");
  let debounceTimer;

  // 1. Load saved city on boot
  if (locInput) {
    locInput.value = localStorage.getItem("vibe_custom_city") || "";
  }

  // 2. Clear Button: Erases custom location and reverts to Auto-Detect
  if (locClearBtn) {
    locClearBtn.addEventListener("click", () => {
      localStorage.removeItem("vibe_custom_city");
      localStorage.removeItem("vibe_custom_lat");
      localStorage.removeItem("vibe_custom_lon");
      locInput.value = "";

      locClearBtn.textContent = "Cleared!";
      locClearBtn.style.color = "#34a853";
      setTimeout(() => {
        locClearBtn.textContent = "Clear";
        locClearBtn.style.color = "";
      }, 1500);

      initWeather(); // Instantly fetch the local IP weather
    });
  }

  // 3. Live Auto-Complete as you type
  if (locInput && suggestionsBox) {
    locInput.addEventListener("input", (e) => {
      const query = e.target.value.trim();

      if (query.length < 2) {
        suggestionsBox.style.display = "none";
        return;
      }

      clearTimeout(debounceTimer);
      debounceTimer = setTimeout(async () => {
        try {
          // Fetch up to 5 matching cities from Open-Meteo
          const res = await fetch(
            `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(query)}&count=5`,
          );
          const data = await res.json();

          suggestionsBox.innerHTML = "";

          if (!data.results || data.results.length === 0) {
            suggestionsBox.style.display = "none";
            return;
          }

          // Build the dropdown items
          data.results.forEach((place) => {
            const div = document.createElement("div");
            div.className = "suggestion-item";

            // Format: "City, State, Country" (filters out undefined if a city has no state)
            const fullName = [place.name, place.admin1, place.country]
              .filter(Boolean)
              .join(", ");

            // Reusing your search SVG for the location pin aesthetic
            div.innerHTML = `
              <span style="font-size: 12px; opacity: 0.5;">📍</span>
              <span style="white-space: nowrap; overflow: hidden; text-overflow: ellipsis;">${fullName}</span>
            `;

            // When a city is clicked, save it and update the weather instantly
            div.onclick = () => {
              locInput.value = place.name;
              suggestionsBox.style.display = "none";

              localStorage.setItem("vibe_custom_city", place.name);
              localStorage.setItem("vibe_custom_lat", place.latitude);
              localStorage.setItem("vibe_custom_lon", place.longitude);

              initWeather(); // Trigger the weather update
            };

            suggestionsBox.appendChild(div);
          });

          suggestionsBox.style.display = "block";
        } catch (error) {
          console.error("Location search failed:", error);
        }
      }, 300); // 300ms delay prevents spamming the API while typing fast
    });

    // Hide dropdown if you click outside of it
    document.addEventListener("click", (e) => {
      if (!e.target.closest(".location-edit-section")) {
        suggestionsBox.style.display = "none";
      }
    });
  }
});

// Run on load and every 30 minutes
initWeather();
setInterval(initWeather, 30 * 60 * 1000);
