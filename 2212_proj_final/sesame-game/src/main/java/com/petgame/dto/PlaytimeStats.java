package com.petgame.dto;

public class PlaytimeStats {
    private String totalPlaytime; // e.g., "01:30" or "90 minutes"
    private String avgPlaytime;   // e.g., "00:45" or "45 minutes"

    public PlaytimeStats(String totalPlaytime, String avgPlaytime) {
        this.totalPlaytime = totalPlaytime;
        this.avgPlaytime = avgPlaytime;
    }

    // Getters (Setters might not be needed if only constructed)
    public String getTotalPlaytime() { return totalPlaytime; }
    public String getAvgPlaytime() { return avgPlaytime; }
} 