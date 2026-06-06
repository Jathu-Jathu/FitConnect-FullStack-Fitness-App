package com.fitconnect.backend.controller;

import com.fitconnect.backend.model.Comment;
import com.fitconnect.backend.model.Post;
import com.fitconnect.backend.service.PostService;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/posts")
@CrossOrigin(origins = "*")
public class PostController {

    private final PostService postService;

    public PostController(PostService postService) {
        this.postService = postService;
    }

    @PostMapping
    public Post createPost(@RequestBody Post post) {
        return postService.createPost(post);
    }

    @GetMapping
    public List<Post> getAllPosts() {
        return postService.getAllPosts();
    }

    @GetMapping("/user/{userId}")
    public List<Post> getPostsByUser(@PathVariable String userId) {
        return postService.getPostsByUser(userId);
    }

    @PutMapping("/{postId}")
    public Post updatePost(
            @PathVariable String postId,
            @RequestBody Post post
    ) {
        return postService.updatePost(postId, post);
    }

    @PutMapping("/{postId}/like/{userId}")
    public Post likePost(
            @PathVariable String postId,
            @PathVariable String userId
    ) {
        return postService.likePost(postId, userId);
    }

    @PostMapping("/{postId}/comment")
    public Post addComment(
            @PathVariable String postId,
            @RequestBody Comment comment
    ) {
        return postService.addComment(postId, comment);
    }

    @DeleteMapping("/{postId}/user/{userId}")
    public String deletePost(
            @PathVariable String postId,
            @PathVariable String userId
    ) {
        postService.deletePost(postId, userId);
        return "Post deleted successfully";
    }
}