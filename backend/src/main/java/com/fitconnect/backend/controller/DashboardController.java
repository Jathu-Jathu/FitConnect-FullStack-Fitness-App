package com.fitconnect.backend.controller;

import com.fitconnect.backend.dto.DashboardStats;
import com.fitconnect.backend.service.DashboardService;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/dashboard")
@CrossOrigin(origins = "*")
public class DashboardController {

    private final DashboardService dashboardService;

    public DashboardController(DashboardService dashboardService) {
        this.dashboardService = dashboardService;
    }

    @GetMapping("/{userId}")
    public DashboardStats getDashboard(
            @PathVariable String userId
    ) {
        return dashboardService.getStats(userId);
    }
}