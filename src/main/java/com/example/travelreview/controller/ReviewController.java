package com.example.travelreview.controller;

import com.example.travelreview.entity.Review;
import com.example.travelreview.service.ReviewService;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/reviews")
public class ReviewController {

    private final ReviewService service;

    public ReviewController(ReviewService service) {
        this.service = service;
    }

    @GetMapping
    public List<Review> getMessages() {
        return service.getAll();
    }

    @PostMapping
    public ResponseEntity<?> createMessage(@RequestBody Review message) {
        try {
            Review saved = service.create(message);
            return ResponseEntity.status(HttpStatus.CREATED).body(saved);
        } catch (IllegalArgumentException ex) {
            return ResponseEntity.badRequest().body(Map.of("error", ex.getMessage()));
        }
    }

    @PutMapping("/{id}/like")
    public ResponseEntity<?> likeMessage(@PathVariable Long id) {
        return ResponseEntity.ok(service.likeMessage(id));
    }

    @PutMapping("/{id}/unlike")
    public ResponseEntity<?> unlikeMessage(@PathVariable Long id) {
    return ResponseEntity.ok(service.unlikeMessage(id));
}
}
