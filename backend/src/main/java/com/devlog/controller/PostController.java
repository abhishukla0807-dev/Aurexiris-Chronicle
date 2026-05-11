package com.devlog.controller;

import com.devlog.dto.PostRequest;
import com.devlog.model.Post;
import com.devlog.service.AuthService;
import com.devlog.service.PostService;
import jakarta.servlet.http.HttpServletRequest;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;
import java.util.Optional;

@RestController
@RequestMapping("/api/posts")
public class PostController {

    private final PostService postService;
    private final AuthService authService;

    public PostController(PostService postService, AuthService authService) {
        this.postService = postService;
        this.authService = authService;
    }

    @GetMapping
    public ResponseEntity<List<Post>> getAllPosts() {
        return ResponseEntity.ok(postService.getAllPosts());
    }

    @GetMapping("/{slug}")
    public ResponseEntity<?> getPostBySlug(@PathVariable String slug) {
        Optional<Post> post = postService.getPostBySlug(slug);
        if (post.isPresent()) {
            return ResponseEntity.ok(post.get());
        }
        return ResponseEntity.status(HttpStatus.NOT_FOUND)
                .body(Map.of("error", "Post not found"));
    }

    @PostMapping
    public ResponseEntity<?> createPost(
            @RequestBody PostRequest request,
            HttpServletRequest httpRequest
    ) {
        if (!authService.isAdmin(httpRequest)) {
            return ResponseEntity.status(HttpStatus.FORBIDDEN)
                    .body(Map.of("error", "Unauthorized: Only the portfolio owner can perform this action."));
        }

        try {
            Post post = postService.createPost(request);
            return ResponseEntity.status(HttpStatus.CREATED)
                    .body(Map.of(
                        "id", post.getId(),
                        "title", post.getTitle(),
                        "slug", post.getSlug(),
                        "date", post.getDate()
                    ));
        } catch (Exception e) {
            return ResponseEntity.badRequest()
                    .body(Map.of("error", e.getMessage()));
        }
    }

    @PutMapping("/{id}")
    public ResponseEntity<?> updatePost(
            @PathVariable String id,
            @RequestBody PostRequest request,
            HttpServletRequest httpRequest
    ) {
        if (!authService.isAdmin(httpRequest)) {
            return ResponseEntity.status(HttpStatus.FORBIDDEN)
                    .body(Map.of("error", "Unauthorized: Only the portfolio owner can perform this action."));
        }
        try {
            Post post = postService.updatePost(id, request);
            return ResponseEntity.ok(Map.of("id", post.getId(), "title", post.getTitle()));
        } catch (Exception e) {
            return ResponseEntity.badRequest().body(Map.of("error", e.getMessage()));
        }
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<?> deletePost(
            @PathVariable String id,
            HttpServletRequest httpRequest
    ) {
        if (!authService.isAdmin(httpRequest)) {
            return ResponseEntity.status(HttpStatus.FORBIDDEN)
                    .body(Map.of("error", "Unauthorized: Only the portfolio owner can perform this action."));
        }
        try {
            postService.deletePost(id);
            return ResponseEntity.ok(Map.of("success", true));
        } catch (Exception e) {
            return ResponseEntity.badRequest().body(Map.of("error", e.getMessage()));
        }
    }

    @PostMapping("/{id}/like")
    public ResponseEntity<Map<String, Boolean>> likePost(@PathVariable String id) {
        postService.likePost(id);
        return ResponseEntity.ok(Map.of("success", true));
    }
}
