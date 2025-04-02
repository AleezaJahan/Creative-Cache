// Get DOM elements
const slot1 = document.getElementById('slot1');
const slot2 = document.getElementById('slot2');
const slot3 = document.getElementById('slot3');
const exitBtn = document.getElementById('exitBtn');
const clearBtn = document.getElementById('clearBtn');

// Get URL parameters
const urlParams = new URLSearchParams(window.location.search);
const returnSlot = urlParams.get('slot');

// Function to update slot buttons based on backend data
async function updateSlotButtons() {
    try {
        // Fetch all pet slots from backend
        const response = await fetch('/api/pet/all');
        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }
        
        const petSlots = await response.json(); // Expects { 1: petState1, 2: petState2, 3: petState3 }
        console.log('Pet slots state:', petSlots);
        
        // Update each slot button
        [slot1, slot2, slot3].forEach((slot, index) => {
            const slotNumber = index + 1;
            const petState = petSlots[slotNumber];
            
            // Remove any existing pet name display
            const existingNameDisplay = slot.querySelector('.pet-name-display');
            if (existingNameDisplay) {
                existingNameDisplay.remove();
            }
            
            if (petState && !petState.empty) {
                // Update button appearance and attributes for saved slot
                slot.style.backgroundImage = `url('/assets/2212_ui_assets/buttons/new_${petState.type}.png')`;
                slot.style.opacity = '1';
                slot.setAttribute('data-empty', 'false');
                slot.setAttribute('data-type', petState.type);
                
                // Add pet name display
                const nameDisplay = document.createElement('div');
                nameDisplay.className = 'pet-name-display';
                nameDisplay.textContent = petState.name;
                slot.appendChild(nameDisplay);
                
                // When clicked, go directly to game
                slot.onclick = () => {
                    window.location.href = `game.html?slot=${slotNumber}`;
                };
            } else {
                // Reset button appearance and attributes for empty slot
                slot.style.backgroundImage = "url('/assets/2212_ui_assets/buttons/newpet.png')";
                slot.style.opacity = '1';
                slot.setAttribute('data-empty', 'true');
                slot.removeAttribute('data-type');
                
                // When clicked, go to pet selection
                slot.onclick = () => {
                    window.location.href = `newpet.html?slot=${slotNumber}`;
                };
            }
        });
    } catch (error) {
        console.error('Error fetching pet slots:', error);
        // Show error message to user
        alert('Failed to load save slots. Please try again.');
    }
}

// Exit button click handler
if (exitBtn) {
    exitBtn.addEventListener('click', () => {
        window.location.href = '/index.html';
    });
}

// Clear all saves button click handler
if (clearBtn) {
    clearBtn.addEventListener('click', async () => {
        if (confirm('Are you sure you want to clear all save slots? This cannot be undone.')) {
            try {
                const response = await fetch('/api/pet/clear-all', { method: 'DELETE' });
                if (!response.ok) {
                    throw new Error(`HTTP error! status: ${response.status}`);
                }
                alert('All save slots cleared successfully.');
                updateSlotButtons(); // Refresh the display
            } catch (error) {
                console.error('Error clearing save slots:', error);
                alert('Failed to clear save slots. Please try again.');
            }
        }
    });
}

// Initialize on page load
document.addEventListener('DOMContentLoaded', updateSlotButtons);