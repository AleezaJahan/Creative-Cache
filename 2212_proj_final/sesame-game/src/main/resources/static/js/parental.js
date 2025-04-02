// Local storage keys
// const SCREEN_TIME_KEY = 'screenTimeSettings';
// const PET_DATA_KEY = 'petData';
// const PLAY_TIME_KEY = 'totalPlayTime';
const HARDCODED_PASSWORD = '123456';

// Get DOM elements
const enableParentalControls = document.getElementById('enableParentalControls');
const passwordModal = document.getElementById('passwordModal');
const parentalOptionsModal = document.getElementById('parentalOptionsModal');
const closeButtons = document.querySelectorAll('.close');
const submitPassword = document.getElementById('submitPassword');
const parentPassword = document.getElementById('parentalPassword');
const passwordError = document.getElementById('passwordError');

// Create in-game message element
const messageContainer = document.createElement('div');
messageContainer.style.cssText = `
    position: fixed;
    top: 50%;
    left: 50%;
    transform: translate(-50%, -50%);
    background-color: rgba(0, 0, 0, 0.9);
    color: #4CAF50;
    padding: 20px;
    border-radius: 10px;
    border: 2px solid #4CAF50;
    font-family: 'Broken Console', monospace;
    z-index: 1000;
    text-align: center;
    display: none;
`;
document.body.appendChild(messageContainer);

// Show in-game message function
function showInGameMessage(message, duration = 3000) {
    messageContainer.textContent = message;
    messageContainer.style.display = 'block';
    setTimeout(() => {
        messageContainer.style.display = 'none';
    }, duration);
}

// Initialize screen time check on page load
document.addEventListener('DOMContentLoaded', () => {
    // No longer need checkScreenTime or initializePetData from localStorage
    // Maybe fetch initial settings if needed?
    // fetchParentalSettings(); // Example: Fetch settings if needed on load
    
    // Ensure parental controls start disabled
    if (enableParentalControls) {
        enableParentalControls.checked = false;
    }
});

// Show password modal when parental controls are enabled or disabled
if (enableParentalControls) {
    enableParentalControls.addEventListener('change', (event) => {
        if (event.target.checked) {
            // Show password modal for enabling
            passwordModal.style.display = 'block';
            parentPassword.value = '';
            passwordError.style.display = 'none';
        } else {
            // Show password modal for disabling
            passwordModal.style.display = 'block';
            parentPassword.value = '';
            passwordError.style.display = 'none';
        }
    });
}

// Close modals when X is clicked
closeButtons.forEach(button => {
    button.addEventListener('click', () => {
        const modal = button.closest('.modal');
        if (modal) {
            modal.style.display = 'none';
            if (modal.id !== 'parentalOptionsModal') {
                parentalOptionsModal.style.display = 'block';
            }
        }
        if (modal.id === 'passwordModal') {
            enableParentalControls.checked = false;
        }
    });
});

// Close modals when clicking outside
window.addEventListener('click', (event) => {
    if (event.target.classList.contains('modal')) {
        event.target.style.display = 'none';
        if (event.target === passwordModal) {
            enableParentalControls.checked = false;
        } else if (event.target !== parentalOptionsModal) {
            parentalOptionsModal.style.display = 'block';
        }
    }
});

// Password check function
async function checkPassword() {
    const passwordInput = document.getElementById('parentPassword'); // Corrected ID?
    const password = passwordInput.value;
    const errorMessage = document.getElementById('errorMessage');

    try {
        const response = await fetch('/api/parental/checkpassword', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ password: password })
        });

        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }

        const result = await response.json(); // Expects { "success": true/false }

        if (result.success) {
            // Password correct
            document.getElementById('loginSection').style.display = 'none';
            document.getElementById('menuSection').style.display = 'block';
            errorMessage.style.display = 'none';
            // Load data for menu sections if needed (e.g., dead pets)
            initializeDeadPetList();
            fetchPlaytimeStats(); // Fetch stats when menu shown
        } else {
            // Password incorrect
            errorMessage.style.display = 'block';
            passwordInput.value = ''; // Clear password field
        }

    } catch (error) {
        console.error('Error checking password:', error);
        errorMessage.textContent = 'Error connecting to server.';
        errorMessage.style.display = 'block';
    }
}

// Add submit password event listener
if (submitPassword) {
    submitPassword.addEventListener('click', checkPassword);
}

// Show/Hide Sections (Keep as is, but ensure IDs match HTML)
function showSection(sectionId) {
    document.getElementById('menuSection').style.display = 'none';
    document.querySelectorAll('.menuSubSection').forEach(el => el.style.display = 'none');
    document.getElementById(sectionId).style.display = 'block';

    // Fetch data when showing specific sections
    if (sectionId === 'viewPlaytime') {
        fetchPlaytimeStats();
    } else if (sectionId === 'revivePet') {
        initializeDeadPetList();
    } else if (sectionId === 'setPlaytime') {
        fetchCurrentPlaytimeSettings(); // Fetch current settings to pre-fill form
    }
}

