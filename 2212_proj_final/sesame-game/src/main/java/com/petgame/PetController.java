package com.petgame;

import com.petgame.dto.ApiRequest;
import com.petgame.dto.PetState;
import com.petgame.service.PetService;
import org.springframework.web.bind.annotation.*;

import java.util.Map; // Keep if needed for simple responses

@RestController
@RequestMapping("/api/pet") // Base path for all pet-related endpoints
public class PetController {

    private final PetService petService;

    // Inject the service
    public PetController(PetService petService) {
        this.petService = petService;
    }

    // GET stats for a specific pet slot
    @GetMapping("/{slot}/stats")
    public PetState getPetStats(@PathVariable int slot) {
        return petService.getPetState(slot);
    }

     // POST to create/update pet info (e.g., after selection)
    @PostMapping("/{slot}/select")
    public PetState selectPet(@PathVariable int slot, @RequestBody ApiRequest.PetSelectionRequest request) {
        return petService.createOrUpdatePet(slot, request.getType(), request.getName());
    }

    // POST to feed a specific pet
    @PostMapping("/{slot}/feed")
    public PetState feedPet(@PathVariable int slot, @RequestBody ApiRequest.FeedRequest feedRequest) {
        return petService.feed(slot, feedRequest.getFoodType());
    }

    // POST to give a gift
    @PostMapping("/{slot}/gift")
    public PetState giveGift(@PathVariable int slot, @RequestBody ApiRequest.GiftRequest giftRequest) {
        return petService.giveGift(slot, giftRequest.getGiftType());
    }

    // POST for playing (interaction button)
    @PostMapping("/{slot}/play")
    public PetState playWithPet(@PathVariable int slot) {
        return petService.play(slot);
    }

    // POST to explicitly save (might not be needed if relying on auto-deterioration save)
    // @PostMapping("/{slot}/save")
    // public PetState savePet(@PathVariable int slot) {
    //     // Logic to explicitly trigger save if needed, return current state
    //     return petService.getPetState(slot);
    // }

    // GET all pet slots (for select_slot.html)
    @GetMapping("/all")
    public Map<Integer, PetState> getAllPets() {
        return petService.getAllPetStates();
    }

    // DELETE to clear all save slots
    @DeleteMapping("/clear-all")
    public void clearAllSaveSlots() {
        petService.clearAllPets();
    }

    // --- Remove old single-pet methods ---
    /*
    private final AtomicInteger happiness = new AtomicInteger(100);
    private final AtomicInteger hunger = new AtomicInteger(100);

    @PostMapping("/feed") // Old endpoint
    public Map<String, Integer> feed() { ... }

    @PostMapping("/play") // Old endpoint
    public Map<String, Integer> play() { ... }

    @GetMapping("/stats") // Old endpoint
     public Map<String, Integer> getStats() { ... }
    */
}
