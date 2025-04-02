class SaveManager {
    constructor() {
        this.deteriorationRates = {
            sleep: 0, // sleep no longer decreases
            fullness: 2 / 1, // down 1 every 6 seconds
            happiness: 2 / 3, // down 1 every 8 seconds
            energy: 1 / 7, // down 1 every 10 seconds
            health: 0 // health decreases based on other stats
        };
    }

    // Check if pet has died and handle death condition
    handleDeathCondition(petStats) {
        if (petStats.health <= 0) {
            // Zero out all stats
            petStats.health = 0;
            petStats.energy = 0;
            petStats.fullness = 0;
            petStats.happiness = 0;
            petStats.sleep = 0;
            return true; // Pet has died
        }
        return false; // Pet is alive
    }

    // Load game from a specific slot
    loadGame(slotNumber) {
        try {
            const saveData = localStorage.getItem(`saveSlot${slotNumber}`);
            
            if (saveData) {
                const lines = saveData.split('\n');
                const loadedStats = {
                    type: lines[0],
                    name: lines[1],
                    condition: lines[2],
                    sleep: parseFloat(lines[3]) || 100,
                    fullness: parseFloat(lines[4]) || 100,
                    happiness: parseFloat(lines[5]) || 100,
                    energy: parseFloat(lines[6]) || 100,
                    health: parseFloat(lines[7]) || 100,
                    lastSaved: lines[8] || new Date().toISOString()
                };

                // Return stats exactly as they were saved
                return loadedStats;
            }

            return null; // No save exists in this slot
        } catch (error) {
            console.error('Error loading game:', error);
            return null;
        }
    }

    // Save the current game state to a specific slot
    saveGame(petStats, slotNumber) {
        try {
            if (!slotNumber) {
                console.error('No slot number provided');
                return false;
            }

            // Update lastSaved time
            petStats.lastSaved = new Date().toISOString();

            // Create save data in the required format
            const saveData = [
                petStats.type,
                petStats.name,
                petStats.condition,
                petStats.sleep.toFixed(2),
                petStats.fullness.toFixed(2),
                petStats.happiness.toFixed(2),
                petStats.energy.toFixed(2),
                petStats.health.toFixed(2),
                petStats.lastSaved
            ].join('\n');

            // Save to the specified slot
            localStorage.setItem(`saveSlot${slotNumber}`, saveData);
            return true;
        } catch (error) {
            console.error('Error saving game:', error);
            return false;
        }
    }

    // Apply deterioration only during active gameplay
    applyDeterioration(petStats, elapsedSeconds) {
        // Don't apply deterioration if we're not in the game
        if (!window.location.pathname.includes('game.html')) {
            return {
                fullness: false,
                happiness: false,
                energy: false,
                health: false,
                isDead: false
            };
        }

        // Store previous values for comparison
        const previousStats = {
            fullness: petStats.fullness,
            happiness: petStats.happiness,
            energy: petStats.energy,
            health: petStats.health
        };

        // Deteriorate stats
        petStats.fullness = Math.max(0, petStats.fullness - this.deteriorationRates.fullness * elapsedSeconds);
        petStats.happiness = Math.max(0, petStats.happiness - this.deteriorationRates.happiness * elapsedSeconds);
        petStats.energy = Math.max(0, petStats.energy - this.deteriorationRates.energy * elapsedSeconds);

        // Check if any stat is below 25 and decrease health accordingly
        if (petStats.fullness < 25 || petStats.happiness < 25 || petStats.energy < 25) {
            petStats.health = Math.max(0, petStats.health - 5);
        }

        // Additional health decrease if any stat is 0
        if (petStats.fullness <= 0 || petStats.happiness <= 0 || petStats.energy <= 0) {
            petStats.health = Math.max(0, petStats.health - 10);
        }

        // Check for death condition
        const isDead = this.handleDeathCondition(petStats);

        // Return which stats changed
        return {
            fullness: previousStats.fullness !== petStats.fullness,
            happiness: previousStats.happiness !== petStats.happiness,
            energy: previousStats.energy !== petStats.energy,
            health: previousStats.health !== petStats.health,
            isDead: isDead
        };
    }

    // Calculate current stats based on time passed - only used when actively playing
    calculateCurrentStats(stats) {
        const now = new Date();
        const lastSaved = new Date(stats.lastSaved);
        const secondsPassed = (now - lastSaved) / 1000;

        // Only apply deterioration if the game is actively being played
        if (window.location.pathname.includes('game.html')) {
            const newStats = {
                type: stats.type,
                name: stats.name,
                condition: stats.condition,
                sleep: stats.sleep,
                fullness: Math.max(0, stats.fullness - (this.deteriorationRates.fullness * secondsPassed)),
                happiness: Math.max(0, stats.happiness - (this.deteriorationRates.happiness * secondsPassed)),
                energy: Math.max(0, stats.energy - (this.deteriorationRates.energy * secondsPassed)),
                health: stats.health,
                lastSaved: stats.lastSaved
            };

            // Apply health decrease if any stat is below 25
            if (newStats.fullness < 25 || newStats.happiness < 25 || newStats.energy < 25) {
                newStats.health = Math.max(0, newStats.health - 5);
            }

            // Additional health decrease if any stat is 0
            if (newStats.fullness <= 0 || newStats.happiness <= 0 || newStats.energy <= 0) {
                newStats.health = Math.max(0, newStats.health - 10);
            }

            // Check for death condition
            this.handleDeathCondition(newStats);
            return newStats;
        }

        // If not in game.html, return stats exactly as they were saved
        return stats;
    }

    // Get the state of all save slots
    getSaveSlots() {
        return {
            slot1: localStorage.getItem('saveSlot1') !== null,
            slot2: localStorage.getItem('saveSlot2') !== null,
            slot3: localStorage.getItem('saveSlot3') !== null
        };
    }

    // Clear all saves
    clearAllSaves() {
        localStorage.removeItem('saveSlot1');
        localStorage.removeItem('saveSlot2');
        localStorage.removeItem('saveSlot3');
        console.log('All saves cleared');
    }
}

// Export for use in other files
export default SaveManager; 
