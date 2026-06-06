package com.fitconnect.backend.model;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;
import org.springframework.data.annotation.Id;
import org.springframework.data.mongodb.core.mapping.Document;

import java.util.ArrayList;
import java.util.List;

@Document(collection = "users")
@Data
@NoArgsConstructor
@AllArgsConstructor
public class User {

    @Id
    private String id;

    private String username;

    private String email;

    private String password;

    private String bio;

    private String profileImage;

    private Integer age;

    private Double height;

    private Double weight;

    private String fitnessLevel;

    private String location;

    private int followersCount;

    private int followingCount;

    private List<String> followers = new ArrayList<>();

    private List<String> following = new ArrayList<>();
}