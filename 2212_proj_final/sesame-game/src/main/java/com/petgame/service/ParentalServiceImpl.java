package com.petgame.service;

import com.petgame.dto.DeadPetInfo;
import com.petgame.dto.PetState;
import com.petgame.dto.PlaytimeSettings;
import com.petgame.dto.PlaytimeStats;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;

import java.util.ArrayList;
import java.util.List;
import java.util.Map;

@Service
public class ParentalServiceImpl implements ParentalService {

    private static final Logger log = LoggerFactory.getLogger(ParentalServiceImpl.class);

    private final PetService petService; // Inject PetService to access pet data

    // Store settings in memory (replace with DB/file for persistence)
    private PlaytimeSettings currentSettings = new PlaytimeSettings();
    // Store playtime data (replace with persistent storage)
    private long totalPlaytimeMinutes = 0;
    private int playSessions = 0; // Needed for average

    // Get password from application.properties or environment variable
    @Value("${parental.password:123456}") // Default to 123456 if not set
    private String correctPassword;

    public ParentalServiceImpl(PetService petService) {
        this.petService = petService;
    }

    @Override
    public boolean checkPassword(String attempt) {
        boolean match = correctPassword.equals(attempt);
        log.info("Password check attempt: {}", match ? "Success" : "Failure");
        return match;
    }

    @Override
    public void saveSettings(PlaytimeSettings settings) {
        this.currentSettings = settings;
        log.info("Saved playtime settings: Start={}, End={}", settings.getStartTime(), settings.getEndTime());
        // TODO: Add logic to actually enforce these settings if needed
    }

    @Override
    public PlaytimeSettings getSettings() {
        return this.currentSettings;
    }

    @Override
    public PlaytimeStats getPlaytimeStats() {
        // TODO: Implement actual playtime tracking logic
        // This requires tracking when the game is actively played.
        // For now, returning dummy data based on stored values.
        log.warn("Playtime tracking not fully implemented. Returning stored values.");
        String totalFormatted = formatMinutes(totalPlaytimeMinutes);
        String avgFormatted = (playSessions > 0) ? formatMinutes(totalPlaytimeMinutes / playSessions) : "0 minutes";
        return new PlaytimeStats(totalFormatted, avgFormatted);
    }

    @Override
    public void wipePlaytime() {
        log.info("Wiping playtime statistics.");
        this.totalPlaytimeMinutes = 0;
        this.playSessions = 0;
        // TODO: Clear any persistent playtime storage if implemented
    }

    @Override
    public List<DeadPetInfo> getDeadPets() {
        List<DeadPetInfo> deadPets = new ArrayList<>();
        Map<Integer, PetState> allPets = petService.getAllPetStates();
        for (Map.Entry<Integer, PetState> entry : allPets.entrySet()) {
            if (entry.getValue().isDead()) {
                deadPets.add(new DeadPetInfo(entry.getKey(), entry.getValue().getName()));
            }
        }
        log.info("Found {} dead pets.", deadPets.size());
        return deadPets;
    }

    // Helper to format minutes (example)
    private String formatMinutes(long minutes) {
        long hours = minutes / 60;
        long remainingMinutes = minutes % 60;
        if (hours == 0) return remainingMinutes + " minutes";
        if (hours == 1) return "1 hour and " + remainingMinutes + " minutes";
        return hours + " hours and " + remainingMinutes + " minutes";
    }

    // --- TODO: Add methods to track playtime ---
    // e.g., startGameSession(), endGameSession() called from frontend/backend
    // These would update totalPlaytimeMinutes and playSessions.
} 