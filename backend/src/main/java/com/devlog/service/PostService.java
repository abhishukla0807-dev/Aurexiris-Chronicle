package com.devlog.service;

import com.devlog.dto.PostRequest;
import com.devlog.model.Post;
import com.devlog.repository.PostRepository;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDate;
import java.util.List;
import java.util.Optional;
import java.util.UUID;

@Service
public class PostService {

    private final PostRepository postRepository;

    public PostService(PostRepository postRepository) {
        this.postRepository = postRepository;
    }

    public List<Post> getAllPosts() {
        return postRepository.findAllByOrderByDateDesc();
    }

    public Optional<Post> getPostBySlug(String slug) {
        return postRepository.findBySlug(slug);
    }

    public Post createPost(PostRequest request) {
        Post post = new Post();
        post.setId(generateId());
        post.setTitle(request.getTitle());
        post.setSlug(request.getSlug());
        post.setDate(LocalDate.now().toString());
        post.setTopic(request.getTopic());
        post.setTags(request.getTags());
        post.setExcerpt(request.getExcerpt());
        post.setContent(request.getContent());
        post.setReadTime(request.getReadTime());
        post.setThumbnail(request.getThumbnail());
        post.setViews(0);
        post.setLikes(0);
        return postRepository.save(post);
    }

    public Post updatePost(String id, PostRequest request) {
        Post post = postRepository.findById(id).orElseThrow(() -> new RuntimeException("Post not found"));
        post.setTitle(request.getTitle());
        post.setSlug(request.getSlug());
        post.setTopic(request.getTopic());
        post.setTags(request.getTags());
        post.setExcerpt(request.getExcerpt());
        post.setContent(request.getContent());
        post.setReadTime(request.getReadTime());
        post.setThumbnail(request.getThumbnail());
        return postRepository.save(post);
    }

    public void deletePost(String id) {
        postRepository.deleteById(id);
    }

    @Transactional
    public void likePost(String id) {
        postRepository.incrementLikes(id);
    }

    private String generateId() {
        return UUID.randomUUID().toString().substring(0, 9);
    }
}
