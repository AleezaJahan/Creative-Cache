// Get DOM elements
const cmBtn = document.getElementById('cmBtn');
const otgBtn = document.getElementById('otgBtn');
const cvcBtn = document.getElementById('cvcBtn');
const exitBtn = document.getElementById('exitBtn');
const petNameInput = document.getElementById('petName');

// Get slot number from URL parameters
const urlParams = new URLSearchParams(window.location.search);
const slotNumber = urlParams.get('slot');

// Function to handle pet type selection
async function handlePetSelection(type) {
    // Get the pet name from input, use default if empty
    const petName = petNameInput.value.trim() || `${type.toUpperCase()} Pet`;
    
    try {
        // Send pet selection to backend
        const response = await fetch(`/api/pet/${slotNumber}/select`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({
                type: type,
                name: petName
            })
        });
        
        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }
        
        // Navigate to game page with slot parameter
        window.location.href = `game.html?slot=${slotNumber}`;
    } catch (error) {
        console.error('Error creating new pet:', error);
        alert('Failed to create new pet. Please try again.');
    }
}

// Add event listeners to pet type buttons
if (cmBtn) cmBtn.addEventListener('click', () => handlePetSelection('cm'));
if (otgBtn) otgBtn.addEventListener('click', () => handlePetSelection('otg'));
if (cvcBtn) cvcBtn.addEventListener('click', () => handlePetSelection('cvc'));

// Exit button click handler
if (exitBtn) {
    exitBtn.addEventListener('click', () => {
        window.location.href = '/select_slot.html';
    });
}
