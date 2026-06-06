package com.fitconnect.backend.controller;

import com.fitconnect.backend.model.Post;
import com.fitconnect.backend.repository.PostRepository;
import org.springframework.web.bind.annotation.*;

import java.util.Comparator;
import java.util.List;

@RestController
@RequestMapping("/api/feed")
@CrossOrigin(origins = "*")
public class ActivityFeedController {

    private final PostRepository postRepository;

    public ActivityFeedController(PostRepository postRepository) {
        this.postRepository = postRepository;
    }

    @GetMapping
    public List<Post> getActivityFeed() {
        return postRepository.findAll()
                .stream()
                .sorted(Comparator.comparing(Post::getCreatedAt).reversed())
                .toList();
    }

    @GetMapping("/user/{userId}")
    public List<Post> getUserFeed(@PathVariable String userId) {
        return postRepository.findByUserId(userId)
                .stream()
                .sorted(Comparator.comparing(Post::getCreatedAt).reversed())
                .toList();
    }
}