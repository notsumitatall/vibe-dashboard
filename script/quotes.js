/* --- The Vibe Coder Premium Quote Engine (Live API Version) --- */

const quotesContainer = document.getElementById("quote-text");
const authorContainer = document.getElementById("quote-author");
const quoteModeToggle = document.getElementById("quote-mode-toggle");

// 1. Swap to a highly reliable public API
const API_URL = "https://dummyjson.com/quotes?limit=100";
const CACHE_EXPIRATION = 7 * 24 * 60 * 60 * 1000; // 7 days
const MAX_QUOTE_LENGTH = 85;
const FALLBACK_QUOTE = {
  quote: "Debug the mind before you debug the code.",
  author: "The Vibe Coder",
};

// 2. Fetch and Cache
async function fetchAndCacheQuotes() {
  try {
    const response = await fetch(API_URL);
    if (!response.ok) throw new Error("API failed to respond");

    // DummyJSON returns an object with a 'quotes' array inside it
    const data = await response.json();
    const quotes = data.quotes;

    // Save to local storage so it loads instantly next time
    localStorage.setItem("vibe_quotes_cache", JSON.stringify(quotes));
    localStorage.setItem("vibe_quotes_timestamp", new Date().toISOString());

    return quotes;
  } catch (error) {
    //console.warn("API Fetch failed, using fallback:", error);
    return null;
  }
}
// 2. Display Logic
function displayQuote(quotesList) {
  if (!quotesContainer || !authorContainer) return;

  if (!quotesList || quotesList.length === 0) {
    quotesContainer.textContent = FALLBACK_QUOTE.quote;
    authorContainer.textContent = `— ${FALLBACK_QUOTE.author}`;
    return;
  }

  const isDailyMode =
    localStorage.getItem("vibe_daily_mode_enabled") !== "false";

  if (isDailyMode) {
    // Math logic to seed a quote based on the current calendar day
    const now = new Date();
    const dayOfYear = Math.floor(
      (now - new Date(now.getFullYear(), 0, 0)) / (1000 * 60 * 60 * 24),
    );
    const quoteIndex = dayOfYear % quotesList.length;

    quotesContainer.textContent = quotesList[quoteIndex].quote;
    authorContainer.textContent = `— ${quotesList[quoteIndex].author}`;
    if (quoteModeToggle) quoteModeToggle.textContent = "DAILY";
  } else {
    // Find a random quote that fits our UI length constraints
    let selectedQuote;
    let attempts = 0;
    while (attempts < 20) {
      selectedQuote = quotesList[Math.floor(Math.random() * quotesList.length)];
      if (
        selectedQuote.quote.length + selectedQuote.author.length <=
        MAX_QUOTE_LENGTH
      )
        break;
      attempts++;
    }

    quotesContainer.textContent = selectedQuote.quote;
    authorContainer.textContent = `— ${selectedQuote.author}`;
    if (quoteModeToggle) quoteModeToggle.textContent = "RANDOM";
  }
}

// 3. Boot Engine
async function initQuoteEngine() {
  let quotesToUse;
  const storedQuotes = localStorage.getItem("vibe_quotes_cache");
  const storedTimestamp = localStorage.getItem("vibe_quotes_timestamp");

  let needsFetch = true;

  // Check if we have a fresh cache
  if (navigator.onLine && storedQuotes && storedTimestamp) {
    const timeDiff = Date.now() - new Date(storedTimestamp).getTime();
    if (timeDiff < CACHE_EXPIRATION) {
      needsFetch = false;
    }
  }

  // Fetch new data if cache is old, otherwise use cache
  if (needsFetch) {
    quotesToUse = await fetchAndCacheQuotes();
  } else {
    quotesToUse = JSON.parse(storedQuotes);
  }

  displayQuote(quotesToUse || [FALLBACK_QUOTE]);
}

// 4. Toggle Button Listener
if (quoteModeToggle) {
  quoteModeToggle.addEventListener("click", () => {
    const currentState =
      localStorage.getItem("vibe_daily_mode_enabled") !== "false";
    localStorage.setItem("vibe_daily_mode_enabled", !currentState);

    // Grab cached quotes and instantly update UI
    const cachedQuotes = JSON.parse(
      localStorage.getItem("vibe_quotes_cache"),
    ) || [FALLBACK_QUOTE];
    displayQuote(cachedQuotes);
  });
}

// Start
initQuoteEngine();
