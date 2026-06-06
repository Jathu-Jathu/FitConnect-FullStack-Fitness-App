package com.fitconnect.backend.service;

import com.fitconnect.backend.dto.AuthResponse;
import com.fitconnect.backend.dto.LoginRequest;
import com.fitconnect.backend.dto.ProfileUpdateRequest;
import com.fitconnect.backend.model.User;
import com.fitconnect.backend.repository.UserRepository;
import com.fitconnect.backend.security.JwtUtil;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class UserService {

    private final UserRepository userRepository;
    private final PasswordEncoder passwordEncoder;
    private final JwtUtil jwtUtil;

    public UserService(
            UserRepository userRepository,
            PasswordEncoder passwordEncoder,
            JwtUtil jwtUtil) {
        this.userRepository = userRepository;
        this.passwordEncoder = passwordEncoder;
        this.jwtUtil = jwtUtil;
    }

    public User registerUser(User user) {

        if (userRepository.findByEmail(user.getEmail()).isPresent()) {
            throw new RuntimeException("Email already exists");
        }

        user.setPassword(passwordEncoder.encode(user.getPassword()));
        user.setBio("");
        user.setProfileImage("");
        user.setFollowersCount(0);
        user.setFollowingCount(0);
        user.setAge(0);
        user.setHeight(0.0);
        user.setWeight(0.0);
        user.setFitnessLevel("");
        user.setLocation("");

        return userRepository.save(user);
    }

    public AuthResponse loginUser(LoginRequest loginRequest) {

        User user = userRepository.findByEmail(loginRequest.getEmail())
                .orElseThrow(() -> new RuntimeException("Invalid email or password"));

        boolean passwordMatch = passwordEncoder.matches(
                loginRequest.getPassword(),
                user.getPassword());

        if (!passwordMatch) {
            throw new RuntimeException("Invalid email or password");
        }

        String token = jwtUtil.generateToken(user.getEmail(), user.getId());

        return new AuthResponse(token, user);
    }

    public List<User> getAllUsers() {
        return userRepository.findAll();
    }

    public User followUser(String currentUserId, String targetUserId) {

        if (currentUserId.equals(targetUserId)) {
            throw new RuntimeException("You cannot follow yourself");
        }

        User currentUser = userRepository.findById(currentUserId)
                .orElseThrow(() -> new RuntimeException("Current user not found"));

        User targetUser = userRepository.findById(targetUserId)
                .orElseThrow(() -> new RuntimeException("Target user not found"));

        if (!currentUser.getFollowing().contains(targetUserId)) {
            currentUser.getFollowing().add(targetUserId);
            targetUser.getFollowers().add(currentUserId);
        }

        currentUser.setFollowingCount(currentUser.getFollowing().size());
        targetUser.setFollowersCount(targetUser.getFollowers().size());

        userRepository.save(targetUser);
        return userRepository.save(currentUser);
    }

    public User unfollowUser(String currentUserId, String targetUserId) {

        User currentUser = userRepository.findById(currentUserId)
                .orElseThrow(() -> new RuntimeException("Current user not found"));

        User targetUser = userRepository.findById(targetUserId)
                .orElseThrow(() -> new RuntimeException("Target user not found"));

        currentUser.getFollowing().remove(targetUserId);
        targetUser.getFollowers().remove(currentUserId);

        currentUser.setFollowingCount(currentUser.getFollowing().size());
        targetUser.setFollowersCount(targetUser.getFollowers().size());

        userRepository.save(targetUser);
        return userRepository.save(currentUser);
    }

    public User updateProfile(
            String userId,
            ProfileUpdateRequest request) {

        User user = userRepository.findById(userId)
                .orElseThrow(() -> new RuntimeException("User not found"));

        user.setBio(request.getBio());
        user.setProfileImage(request.getProfileImage());
        user.setAge(request.getAge());
        user.setHeight(request.getHeight());
        user.setWeight(request.getWeight());
        user.setFitnessLevel(request.getFitnessLevel());
        user.setLocation(request.getLocation());

        return userRepository.save(user);
    }
}