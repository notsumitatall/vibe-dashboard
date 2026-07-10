/* --- The Vibe Coder 2D Theme & Mode Engine --- */

const themes = {
  green: {
    light: {
      primary: "#678c66",
      secondary: "#5a7d59",
      bg: "#f3f5ed",
      c: "%23f9eed9",
      w1: "%23d8dfce",
      w2: "%23b7c7ae",
      w3: "%2396ab8e",
    },
    dark: {
      primary: "#8aab89",
      secondary: "#7a9e79",
      bg: "#121412",
      c: "%231d211d",
      w1: "%23181c18",
      w2: "%23222922",
      w3: "%232b332b",
    },
  },
  cyan: {
    light: {
      primary: "#5b9ea6",
      secondary: "#4a828a",
      bg: "#edf4f5",
      c: "%23eaf5f5",
      w1: "%23d9ecee",
      w2: "%23b8dce0",
      w3: "%238bc3c9",
    },
    dark: {
      primary: "#7bbec7",
      secondary: "#6ab5be",
      bg: "#0d1214",
      c: "%23141a1c",
      w1: "%2311171a",
      w2: "%23172124",
      w3: "%231e2b2e",
    },
  },
  purple: {
    light: {
      primary: "#8b7db5",
      secondary: "#75689c",
      bg: "#f3f2f7",
      c: "%23f4f1f9",
      w1: "%23e7e2ef",
      w2: "%23cec4e0",
      w3: "%23aea1cc",
    },
    dark: {
      primary: "#ab9ecc",
      secondary: "#9b8ec4",
      bg: "#100f14",
      c: "%2317151c",
      w1: "%2315131a",
      w2: "%231d1a24",
      w3: "%23262230",
    },
  },
  pink: {
    light: {
      primary: "#b87c88",
      secondary: "#9c6671",
      bg: "#f7f2f3",
      c: "%23fcf2f4",
      w1: "%23f5e1e4",
      w2: "%23e8c3c9",
      w3: "%23d69fa8",
    },
    dark: {
      primary: "#d498a5",
      secondary: "#c98997",
      bg: "#171214",
      c: "%2321191c",
      w1: "%231c1518",
      w2: "%23261c20",
      w3: "%23302328",
    },
  },
  sand: {
    light: {
      primary: "#c2a578",
      secondary: "#a68c63",
      bg: "#f7f6f2",
      c: "%23fcfaf5",
      w1: "%23f0eadb",
      w2: "%23ded3b8",
      w3: "%23c7b38d",
    },
    dark: {
      primary: "#dbbf95",
      secondary: "#d1b58a",
      bg: "#171512",
      c: "%23211f19",
      w1: "%231c1a15",
      w2: "%2326231c",
      w3: "%23302c23",
    },
  },
  gray: {
    light: {
      primary: "#8c8c8c",
      secondary: "#737373",
      bg: "#f5f5f5",
      c: "%23e0e0e0",
      w1: "%23ebebeb",
      w2: "%23e6e6e6",
      w3: "%23d1d1d1",
    },
    dark: {
      primary: "#a0aab2",
      secondary: "#8a959e",
      bg: "#121212",
      c: "%23242424",
      w1: "%231a1a1a",
      w2: "%23262626",
      w3: "%23333333",
    },
  },
};

