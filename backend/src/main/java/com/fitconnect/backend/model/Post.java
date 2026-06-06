package com.fitconnect.backend.model;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;
import org.springframework.data.annotation.Id;
import org.springframework.data.mongodb.core.mapping.Document;

import java.time.LocalDateTime;
import java.util.ArrayList;
import java.util.List;

@Document(collection = "posts")
@Data
@NoArgsConstructor
@AllArgsConstructor
public class Post {

    @Id
    private String id;

    private String userId;
    private String username;

    private String workoutTitle;
    private String workoutType;
    private String description;
    private int durationMinutes;
    private int caloriesBurned;

    private List<String> imageUrls = new ArrayList<>();
    private String videoUrl;

    private List<String> likedUserIds = new ArrayList<>();
    private List<Comment> comments = new ArrayList<>();

    private LocalDateTime createdAt;
}