package com.petgame.dto;

// Represents the state of a single pet
public class PetState {
    private String name = "DefaultPet";
    private String type = "cm"; // e.g., cm, otg, cvc
    private String condition = "normal"; // e.g., normal, happy, sleepy, sick, dead
    private int happiness = 100;
    private int hunger = 100; // Renamed from fullness for consistency with original PetController
    private int energy = 100;
    private int health = 100;
    private String lastSaved = ""; // ISO timestamp ideally
    private boolean empty = false; // Added property for empty slots

    // --- Getters and Setters for all fields ---
    // (Needed for JSON serialization/deserialization by Spring)
    // Example:
    public String getName() { return name; }
    public void setName(String name) { this.name = name; }
    public String getType() { return type; }
    public void setType(String type) { this.type = type; }
    public String getCondition() { return condition; }
    public void setCondition(String condition) { this.condition = condition; }
    public int getHappiness() { return happiness; }
    public void setHappiness(int happiness) { this.happiness = happiness; }
    public int getHunger() { return hunger; }
    public void setHunger(int hunger) { this.hunger = hunger; }
    public int getEnergy() { return energy; }
    public void setEnergy(int energy) { this.energy = energy; }
    public int getHealth() { return health; }
    public void setHealth(int health) { this.health = health; }
    public String getLastSaved() { return lastSaved; }
    public void setLastSaved(String lastSaved) { this.lastSaved = lastSaved; }
    public boolean isEmpty() { return empty; }
    public void setEmpty(boolean empty) { this.empty = empty; }

    // --- Convenience methods ---
    public boolean isDead() {
        return this.health <= 0;
    }

    public void revive() {
        this.health = 100;
        this.happiness = 100;
        this.hunger = 100;
        this.energy = 100;
        this.condition = "normal";
        // Optionally update lastSaved timestamp
    }

    // Clamp stat values between 0 and 100
    public void addHappiness(int amount) {
        this.happiness = Math.max(0, Math.min(100, this.happiness + amount));
    }
    public void addHunger(int amount) {
        this.hunger = Math.max(0, Math.min(100, this.hunger + amount));
    }
     public void addEnergy(int amount) {
        this.energy = Math.max(0, Math.min(100, this.energy + amount));
    }
     public void addHealth(int amount) {
        this.health = Math.max(0, Math.min(100, this.health + amount));
    }
} 