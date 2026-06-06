package com.fitconnect.backend.repository;

import com.fitconnect.backend.model.WorkoutStreak;
import org.springframework.data.mongodb.repository.MongoRepository;

import java.util.Optional;

public interface WorkoutStreakRepository extends MongoRepository<WorkoutStreak, String> {

    Optional<WorkoutStreak> findByUserId(String userId);
}