package com.fitconnect.backend.controller;

import com.fitconnect.backend.dto.AuthResponse;
import com.fitconnect.backend.dto.LoginRequest;
import com.fitconnect.backend.model.User;
import com.fitconnect.backend.service.UserService;
import org.springframework.web.bind.annotation.*;
import com.fitconnect.backend.dto.ProfileUpdateRequest;

import java.util.List;

@RestController
@RequestMapping("/api/users")
@CrossOrigin(origins = "*")
public class UserController {

    private final UserService userService;

    public UserController(UserService userService) {
        this.userService = userService;
    }

    @PostMapping("/register")
    public User registerUser(@RequestBody User user) {
        return userService.registerUser(user);
    }

    @PostMapping("/login")
    public AuthResponse loginUser(@RequestBody LoginRequest loginRequest) {
        return userService.loginUser(loginRequest);
    }

    @GetMapping
    public List<User> getAllUsers() {
        return userService.getAllUsers();
    }

    @PutMapping("/{currentUserId}/follow/{targetUserId}")
    public User followUser(
            @PathVariable String currentUserId,
            @PathVariable String targetUserId) {
        return userService.followUser(currentUserId, targetUserId);
    }

    @PutMapping("/{currentUserId}/unfollow/{targetUserId}")
    public User unfollowUser(
            @PathVariable String currentUserId,
            @PathVariable String targetUserId) {
        return userService.unfollowUser(currentUserId, targetUserId);
    }

    @PutMapping("/{userId}/profile")
    public User updateProfile(
            @PathVariable String userId,
            @RequestBody ProfileUpdateRequest request) {
        return userService.updateProfile(userId, request);
    }
}