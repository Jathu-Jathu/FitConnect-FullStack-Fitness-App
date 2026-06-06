package com.fitconnect.backend.model;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;
import org.springframework.data.annotation.Id;
import org.springframework.data.mongodb.core.mapping.Document;

import java.time.LocalDate;

@Document(collection = "goals")
@Data
@NoArgsConstructor
@AllArgsConstructor
public class Goal {

    @Id
    private String id;

    private String userId;
    private String username;

    private String title;
    private String description;

    private int targetValue;
    private int currentValue;

    private String unit;

    private LocalDate startDate;
    private LocalDate targetDate;

    private String status;
}