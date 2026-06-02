package com.example.travelreview.service;

import java.util.List;

import org.springframework.stereotype.Service;
import org.springframework.util.StringUtils;

import com.example.travelreview.entity.Review;
import com.example.travelreview.repository.ReviewRepository;

@Service
public class ReviewService {

    private final ReviewRepository repository;

    public ReviewService(ReviewRepository repository) {
        this.repository = repository;
    }

    public List<Review> getAll() {
        return repository.findAllByOrderByCreatedAtDescIdDesc();
    }

    public Review create(Review message) {
        if (message == null) {
            throw new IllegalArgumentException("Data pesan tidak boleh kosong.");
        }
        if (!StringUtils.hasText(message.getName())) {
            throw new IllegalArgumentException("Nama wajib diisi.");
        }
        if (!StringUtils.hasText(message.getEmail())) {
            throw new IllegalArgumentException("Email wajib diisi.");
        }
        if (!StringUtils.hasText(message.getMessage())) {
            throw new IllegalArgumentException("Pesan wajib diisi.");
        }

        message.setId(null);
        return repository.save(message);
    }
    public Review likeMessage(Long id) {

    Review message = repository.findById(id)
            .orElseThrow(() ->
                    new RuntimeException("Message tidak ditemukan"));

    message.setLikes(message.getLikes() + 1);

    return repository.save(message);
    }

    public Review unlikeMessage(Long id) {

    Review message = repository.findById(id)
            .orElseThrow();

    if(message.getLikes() > 0) {
        message.setLikes(message.getLikes() - 1);
    }

    return repository.save(message);
}
}