function returnToMenu() {
     document.querySelectorAll('.menuSubSection').forEach(el => el.style.display = 'none');
     document.getElementById('menuSection').style.display = 'block';
}

function goToMainMenu() {
    window.location.href = '/index.html'; // Or '/select_slot.html'
}

// Save Screen Time Settings
async function savePlaytime() {
    const startTime = document.getElementById('startTime').value;
    const endTime = document.getElementById('endTime').value;

    if (!startTime || !endTime) {
        alert('Please set both start and end times');
        return;
    }

    try {
        const response = await fetch('/api/parental/settings', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ startTime: startTime, endTime: endTime })
        });

        if (!response.ok) {
             throw new Error(`HTTP error! status: ${response.status}`);
        }

        showInGameMessage(`Playtime settings saved: ${startTime} - ${endTime}`, 3000);
        returnToMenu(); // Go back to menu after saving

    } catch (error) {
        console.error('Error saving playtime settings:', error);
        alert('Error saving settings. Please try again.');
    }
}

// Fetch Current Playtime Settings (New function)
async function fetchCurrentPlaytimeSettings() {
    try {
        const response = await fetch('/api/parental/settings'); // GET request
        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }
        const settings = await response.json();
        if (settings.startTime) {
            document.getElementById('startTime').value = settings.startTime;
        }
         if (settings.endTime) {
            document.getElementById('endTime').value = settings.endTime;
        }
    } catch (error) {
        console.error('Error fetching current playtime settings:', error);
        // Handle error - maybe disable form or show message
    }
}

// View Playtime
async function fetchPlaytimeStats() {
    try {
        const response = await fetch('/api/parental/playtime'); // GET request
        if (!response.ok) {
             throw new Error(`HTTP error! status: ${response.status}`);
        }
        const stats = await response.json(); // Expects { totalPlaytime: "...", avgPlaytime: "..." }
        document.getElementById('totalPlaytime').textContent = stats.totalPlaytime || 'N/A';
        document.getElementById('avgPlaytime').textContent = stats.avgPlaytime || 'N/A';

    } catch (error) {
        console.error('Error fetching playtime stats:', error);
        document.getElementById('totalPlaytime').textContent = 'Error';
        document.getElementById('avgPlaytime').textContent = 'Error';
    }
}

async function wipePlaytime() {
    if (!confirm('Are you sure you want to wipe all playtime statistics? This cannot be undone.')) {
        return;
    }
    try {
         const response = await fetch('/api/parental/playtime', { method: 'DELETE' });
         if (!response.ok) {
             throw new Error(`HTTP error! status: ${response.status}`);
         }
         showInGameMessage('Playtime statistics wiped.', 3000);
         // Refresh the display
         fetchPlaytimeStats();

    } catch (error) {
         console.error('Error wiping playtime:', error);
         alert('Error wiping playtime statistics.');
    }
}

// Revive Pet
async function initializeDeadPetList() {
    const deadPetList = document.getElementById('deadPetList'); // Ensure ID matches HTML
    deadPetList.innerHTML = '<option value="" disabled selected>Loading...</option>'; // Clear previous options

    try {
        const response = await fetch('/api/parental/deadpets'); // GET request
        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }
        const deadPets = await response.json(); // Expects [{ slot: 1, name: "PetName" }, ...]

        deadPetList.innerHTML = '<option value="" disabled selected>Select a pet to revive</option>'; // Reset default

        if (deadPets.length === 0) {
             deadPetList.innerHTML = '<option value="" disabled selected>No dead pets found</option>';
        } else {
            deadPets.forEach(pet => {
                const option = document.createElement('option');
                option.value = pet.slot; // Value is just the slot number now
                option.textContent = `${pet.name} (Slot ${pet.slot})`;
                deadPetList.appendChild(option);
            });
        }

    } catch (error) {
        console.error('Error loading dead pet list:', error);
        deadPetList.innerHTML = '<option value="" disabled selected>Error loading list</option>';
    }
}

async function reviveSelectedPet() {
    const deadPetList = document.getElementById('deadPetList');
    const selectedSlot = deadPetList.value;

    if (!selectedSlot) {
        alert('Please select a pet to revive');
        return;
    }

    try {
        const response = await fetch(`/api/parental/revive/${selectedSlot}`, { method: 'POST' });
        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }

        const revivedPet = await response.json(); // Get updated state (optional)
        const petName = deadPetList.options[deadPetList.selectedIndex].text.split(' (')[0]; // Get name from option text

        showInGameMessage(`${petName} has been revived!`, 3000);
        // Refresh the list as the pet is no longer dead
        initializeDeadPetList();
        // Optionally return to menu or stay on revive screen
        // returnToMenu();

    } catch (error) {
        console.error('Error reviving pet:', error);
        alert('Error reviving pet. Please try again.');
    }
}


