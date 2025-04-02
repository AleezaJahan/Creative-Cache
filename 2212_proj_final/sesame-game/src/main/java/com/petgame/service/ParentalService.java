package com.petgame.service;

import com.petgame.dto.DeadPetInfo;
import com.petgame.dto.PlaytimeSettings;
import com.petgame.dto.PlaytimeStats;

import java.util.List;

public interface ParentalService {
    boolean checkPassword(String attempt);
    void saveSettings(PlaytimeSettings settings);
    PlaytimeSettings getSettings();
    PlaytimeStats getPlaytimeStats(); // Needs implementation logic
    void wipePlaytime(); // Needs implementation logic
    List<DeadPetInfo> getDeadPets();
    // Revive logic is now in PetService
} 