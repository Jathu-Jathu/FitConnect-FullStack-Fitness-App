package com.fitconnect.backend.service;

import com.fitconnect.backend.dto.DashboardStats;
import com.fitconnect.backend.model.User;
import com.fitconnect.backend.repository.GoalRepository;
import com.fitconnect.backend.repository.PostRepository;
import com.fitconnect.backend.repository.UserRepository;
import org.springframework.stereotype.Service;

@Service
public class DashboardService {

    private final UserRepository userRepository;
    private final PostRepository postRepository;
    private final GoalRepository goalRepository;

    public DashboardService(
            UserRepository userRepository,
            PostRepository postRepository,
            GoalRepository goalRepository
    ) {
        this.userRepository = userRepository;
        this.postRepository = postRepository;
        this.goalRepository = goalRepository;
    }

    public DashboardStats getStats(String userId) {

        User user = userRepository.findById(userId)
                .orElseThrow(() -> new RuntimeException("User not found"));

        return new DashboardStats(
                userRepository.count(),
                postRepository.count(),
                goalRepository.count(),
                user.getFollowersCount(),
                user.getFollowingCount()
        );
    }
}