function generateSVG(themeName, data) {
  const { c, w1, w2, w3 } = data;
  switch (themeName) {
    case "green":
      return `data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 1440 800'%3E%3Ccircle cx='650' cy='350' r='100' fill='${c}'/%3E%3Cpath fill='${w1}' opacity='0.8' d='M0,450 Q360,350 720,450 T1440,400 L1440,800 L0,800 Z'/%3E%3Cpath fill='${w2}' opacity='0.7' d='M0,550 Q360,650 720,500 T1440,600 L1440,800 L0,800 Z'/%3E%3Cpath fill='${w3}' opacity='0.6' d='M0,700 Q360,600 720,650 T1440,550 L1440,800 L0,800 Z'/%3E%3C/svg%3E`;
    case "cyan":
      return `data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 1440 800'%3E%3Cpath fill='${w1}' opacity='0.7' d='M0,550 C400,350 800,750 1440,550 L1440,800 L0,800 Z'/%3E%3Cpath fill='${w2}' opacity='0.7' d='M0,650 C500,450 900,850 1440,650 L1440,800 L0,800 Z'/%3E%3Cpath fill='${w3}' opacity='0.7' d='M0,750 C600,550 1000,950 1440,750 L1440,800 L0,800 Z'/%3E%3C/svg%3E`;
    case "purple":
      return `data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 1440 800'%3E%3Ccircle cx='1200' cy='150' r='180' fill='none' stroke='${c}' stroke-width='2' opacity='0.6'/%3E%3Ccircle cx='1200' cy='150' r='280' fill='none' stroke='${w2}' stroke-width='1' stroke-dasharray='4 12' opacity='0.4'/%3E%3Cpath fill='${w3}' opacity='0.15' d='M0,800 Q720,200 1440,800 Z'/%3E%3Ccircle cx='200' cy='300' r='2' fill='${w1}'/%3E%3Ccircle cx='500' cy='150' r='3' fill='${w2}'/%3E%3Ccircle cx='900' cy='500' r='1.5' fill='${c}'/%3E%3Ccircle cx='1300' cy='600' r='2.5' fill='${w1}'/%3E%3C/svg%3E`;
    case "pink":
      return `data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 1440 800'%3E%3Cpath fill='${w1}' opacity='0.6' d='M720,800 C400,500 600,300 720,200 C840,300 1040,500 720,800 Z'/%3E%3Cpath fill='${w2}' opacity='0.6' d='M720,800 C300,650 400,450 720,400 C1040,450 1140,650 720,800 Z'/%3E%3Cpath fill='${w3}' opacity='0.7' d='M720,800 C200,750 200,550 720,550 C1240,550 1240,750 720,800 Z'/%3E%3C/svg%3E`;
    case "sand":
      return `data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 1440 800'%3E%3Ccircle cx='1000' cy='350' r='90' fill='${c}' opacity='0.8'/%3E%3Cpath fill='${w1}' opacity='0.9' d='M0,600 Q350,500 720,650 T1440,550 L1440,800 L0,800 Z'/%3E%3Cpath fill='${w2}' opacity='0.8' d='M0,700 Q400,550 800,700 T1440,650 L1440,800 L0,800 Z'/%3E%3Cpath fill='${w3}' opacity='0.7' d='M0,800 Q500,600 1000,750 T1440,800 Z'/%3E%3C/svg%3E`;
    case "gray":
      return `data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 1440 800'%3E%3Cdefs%3E%3Cpattern id='grid' width='60' height='60' patternUnits='userSpaceOnUse'%3E%3Cpath d='M 60 0 L 0 0 0 60' fill='none' stroke='${w1}' stroke-width='1' opacity='0.25'/%3E%3C/pattern%3E%3C/defs%3E%3Crect width='100%25' height='100%25' fill='url(%23grid)'/%3E%3Cpath fill='none' stroke='${w2}' stroke-width='2' opacity='0.6' d='M0,500 C300,400 500,600 720,500 C940,400 1140,600 1440,500'/%3E%3Cpath fill='none' stroke='${w3}' stroke-width='2' opacity='0.4' d='M0,530 C350,450 450,550 720,530 C990,510 1090,610 1440,530'/%3E%3C/svg%3E`;
  }
}

