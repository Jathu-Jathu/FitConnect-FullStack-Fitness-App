package com.fitconnect.backend.service;

import com.fitconnect.backend.model.WorkoutStreak;
import com.fitconnect.backend.repository.WorkoutStreakRepository;
import org.springframework.stereotype.Service;

import java.time.LocalDate;

@Service
public class WorkoutStreakService {

    private final WorkoutStreakRepository repository;

    public WorkoutStreakService(WorkoutStreakRepository repository) {
        this.repository = repository;
    }

    public WorkoutStreak markWorkoutDone(String userId, String username) {

        LocalDate today = LocalDate.now();

        WorkoutStreak streak = repository.findByUserId(userId)
                .orElse(new WorkoutStreak(null, userId, username, 0, 0, null));

        if (today.equals(streak.getLastWorkoutDate())) {
            return streak;
        }

        if (streak.getLastWorkoutDate() != null &&
                today.minusDays(1).equals(streak.getLastWorkoutDate())) {
            streak.setCurrentStreak(streak.getCurrentStreak() + 1);
        } else {
            streak.setCurrentStreak(1);
        }

        if (streak.getCurrentStreak() > streak.getLongestStreak()) {
            streak.setLongestStreak(streak.getCurrentStreak());
        }

        streak.setLastWorkoutDate(today);

        return repository.save(streak);
    }

    public WorkoutStreak getUserStreak(String userId) {
        return repository.findByUserId(userId)
                .orElse(new WorkoutStreak(null, userId, "", 0, 0, null));
    }
}