package com.shopping.controller;

import com.shopping.entity.*;
import com.shopping.repository.*;
import lombok.RequiredArgsConstructor;
import org.springframework.http.*;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/reviews")
@RequiredArgsConstructor
public class ReviewController {

    private final ReviewRepository reviewRepo;
    private final ProductRepository productRepo;
    private final UserRepository userRepo;

    // GET /api/reviews/product/1
    @GetMapping("/product/{productId}")
    public ResponseEntity<?> getReviews(@PathVariable Long productId) {
        return ResponseEntity.ok(reviewRepo.findByProductId(productId));
    }

    // POST /api/reviews/product/1
    @PostMapping("/product/{productId}")
    public ResponseEntity<?> addReview(@PathVariable Long productId,
                                        @RequestParam Integer rating,
                                        @RequestParam(required = false) String comment,
                                        @AuthenticationPrincipal UserDetails userDetails) {
        User user = userRepo.findByEmail(userDetails.getUsername()).orElseThrow();

        if (reviewRepo.existsByProductIdAndUserId(productId, user.getId())) {
            return ResponseEntity.badRequest().body("You have already reviewed this product");
        }

        Product product = productRepo.findById(productId).orElseThrow();

        Review review = Review.builder()
                .product(product)
                .user(user)
                .rating(rating)
                .comment(comment)
                .build();
        reviewRepo.save(review);

        // Recalculate product rating
        double avgRating = reviewRepo.findByProductId(productId)
                .stream().mapToInt(Review::getRating).average().orElse(0.0);
        product.setRating(Math.round(avgRating * 10.0) / 10.0);
        product.setReviewCount(product.getReviewCount() + 1);
        productRepo.save(product);

        return ResponseEntity.status(HttpStatus.CREATED).body(review);
    }

    // DELETE /api/reviews/{id}
    @DeleteMapping("/{id}")
    public ResponseEntity<?> deleteReview(@PathVariable Long id,
                                           @AuthenticationPrincipal UserDetails userDetails) {
        return reviewRepo.findById(id)
                .filter(r -> r.getUser().getEmail().equals(userDetails.getUsername()))
                .map(r -> {
                    reviewRepo.delete(r);
                    return ResponseEntity.ok("Review deleted");
                })
                .orElse(ResponseEntity.notFound().build());
    }
}