function generateWidgetSVG(themeName, data) {
  const { c, w1, w2, w3 } = data;
  switch (themeName) {
    case "green":
      return `data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 200 150'%3E%3Cpath fill='${w2}' d='M150,150 Q120,50 180,20 Q160,80 150,150 Z'/%3E%3Cpath fill='${w3}' d='M130,150 Q90,30 50,10 Q100,70 130,150 Z'/%3E%3Cpath fill='${w1}' d='M140,150 Q130,10 100,0 Q120,60 140,150 Z'/%3E%3Ccircle cx='100' cy='150' r='50' fill='${c}' opacity='0.5'/%3E%3C/svg%3E`;
    case "cyan":
      return `data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 200 150'%3E%3Ccircle cx='160' cy='100' r='30' fill='${w2}' opacity='0.6'/%3E%3Ccircle cx='100' cy='130' r='40' fill='${w1}' opacity='0.7'/%3E%3Ccircle cx='140' cy='160' r='60' fill='${w3}' opacity='0.8'/%3E%3Ccircle cx='50' cy='110' r='15' fill='${c}' opacity='0.5'/%3E%3C/svg%3E`;
    case "purple":
      return `data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 200 150'%3E%3Ccircle cx='150' cy='120' r='50' fill='${c}' opacity='0.8'/%3E%3Cellipse cx='150' cy='120' rx='80' ry='15' fill='none' stroke='${w2}' stroke-width='4' transform='rotate(-20 150 120)'/%3E%3Ccircle cx='60' cy='60' r='4' fill='${w3}'/%3E%3Ccircle cx='100' cy='30' r='2' fill='${w1}'/%3E%3C/svg%3E`;
    case "pink":
      return `data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 200 150'%3E%3Cpath fill='${w1}' opacity='0.7' d='M150,150 C100,80 120,30 150,20 C180,30 200,80 150,150 Z'/%3E%3Cpath fill='${w2}' opacity='0.6' d='M150,150 C80,110 70,60 100,50 C140,60 140,110 150,150 Z'/%3E%3Cpath fill='${w3}' opacity='0.8' d='M150,150 C220,110 230,60 200,50 C160,60 160,110 150,150 Z'/%3E%3Ccircle cx='150' cy='150' r='40' fill='${c}' opacity='0.4'/%3E%3C/svg%3E`;
    case "sand":
      return `data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 200 150'%3E%3Ccircle cx='130' cy='70' r='30' fill='${c}' opacity='0.9'/%3E%3Cpath fill='${w1}' opacity='0.9' d='M50,150 Q100,100 150,120 T220,150 Z'/%3E%3Cpath fill='${w2}' opacity='0.8' d='M0,150 Q80,120 150,150 Z'/%3E%3Cpath fill='${w3}' opacity='0.7' d='M100,150 Q150,130 200,150 Z'/%3E%3C/svg%3E`;
    case "gray":
      return `data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 200 150'%3E%3Cpolyline fill='none' stroke='${w2}' stroke-width='4' points='50,150 100,100 150,100 180,70'/%3E%3Ccircle cx='180' cy='70' r='6' fill='${c}'/%3E%3Cpolyline fill='none' stroke='${w3}' stroke-width='6' points='80,150 130,120 200,120'/%3E%3Ccircle cx='130' cy='120' r='8' fill='${w1}'/%3E%3Crect x='130' y='40' width='40' height='40' fill='none' stroke='${w1}' stroke-width='2' opacity='0.5'/%3E%3C/svg%3E`;
  }
}

let currentTheme = localStorage.getItem("vibe_theme") || "green";
let currentMode = localStorage.getItem("vibe_mode") || "light";

