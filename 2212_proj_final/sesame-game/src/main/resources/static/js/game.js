// --- Remove SaveManager import/usage ---
// import SaveManager from './SaveManager.js';
// const saveManager = new SaveManager();

// --- Get slot number from URL ---
const urlParams = new URLSearchParams(window.location.search);
const slotNumber = urlParams.get('slot');
if (!slotNumber) {
    alert('Error: No pet slot specified!');
    window.location.href = '/select_slot.html'; // Redirect if no slot
}

// --- Global variable to hold current state (optional but helpful) ---
let currentPetStats = null;

// --- Remove localStorage loading ---
// const savedData = localStorage.getItem(`saveSlot${slotNumber}`); // DELETE
// let petStats; // DELETE initialization block

// --- DOM Elements (Keep as is) ---
// ...

// --- Message/Game Over Functions (Keep as is) ---
// ...

// --- Food/Gift Values (Can keep for reference, but backend decides effect) ---
// const foodValues = { ... };
// const giftValues = { ... };

// --- Initialization Function (Fetch from Backend) ---
async function initializeGame() {
    try {
        const response = await fetch(`/api/pet/${slotNumber}/stats`); // GET request
        if (!response.ok) {
            if (response.status === 404) { // Handle case where pet slot doesn't exist yet
                 console.log(`No pet found for slot ${slotNumber}. Ready for creation.`);
                 // Maybe show a "Create Pet" screen or use default empty state?
                 currentPetStats = { name: "New Pet", type: "cm", condition: "normal", happiness: 100, hunger: 100, energy: 100, health: 100 }; // Example default
            } else {
                throw new Error(`HTTP error! status: ${response.status}`);
            }
        } else {
             currentPetStats = await response.json(); // Get pet data from backend
        }


        // Now use currentPetStats to update the display
        document.body.setAttribute('data-pet-type', currentPetStats.type);
        const gameTitle = document.querySelector('.game-title'); // Assuming you have this element
        if (gameTitle) gameTitle.textContent = currentPetStats.name;

        updateStatsDisplay(currentPetStats);
        updateSpriteClasses(currentPetStats.type);
        updatePetSpriteState(currentPetStats); // Update sprite based on condition

        if (currentPetStats.condition === 'dead') {
            handleGameOver();
        } else {
             // Start periodic fetching if needed (alternative to websockets)
             startPeriodicStatUpdate();
        }


    } catch (error) {
        console.error('Error fetching initial pet stats:', error);
        alert('Failed to load pet data. Please try again.');
        // Handle error (e.g., redirect)
        window.location.href = '/select_slot.html';
    }
}

// --- Periodic Update Function (Optional - Polls backend for changes) ---
let statUpdateInterval = null;
function startPeriodicStatUpdate() {
    if (statUpdateInterval) clearInterval(statUpdateInterval); // Clear existing interval

    statUpdateInterval = setInterval(async () => {
        if (document.hidden) return; // Don't fetch if tab is not visible

        try {
            const response = await fetch(`/api/pet/${slotNumber}/stats`);
            if (!response.ok) {
                console.error(`Periodic update failed: ${response.status}`);
                // Maybe stop polling after several failures?
                return;
            }
            const latestStats = await response.json();

            // Only update if data has actually changed (optional optimization)
            if (JSON.stringify(latestStats) !== JSON.stringify(currentPetStats)) {
                 console.log("Stats changed, updating display.");
                 currentPetStats = latestStats; // Update global state
                 updateStatsDisplay(currentPetStats);
                 updateSpriteClasses(currentPetStats.type);
                 updatePetSpriteState(currentPetStats);
                 if (currentPetStats.condition === 'dead' && gameOverDisplay.style.display === 'none') {
                     handleGameOver();
                     clearInterval(statUpdateInterval); // Stop polling if dead
                 }
            }

        } catch (error) {
            console.error('Error during periodic stat update:', error);
            // Maybe stop polling?
            // clearInterval(statUpdateInterval);
        }
    }, 5000); // Fetch every 5 seconds (adjust interval)
}


// --- Update Display Functions (Modify to accept stats object) ---
function updateStatsDisplay(stats) {
    if (!stats) return;
    // Update the numbers
    fullnessDisplay.textContent = `${Math.round(stats.hunger)}%`; // Use hunger from backend
    happinessDisplay.textContent = `${Math.round(stats.happiness)}%`;
    energyDisplay.textContent = `${Math.round(stats.energy)}%`;
    healthDisplay.textContent = `${Math.round(stats.health)}%`;

    // Update colors based on values
    updateStatColor(fullnessDisplay, stats.hunger);
    updateStatColor(happinessDisplay, stats.happiness);
    updateStatColor(energyDisplay, stats.energy);
    updateStatColor(healthDisplay, stats.health);
}

