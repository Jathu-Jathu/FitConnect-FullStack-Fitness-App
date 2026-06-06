package com.fitconnect.backend.repository;

import com.fitconnect.backend.model.Goal;
import org.springframework.data.mongodb.repository.MongoRepository;

import java.util.List;

public interface GoalRepository extends MongoRepository<Goal, String> {

    List<Goal> findByUserId(String userId);
}