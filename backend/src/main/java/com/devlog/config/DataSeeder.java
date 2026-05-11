package com.devlog.config;

import com.devlog.model.Certification;
import com.devlog.model.Post;
import com.devlog.model.Project;
import com.devlog.repository.CertificationRepository;
import com.devlog.repository.PostRepository;
import com.devlog.repository.ProjectRepository;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.boot.CommandLineRunner;
import org.springframework.stereotype.Component;

import java.util.List;

/**
 * Seeds initial data into the database if tables are empty.
 * Exactly mirrors the seedData() function from the original server.ts.
 */
// @Component
public class DataSeeder implements CommandLineRunner {

    private static final Logger log = LoggerFactory.getLogger(DataSeeder.class);

    private final ProjectRepository projectRepository;
    private final PostRepository postRepository;

    public DataSeeder(ProjectRepository projectRepository, PostRepository postRepository) {
        this.projectRepository = projectRepository;
        this.postRepository = postRepository;
    }

    @Override
    public void run(String... args) {
        seedProjects();
        seedPosts();
    }

    private void seedProjects() {
        if (projectRepository.count() > 0) return;

        log.info("Seeding initial projects...");

        Project p1 = new Project();
        p1.setId("1");
        p1.setName("AlgoViz Java");
        p1.setDescription("A comprehensive visualization tool for common data structures and algorithms built with Java Swing and AWT.");
        p1.setTechStack(List.of("Java", "Swing", "Algorithms"));
        p1.setTopic("DSA");
        p1.setStatus("completed");
        p1.setGithubUrl("https://github.com/abhishek/algoviz-java");
        p1.setLiveUrl(null);
        p1.setFeatured(true);
        p1.setStartDate("2026-01-15");

        Project p2 = new Project();
        p2.setId("2");
        p2.setName("MicroKernel Sim");
        p2.setDescription("A simulation of a microkernel-based operating system scheduler, demonstrating process management and IPC.");
        p2.setTechStack(List.of("C++", "Operating Systems", "Simulation"));
        p2.setTopic("OS");
        p2.setStatus("in-progress");
        p2.setGithubUrl("https://github.com/abhishek/microkernel-sim");
        p2.setLiveUrl(null);
        p2.setFeatured(true);
        p2.setStartDate("2026-02-01");

        Project p3 = new Project();
        p3.setId("3");
        p3.setName("RAG-Chat-AI");
        p3.setDescription("A Retrieval-Augmented Generation chatbot that answers questions based on a provided knowledge base using LLMs.");
        p3.setTechStack(List.of("Python", "LangChain", "OpenAI", "Pinecone"));
        p3.setTopic("AI/ML");
        p3.setStatus("completed");
        p3.setGithubUrl("https://github.com/abhishek/rag-chat-ai");
        p3.setLiveUrl("https://rag-chat-demo.vercel.app");
        p3.setFeatured(true);
        p3.setStartDate("2026-01-20");

        projectRepository.saveAll(List.of(p1, p2, p3));
        log.info("Seeded {} projects.", 3);
    }

    private void seedPosts() {
        if (postRepository.count() > 0) return;

        log.info("Seeding initial posts...");

        Post post1 = new Post();
        post1.setId("p1");
        post1.setTitle("Mastering Big-O Notation");
        post1.setSlug("mastering-big-o");
        post1.setDate("2026-05-01");
        post1.setTopic("DSA");
        post1.setTags(List.of("Algorithms", "Basics", "Complexity"));
        post1.setExcerpt("A deep dive into time and space complexity, and why it matters for every engineer.");
        post1.setContent("# Mastering Big-O Notation\n\nUnderstanding complexity is the first step to writing efficient code. In this post, we explore O(1), O(n), O(log n), and more.\n\n## Why Big-O?\nIt gives us a common language to talk about performance without referring to specific hardware.");
        post1.setReadTime("5 min");
        post1.setThumbnail("https://images.unsplash.com/photo-1516116216624-53e697fedbea?q=80&w=2128&auto=format&fit=crop");
        post1.setViews(120);
        post1.setLikes(45);

        Post post2 = new Post();
        post2.setId("p2");
        post2.setTitle("Java Stream API: A Practical Guide");
        post2.setSlug("java-stream-api-guide");
        post2.setDate("2026-05-05");
        post2.setTopic("Java");
        post2.setTags(List.of("Java", "Functional Programming", "Streams"));
        post2.setExcerpt("How to use streams to write cleaner, more expressive Java code.");
        post2.setContent("# Java Stream API\n\nStreams help you process data in a declarative way. Learn how to map, filter, and reduce your way to better code.");
        post2.setReadTime("8 min");
        post2.setThumbnail("https://images.unsplash.com/photo-1517694712202-14dd9538aa97?q=80&w=2070&auto=format&fit=crop");
        post2.setViews(85);
        post2.setLikes(32);

        Post post3 = new Post();
        post3.setId("p3");
        post3.setTitle("Understanding Transformers in AI");
        post3.setSlug("understanding-transformers");
        post3.setDate("2026-05-08");
        post3.setTopic("AI/ML");
        post3.setTags(List.of("AI", "NLP", "Transformers"));
        post3.setExcerpt("From Attention Is All You Need to modern LLMs like GPT-4.");
        post3.setContent("# Understanding Transformers\n\nThe transformer architecture changed AI forever. We break down the encoder, decoder, and attention mechanism.");
        post3.setReadTime("12 min");
        post3.setThumbnail("https://images.unsplash.com/photo-1677442136019-21780ecad995?q=80&w=2070&auto=format&fit=crop");
        post3.setViews(210);
        post3.setLikes(89);

        postRepository.saveAll(List.of(post1, post2, post3));
        log.info("Seeded {} posts.", 3);
    }
}
