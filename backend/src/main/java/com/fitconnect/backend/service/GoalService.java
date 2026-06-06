package com.fitconnect.backend.service;

import com.fitconnect.backend.model.Goal;
import com.fitconnect.backend.repository.GoalRepository;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class GoalService {

    private final GoalRepository goalRepository;

    public GoalService(GoalRepository goalRepository) {
        this.goalRepository = goalRepository;
    }

    public Goal createGoal(Goal goal) {
        return goalRepository.save(goal);
    }

    public List<Goal> getAllGoals() {
        return goalRepository.findAll();
    }

    public List<Goal> getGoalsByUser(String userId) {
        return goalRepository.findByUserId(userId);
    }

    public Goal updateProgress(String goalId, int currentValue) {

        Goal goal = goalRepository.findById(goalId)
                .orElseThrow(() -> new RuntimeException("Goal not found"));

        goal.setCurrentValue(currentValue);

        if (currentValue >= goal.getTargetValue()) {
            goal.setStatus("Completed");
        } else {
            goal.setStatus("In Progress");
        }

        return goalRepository.save(goal);
    }

    public void deleteGoal(String goalId) {
        goalRepository.deleteById(goalId);
    }
}