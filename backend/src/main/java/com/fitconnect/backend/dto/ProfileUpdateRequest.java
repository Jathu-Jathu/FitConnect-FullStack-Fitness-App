package com.fitconnect.backend.dto;

import lombok.Data;

@Data
public class ProfileUpdateRequest {

    private String bio;
    private String profileImage;
    private Integer age;
    private Double height;
    private Double weight;
    private String fitnessLevel;
    private String location;
}