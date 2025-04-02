package com.petgame.service;

import com.petgame.dto.PetState;
import java.util.Map;

public interface PetService {
    PetState getPetState(int slot);
    PetState createOrUpdatePet(int slot, String type, String name);
    PetState feed(int slot, String foodType);
    PetState giveGift(int slot, String giftType);
    PetState play(int slot); // Represents interacting via play button
    void applyDeterioration(); // Method to be called periodically
    Map<Integer, PetState> getAllPetStates(); // Needed for parental controls
    PetState revivePet(int slot); // Moved logic here
    void clearAllPets();
} 