function updatePetSpriteState(stats) {
     if (!stats) return;
     // Logic to add/remove classes like 'sleeping', 'unresponsive', 'dead' based on stats.condition
     sprite.classList.remove('sleeping', 'unresponsive', 'dead', 'sick', 'happy'); // Clear previous state classes
     if (stats.condition && stats.condition !== 'normal') {
         sprite.classList.add(stats.condition); // Add class based on backend condition
     }
}

function updateSpriteClasses(petType) {
    if (!petType) return;
    // Remove all type-specific classes
    sprite.classList.remove('cm', 'otg', 'cvc');
    feedSprite.classList.remove('cm', 'otg', 'cvc');
    giftSprite.classList.remove('cm', 'otg', 'cvc');

    // Add the appropriate type class
    sprite.classList.add(petType);
    feedSprite.classList.add(petType);
    giftSprite.classList.add(petType);

    // Update body attribute for CSS selectors
    document.body.setAttribute('data-pet-type', petType);
}


// --- Interaction Handlers (Use Fetch) ---
// Feed Button
feedBtn.addEventListener('click', async () => {
    try {
        // Show food selection panel or directly call API
        // Example: direct API call
        const response = await fetch(`/api/pet/${slotNumber}/feed`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ foodType: 'regular' }) // Or show panel to select food type
        });
        
        if (!response.ok) throw new Error(`HTTP error! ${response.status}`);
        currentPetStats = await response.json();
        updateStatsDisplay(currentPetStats);
        updatePetSpriteState(currentPetStats);
    } catch (error) {
        console.error('Error feeding pet:', error);
        showInGameMessage('Failed to feed pet.');
    }
});

// Gift Button
giftBtn.addEventListener('click', async () => {
    try {
        // Show gift selection panel or directly call API
        // Example: direct API call
        const response = await fetch(`/api/pet/${slotNumber}/gift`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ giftType: 'toy' }) // Or show panel to select gift type
        });
        
        if (!response.ok) throw new Error(`HTTP error! ${response.status}`);
        currentPetStats = await response.json();
        updateStatsDisplay(currentPetStats);
        updatePetSpriteState(currentPetStats);
    } catch (error) {
        console.error('Error giving gift:', error);
        showInGameMessage('Failed to give gift.');
    }
});


// Play Button (Example - Adapt based on your play logic)
playBtn.addEventListener('click', async () => {
     try {
        // Option 1: Just tell backend "play" was clicked
        const response = await fetch(`/api/pet/${slotNumber}/play`, { method: 'POST' });
         if (!response.ok) throw new Error(`HTTP error! ${response.status}`);
         currentPetStats = await response.json();
         updateStatsDisplay(currentPetStats);
         updatePetSpriteState(currentPetStats);
         showStatChange(energyDisplay, true); // Show feedback

         // Option 2: Navigate to a mini-game, then update stats on return?
         // window.location.href = `../candy_crush/candy_crush.html?slot=${slotNumber}`;
         // If navigating away, save state *before* leaving? Or rely on periodic update on return?

     } catch (error) {
         console.error('Error playing with pet:', error);
         showInGameMessage('Failed to play.');
     }
});


// --- Save & Quit ---
saveQuitBtn.addEventListener('click', () => {
    // Saving is now handled by the backend automatically (via deterioration/actions)
    // So, we just need to navigate away. Stop polling first.
    if (statUpdateInterval) clearInterval(statUpdateInterval);
    showInGameMessage('Returning to slot selection...', 1500);
    setTimeout(() => {
        window.location.href = '/select_slot.html'; // Navigate back
    }, 1500);
});


// --- Remove Autosave/Deterioration from JS ---
// setInterval(autosaveGame, 5000); // DELETE
// let deteriorationInterval = setInterval(() => { ... }, 1000); // DELETE

// --- Initialize on Load ---
document.addEventListener('DOMContentLoaded', initializeGame);

// --- Back Button ---
document.addEventListener('DOMContentLoaded', () => {
    const backToPetButtons = document.querySelectorAll('[data-back-to-pet]'); // Ensure this selector is correct
    backToPetButtons.forEach(button => {
        button.addEventListener('click', () => {
             if (statUpdateInterval) clearInterval(statUpdateInterval); // Stop polling
             window.location.href = `/select_slot.html`; // Go back to slot selection
        });
    });
}); 