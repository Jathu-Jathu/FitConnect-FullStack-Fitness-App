package com.fitconnect.backend.service;

import com.fitconnect.backend.model.Comment;
import com.fitconnect.backend.model.Post;
import com.fitconnect.backend.repository.PostRepository;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;
import java.util.List;

@Service
public class PostService {

    private final PostRepository postRepository;

    public PostService(PostRepository postRepository) {
        this.postRepository = postRepository;
    }

    public Post createPost(Post post) {
        post.setCreatedAt(LocalDateTime.now());
        return postRepository.save(post);
    }

    public List<Post> getAllPosts() {
        return postRepository.findAll();
    }

    public List<Post> getPostsByUser(String userId) {
        return postRepository.findByUserId(userId);
    }

    public Post updatePost(String postId, Post updatedPost) {
        Post existingPost = postRepository.findById(postId)
                .orElseThrow(() -> new RuntimeException("Post not found"));

        if (!existingPost.getUserId().equals(updatedPost.getUserId())) {
            throw new RuntimeException("You can only edit your own post");
        }

        existingPost.setWorkoutTitle(updatedPost.getWorkoutTitle());
        existingPost.setWorkoutType(updatedPost.getWorkoutType());
        existingPost.setDescription(updatedPost.getDescription());
        existingPost.setDurationMinutes(updatedPost.getDurationMinutes());
        existingPost.setCaloriesBurned(updatedPost.getCaloriesBurned());
        existingPost.setImageUrls(updatedPost.getImageUrls());
        existingPost.setVideoUrl(updatedPost.getVideoUrl());

        return postRepository.save(existingPost);
    }

    public Post likePost(String postId, String userId) {
        Post post = postRepository.findById(postId)
                .orElseThrow(() -> new RuntimeException("Post not found"));

        if (post.getLikedUserIds().contains(userId)) {
            post.getLikedUserIds().remove(userId);
        } else {
            post.getLikedUserIds().add(userId);
        }

        return postRepository.save(post);
    }

    public Post addComment(String postId, Comment comment) {
        Post post = postRepository.findById(postId)
                .orElseThrow(() -> new RuntimeException("Post not found"));

        comment.setCreatedAt(LocalDateTime.now());
        post.getComments().add(comment);

        return postRepository.save(post);
    }

    public void deletePost(String postId, String userId) {
        Post existingPost = postRepository.findById(postId)
                .orElseThrow(() -> new RuntimeException("Post not found"));

        if (!existingPost.getUserId().equals(userId)) {
            throw new RuntimeException("You can only delete your own post");
        }

        postRepository.delete(existingPost);
    }
}