package com.petgame.dto;

public class PlaytimeSettings {
    private String startTime; // Format "HH:mm"
    private String endTime;   // Format "HH:mm"

    // Getters and Setters
    public String getStartTime() { return startTime; }
    public void setStartTime(String startTime) { this.startTime = startTime; }
    public String getEndTime() { return endTime; }
    public void setEndTime(String endTime) { this.endTime = endTime; }
} 