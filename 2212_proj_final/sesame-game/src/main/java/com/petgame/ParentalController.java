package com.petgame;

import com.petgame.dto.*; // Import all DTOs
import com.petgame.service.ParentalService;
import com.petgame.service.PetService; // Need PetService for revive
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map; // Keep for simple boolean response

@RestController
@RequestMapping("/api/parental")
public class ParentalController {

    private final ParentalService parentalService;
    private final PetService petService; // Inject PetService too

    public ParentalController(ParentalService parentalService, PetService petService) {
        this.parentalService = parentalService;
        this.petService = petService;
    }

    @PostMapping("/checkpassword")
    public Map<String, Boolean> checkPassword(@RequestBody ApiRequest.PasswordRequest passwordRequest) {
        boolean success = parentalService.checkPassword(passwordRequest.getPassword());
        return Map.of("success", success); // Return { "success": true/false }
    }

    @PostMapping("/settings")
    public void savePlaytimeSettings(@RequestBody PlaytimeSettings settings) {
        parentalService.saveSettings(settings);
        // Returns HTTP 200 OK by default if void
    }

    @GetMapping("/settings")
    public PlaytimeSettings getPlaytimeSettings() {
        return parentalService.getSettings();
    }

    @GetMapping("/playtime")
    public PlaytimeStats getPlaytimeStats() {
        return parentalService.getPlaytimeStats();
    }

    @DeleteMapping("/playtime")
    public void wipePlaytime() {
        parentalService.wipePlaytime();
         // Returns HTTP 200 OK by default
    }

    @GetMapping("/deadpets")
    public List<DeadPetInfo> getDeadPets() {
        return parentalService.getDeadPets();
    }

    @PostMapping("/revive/{slot}")
    public PetState revivePet(@PathVariable int slot) {
        // Call revive logic in PetService now
        return petService.revivePet(slot);
    }
} 