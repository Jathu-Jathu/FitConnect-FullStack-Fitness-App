package com.fitconnect.backend.model;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;
import org.springframework.data.annotation.Id;
import org.springframework.data.mongodb.core.mapping.Document;

import java.time.LocalDate;

@Document(collection = "workout_streaks")
@Data
@NoArgsConstructor
@AllArgsConstructor
public class WorkoutStreak {

    @Id
    private String id;

    private String userId;
    private String username;

    private int currentStreak;
    private int longestStreak;

    private LocalDate lastWorkoutDate;
}