CREATE DATABASE IF NOT EXISTS travel_review_db;
USE travel_review_db;

DROP TABLE IF EXISTS reviews;

CREATE TABLE reviews (
    review_id BIGINT AUTO_INCREMENT PRIMARY KEY,
    visitor_name VARCHAR(100) NOT NULL,
    city VARCHAR(100) NOT NULL,
    destination VARCHAR(100) NOT NULL,
    rating INT NOT NULL CHECK (rating BETWEEN 1 AND 5),
    review_text TEXT NOT NULL,
    visit_date DATE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

INSERT INTO reviews
(visitor_name, city, destination, rating, review_text, visit_date)
VALUES
('Andi', 'Bandung', 'Pantai Pangandaran', 5,
 'Pemandangannya sangat bagus dan pantainya bersih.',
 '2026-05-15'),

('Budi', 'Jakarta', 'Malioboro', 4,
 'Banyak kuliner dan oleh-oleh menarik.',
 '2026-05-20'),

('Citra', 'Semarang', 'Candi Borobudur', 5,
 'Tempat wisata bersejarah yang wajib dikunjungi.',
 '2026-05-25');