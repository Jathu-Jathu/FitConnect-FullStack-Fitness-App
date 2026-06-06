package com.fitconnect.backend.controller;

import com.fitconnect.backend.model.Goal;
import com.fitconnect.backend.service.GoalService;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/goals")
@CrossOrigin(origins = "*")
public class GoalController {

    private final GoalService goalService;

    public GoalController(GoalService goalService) {
        this.goalService = goalService;
    }

    @PostMapping
    public Goal createGoal(@RequestBody Goal goal) {
        return goalService.createGoal(goal);
    }

    @GetMapping
    public List<Goal> getAllGoals() {
        return goalService.getAllGoals();
    }

    @GetMapping("/user/{userId}")
    public List<Goal> getGoalsByUser(@PathVariable String userId) {
        return goalService.getGoalsByUser(userId);
    }

    @PutMapping("/{goalId}/progress/{currentValue}")
    public Goal updateProgress(
            @PathVariable String goalId,
            @PathVariable int currentValue
    ) {
        return goalService.updateProgress(goalId, currentValue);
    }

    @DeleteMapping("/{goalId}")
    public String deleteGoal(@PathVariable String goalId) {
        goalService.deleteGoal(goalId);
        return "Goal deleted successfully";
    }
}