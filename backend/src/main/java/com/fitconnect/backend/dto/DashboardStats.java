package com.fitconnect.backend.dto;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class DashboardStats {

    private long totalUsers;
    private long totalPosts;
    private long totalGoals;

    private int totalFollowers;
    private int totalFollowing;
}