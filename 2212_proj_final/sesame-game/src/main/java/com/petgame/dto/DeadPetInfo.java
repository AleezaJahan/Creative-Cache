package com.petgame.dto;

public class DeadPetInfo {
    private int slot;
    private String name;

    public DeadPetInfo(int slot, String name) {
        this.slot = slot;
        this.name = name;
    }

    // Getters
    public int getSlot() { return slot; }
    public String getName() { return name; }
} 