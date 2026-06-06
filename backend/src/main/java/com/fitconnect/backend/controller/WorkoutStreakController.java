package com.fitconnect.backend.controller;

import com.fitconnect.backend.model.WorkoutStreak;
import com.fitconnect.backend.service.WorkoutStreakService;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/streaks")
@CrossOrigin(origins = "*")
public class WorkoutStreakController {

    private final WorkoutStreakService service;

    public WorkoutStreakController(WorkoutStreakService service) {
        this.service = service;
    }

    @PostMapping("/mark")
    public WorkoutStreak markWorkoutDone(
            @RequestParam String userId,
            @RequestParam String username
    ) {
        return service.markWorkoutDone(userId, username);
    }

    @GetMapping("/{userId}")
    public WorkoutStreak getUserStreak(@PathVariable String userId) {
        return service.getUserStreak(userId);
    }
}