function renderUI() {
  const themeData = themes[currentTheme][currentMode];
  if (!themeData) return;

  let styleEl = document.getElementById("dynamic-theme");
  if (!styleEl) {
    styleEl = document.createElement("style");
    styleEl.id = "dynamic-theme";
    document.head.appendChild(styleEl);
  }

  const bgImage = generateSVG(currentTheme, themeData);
  const widgetImage = generateWidgetSVG(currentTheme, themeData);

  let finalBgImage = `url("${bgImage}")`;
  let modeCSS = "";

  if (currentMode === "dark") {
    finalBgImage = `url("${bgImage}"), radial-gradient(circle at 50% 110%, ${themeData.primary}CC 0%, ${themeData.primary}55 40%, transparent 80%)`;

    modeCSS = `
      .widget, .settings-panel, .engine-dropdown, .search-bar, .icon-box { 
        background-color: rgba(18, 20, 18, 0.75) !important; 
        color: #e0e6e0 !important; 
        border: 1px solid rgba(255,255,255,0.06) !important;
        box-shadow: 0 15px 35px rgba(0, 0, 0, 0.5), 0 0 20px ${themeData.primary}33, inset 0 0 10px ${themeData.primary}1A !important; 
      }
      .greeting-section h1, .quote-text, .task-item, .toggle-row, .sp-user h3, #search-input, .engine-option { 
        color: #e0e6e0 !important; text-shadow: none !important; 
      }
      body .timer-display, body .timer-inline-input { color: #e0e6e0; text-shadow: none; }
      #date-text, #weather-text, .widget-sub, .quote-author, .add-task-btn, .footer-text { color: #8a959e !important; }
      .minimal-toggle, .sp-new-tab-btn { background: rgba(255,255,255,0.1) !important; color: #e0e6e0 !important; }
      .circle { border-color: #555 !important; }
      .link-item { color: #a0aab2 !important; }
      .search-icon, .settings-icon, #mode-toggle-btn { color: #8a959e !important; }
      .focus-graphic { filter: drop-shadow(0 15px 45px ${themeData.primary}B3) drop-shadow(0 0 80px ${themeData.primary}66) !important; }
      .branding { position: relative; text-shadow: 0 0 15px ${themeData.secondary}80 !important; }
      .branding::before {
        content: ""; position: absolute; top: 50%; left: 50%; transform: translate(-50%, -50%);
        width: 140px; height: 70px; background: radial-gradient(ellipse at center, ${themeData.primary}4D 0%, transparent 70%);
        z-index: -1; pointer-events: none;
      }
      img.invert-on-dark, .suggestion-item::before { filter: invert(1) brightness(2) !important; }
    `;
  }

  styleEl.innerHTML = `
    body { background-color: ${themeData.bg} !important; background-image: ${finalBgImage} !important; }
    .highlight, .widget-header, .footer-logo, .sp-logo, .branding-text, .branding-icon { color: ${themeData.secondary} !important; fill: ${themeData.secondary} !important; }
    .start-btn, .circle-check, .toggle-switch.active { background-color: ${themeData.primary} !important; }
    #new-task-input, .edit-task-input { border-bottom-color: ${themeData.primary} !important; }
    .sp-version { background-color: ${themeData.bg} !important; color: ${themeData.primary} !important; }
    .focus-graphic { background-image: url("${widgetImage}") !important; }
    ${modeCSS}
  `;

  document.querySelectorAll(".theme-dot").forEach((dot) => {
    if (dot.dataset.theme === currentTheme) {
      dot.style.boxShadow = `0 0 0 2px ${currentMode === "dark" ? "#121212" : "#fff"}, 0 0 0 4px ${dot.style.backgroundColor}`;
    } else {
      dot.style.boxShadow = "none";
    }
  });

  const modeBtn = document.getElementById("mode-toggle-btn");
  if (modeBtn) {
    modeBtn.textContent = currentMode === "dark" ? "☀️" : "🌙";
  }
}

// Event Listeners & Boot
document.addEventListener("DOMContentLoaded", () => {
  renderUI();

  document.querySelectorAll(".theme-dot").forEach((dot) => {
    dot.addEventListener("click", () => {
      currentTheme = dot.dataset.theme;
      localStorage.setItem("vibe_theme", currentTheme);
      renderUI();
    });
  });

  const modeToggleBtn = document.getElementById("mode-toggle-btn");
  if (modeToggleBtn) {
    modeToggleBtn.addEventListener("click", () => {
      currentMode = currentMode === "light" ? "dark" : "light";
      localStorage.setItem("vibe_mode", currentMode);
      renderUI();
    });
  }
});
