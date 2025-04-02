package com.petgame.service;

import com.petgame.dto.PetState;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.scheduling.annotation.Scheduled;
import org.springframework.stereotype.Service;

import java.time.Instant;
import java.util.Map;
import java.util.concurrent.ConcurrentHashMap;
import java.util.HashMap;

@Service
public class PetServiceImpl implements PetService {

    private static final Logger log = LoggerFactory.getLogger(PetServiceImpl.class);

    // In-memory storage for pet states (Replace with DB for persistence)
    private final Map<Integer, PetState> petStates = new ConcurrentHashMap<>();
    private final Map<String, Integer> foodValues = Map.of(
            "cookie", 15, "dark", 20, "oreo", 25, // CM
            "banana", 15, "bread", 20, "can", 25,  // OTG
            "juice", 15, "meat", 20, "soup", 25    // CVC
    );
    private final Map<String, Integer> giftValues = Map.of(
            "jar", 15, "tray", 20, "chips", 25,      // CM
            "greenbin", 15, "pile", 20, "trashcan", 25, // OTG
            "batman", 15, "coffin", 20, "gravestone", 25 // CVC
    );

    @Override
    public PetState getPetState(int slot) {
        // Return existing pet or a default state if slot is empty
        return petStates.getOrDefault(slot, new PetState());
    }

     @Override
    public PetState createOrUpdatePet(int slot, String type, String name) {
        PetState pet = petStates.computeIfAbsent(slot, k -> new PetState());
        pet.setType(type);
        pet.setName(name);
        pet.setLastSaved(Instant.now().toString());
        // Reset stats for a new pet creation? Or just update type/name? Assuming update.
        log.info("Created/Updated pet in slot {}: Type={}, Name={}", slot, type, name);
        return pet;
    }


    @Override
    public PetState feed(int slot, String foodType) {
        PetState pet = getPetState(slot);
        if (pet.isDead()) return pet; // Cannot feed dead pet

        int hungerIncrease = foodValues.getOrDefault(foodType, 0);
        pet.addHunger(hungerIncrease);
        pet.addHappiness(5); // Small happiness boost for feeding
        pet.setLastSaved(Instant.now().toString());
        log.info("Fed pet in slot {}: Food={}, Hunger={}, Happiness={}", slot, foodType, pet.getHunger(), pet.getHappiness());
        updateCondition(pet);
        return pet;
    }

    @Override
    public PetState giveGift(int slot, String giftType) {
        PetState pet = getPetState(slot);
         if (pet.isDead()) return pet;

        int happinessIncrease = giftValues.getOrDefault(giftType, 0);
        pet.addHappiness(happinessIncrease);
        pet.addEnergy(5); // Small energy boost
        pet.setLastSaved(Instant.now().toString());
        log.info("Gave gift to pet in slot {}: Gift={}, Happiness={}, Energy={}", slot, giftType, pet.getHappiness(), pet.getEnergy());
        updateCondition(pet);
        return pet;
    }

     @Override
    public PetState play(int slot) {
        PetState pet = getPetState(slot);
         if (pet.isDead()) return pet;

        pet.addEnergy(20); // Playing increases energy? Or decreases? JS had increase.
        pet.addHappiness(15);
        pet.addHunger(-10); // Playing makes pet hungrier
        pet.setLastSaved(Instant.now().toString());
        log.info("Played with pet in slot {}: Energy={}, Happiness={}, Hunger={}", slot, pet.getEnergy(), pet.getHappiness(), pet.getHunger());
        updateCondition(pet);
        return pet;
    }

    @Override
    public Map<Integer, PetState> getAllPetStates() {
        Map<Integer, PetState> result = new HashMap<>();
        
        // Add all existing pet states
        result.putAll(petStates);
        
        // Add empty states for slots 1-3 if they don't exist
        for (int i = 1; i <= 3; i++) {
            if (!result.containsKey(i)) {
                PetState emptyState = new PetState();
                emptyState.setEmpty(true);
                result.put(i, emptyState);
            }
        }
        
        return result;
    }

     @Override
    public PetState revivePet(int slot) {
        PetState pet = getPetState(slot);
        if (pet.isDead()) {
            pet.revive();
            pet.setLastSaved(Instant.now().toString());
            log.info("Revived pet in slot {}", slot);
        }
        return pet;
    }


    // Scheduled task to decrease stats over time
    @Scheduled(fixedRate = 60000) // Run every 60 seconds (adjust rate as needed)
    @Override
    public void applyDeterioration() {
        log.debug("Applying deterioration...");
        Instant now = Instant.now();
        for (Map.Entry<Integer, PetState> entry : petStates.entrySet()) {
            PetState pet = entry.getValue();
            if (pet.isDead()) continue; // Skip dead pets

            // Decrease stats (adjust amounts as needed)
            pet.addHunger(-2);
            pet.addHappiness(-1);
            pet.addEnergy(-3);

            // Health decreases if other stats are low
            if (pet.getHunger() < 20 || pet.getHappiness() < 20 || pet.getEnergy() < 10) {
                pet.addHealth(-5);
            }

            pet.setLastSaved(now.toString());
            updateCondition(pet);

            if (pet.isDead()) {
                 log.info("Pet in slot {} died.", entry.getKey());
            }
        }
    }

    private void updateCondition(PetState pet) {
        if (pet.isDead()) {
            pet.setCondition("dead");
        } else if (pet.getHealth() <= 30) {
            pet.setCondition("sick");
        } else if (pet.getEnergy() <= 30) {
            pet.setCondition("sleepy");
        } else if (pet.getHappiness() >= 80 && pet.getHunger() >= 80) {
            pet.setCondition("happy");
        } else {
            pet.setCondition("normal");
        }
    }

    @Override
    public void clearAllPets() {
        log.info("Clearing all pet save slots");
        petStates.clear();
    }
} 