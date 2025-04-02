// Toggle settings menu on click
const settingsBtn = document.getElementById("settingsBtn");
if (settingsBtn) {
  settingsBtn.addEventListener("click", () => {
    const parentalControlsMenu = document.getElementById("parentalControlsMenu");
    if (parentalControlsMenu) {
      parentalControlsMenu.style.display = (parentalControlsMenu.style.display === "block") ? "none" : "block";
    }
  });
}

// Navigate to select slot page on start
const startBtn = document.querySelector(".start-btn");
if (startBtn) {
  startBtn.addEventListener("click", () => {
    window.location.href = "savedpets/select_slot.html";
  });
}

// Icon hover effects
if (settingsBtn) {
    settingsBtn.addEventListener("mouseover", () => {
      settingsBtn.src = "2212_ui_assets/settings/settings_down.png";
    });
    settingsBtn.addEventListener("mouseout", () => {
      settingsBtn.src = "2212_ui_assets/settings/settings.png";
    });
}

const soundBtn = document.getElementById("soundBtn");
if (soundBtn) {
  soundBtn.addEventListener("mouseover", () => {
    soundBtn.src = "2212_ui_assets/settings/sound_down.png";
  });
  soundBtn.addEventListener("mouseout", () => {
    soundBtn.src = "2212_ui_assets/settings/sound.png";
  });
}

// Handle exit button click to return to main page
const exitBtn = document.getElementById("exitBtn");
if (exitBtn) {
  exitBtn.addEventListener("click", () => {
    window.location.href = "index.html";
  });
}

// Handle pet1 button click to navigate to pet1 page
const pet1Btn = document.getElementById("pet1");
if (pet1Btn) {
  console.log("Found pet1 button!"); // Debug log
  pet1Btn.addEventListener("click", (e) => {
    console.log("Pet1 button clicked!"); // Debug log
    e.preventDefault(); // Prevent any default button behavior
    window.location.href = "savedpets/select_slot.html";
  });
} else {
  console.log("Pet1 button not found!"); // Debug log
}

// Close parental controls menu when clicking outside
window.addEventListener("click", (event) => {
  const parentalControlsMenu = document.getElementById("parentalControlsMenu");
  if (event.target === parentalControlsMenu) {
    parentalControlsMenu.style.display = "none";
  }
});
