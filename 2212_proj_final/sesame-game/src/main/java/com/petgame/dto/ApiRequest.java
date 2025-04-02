package com.petgame.dto;

// Generic classes for simple request bodies
public class ApiRequest {

    public static class PasswordRequest {
        private String password;
        public String getPassword() { return password; }
        public void setPassword(String password) { this.password = password; }
    }

    public static class FeedRequest {
        private String foodType;
        public String getFoodType() { return foodType; }
        public void setFoodType(String foodType) { this.foodType = foodType; }
    }

    public static class GiftRequest {
        private String giftType;
        public String getGiftType() { return giftType; }
        public void setGiftType(String giftType) { this.giftType = giftType; }
    }

     public static class PetSelectionRequest {
        private String type;
        private String name;
        public String getType() { return type; }
        public void setType(String type) { this.type = type; }
        public String getName() { return name; }
        public void setName(String name) { this.name = name; }
    }
} 