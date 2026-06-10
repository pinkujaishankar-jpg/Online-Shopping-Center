package com.shopping.config;

import com.shopping.entity.Category;
import com.shopping.entity.Product;
import com.shopping.repository.CategoryRepository;
import com.shopping.repository.ProductRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.boot.context.event.ApplicationReadyEvent;
import org.springframework.context.event.EventListener;
import org.springframework.stereotype.Component;
import org.springframework.transaction.annotation.Transactional;

import java.math.BigDecimal;
import java.util.List;
import java.util.Set;
import java.util.stream.Collectors;

@Component
@RequiredArgsConstructor
public class ProductDataSeeder {

    private final ProductRepository productRepo;
    private final CategoryRepository categoryRepo;

    private record SeedProduct(
            String name, String description, BigDecimal price, int stock,
            String brand, double rating, int reviewCount, String imageUrl) {}

    private static final List<SeedProduct> ELECTRONICS = List.of(
            new SeedProduct("Samsung Galaxy S23", "6.1-inch display, 50MP camera", bd(79999), 25, "Samsung",
                    4.5, 120, "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=400&h=300&fit=crop"),
            new SeedProduct("Apple iPhone 15", "6.1-inch, A16 chip, 48MP camera", bd(99999), 15, "Apple",
                    4.7, 200, "https://images.unsplash.com/photo-1592899677977-9c10ca588bbd?w=400&h=300&fit=crop"),
            new SeedProduct("Sony WH-1000XM5", "Industry-leading noise cancelling headphones", bd(29990), 30, "Sony",
                    4.6, 85, "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400&h=300&fit=crop"),
            new SeedProduct("MacBook Air M2", "13.6-inch Liquid Retina, 8GB RAM, 256GB SSD", bd(114900), 12, "Apple",
                    4.8, 150, "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=400&h=300&fit=crop"),
            new SeedProduct("Samsung 55\" Smart TV", "4K UHD, HDR, built-in streaming apps", bd(54999), 10, "Samsung",
                    4.4, 95, "https://images.unsplash.com/photo-1593359677879-a4bb92f829d1?w=400&h=300&fit=crop")
    );

    private static final List<SeedProduct> CLOTHING = List.of(
            new SeedProduct("Men Casual Shirt", "Cotton slim fit casual shirt", bd(999), 50, "Arrow",
                    4.2, 45, "https://images.unsplash.com/photo-1596755094514-f87e34085b2c?w=400&h=300&fit=crop"),
            new SeedProduct("Women Denim Jacket", "Stylish blue denim jacket with button closure, chest pockets, and a comfortable relaxed fit. Perfect for casual outings and layering.", bd(2499), 35, "Levis",
                    4.3, 62, "https://images.unsplash.com/photo-1541099649105-f69ad21f3246?w=400&h=300&fit=crop"),
            new SeedProduct("Running Sneakers", "Lightweight mesh, cushioned sole", bd(3999), 40, "Nike",
                    4.5, 110, "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=400&h=300&fit=crop"),
            new SeedProduct("Silk Saree", "Elegant handwoven pure silk saree with intricate border design. Includes matching blouse piece. Ideal for weddings, festivals, and celebrations.", bd(5999), 20, "FabIndia",
                    4.6, 38, "https://images.unsplash.com/photo-1601925260368-ae2f83cf8b7f?w=400&h=300&fit=crop"),
            new SeedProduct("Winter Hoodie", "Fleece-lined pullover hoodie", bd(1899), 45, "H&M",
                    4.1, 72, "https://images.unsplash.com/photo-1556821840-3a63f95609a7?w=400&h=300&fit=crop")
    );

    private static final List<SeedProduct> BOOKS = List.of(
            new SeedProduct("Clean Code", "By Robert C. Martin (Uncle Bob). A handbook of agile software craftsmanship covering clean functions, meaningful names, classes, and professional coding practices. Published by Prentice Hall.", bd(499), 30, "Prentice Hall",
                    4.8, 300, "https://images.unsplash.com/photo-1543002588-bfa74002ed7e?w=400&h=300&fit=crop"),
            new SeedProduct("Atomic Habits", "By James Clear — build good habits", bd(399), 55, "Penguin",
                    4.7, 420, "https://images.unsplash.com/photo-1544947950-fa07a98d237f?w=400&h=300&fit=crop"),
            new SeedProduct("The Psychology of Money", "By Morgan Housel — timeless lessons on wealth", bd(350), 40, "Harriman House",
                    4.6, 280, "https://images.unsplash.com/photo-1495446815901-a7297e633e8d?w=400&h=300&fit=crop"),
            new SeedProduct("Sapiens", "By Yuval Noah Harari — a brief history of humankind", bd(450), 35, "Vintage",
                    4.5, 510, "https://images.unsplash.com/photo-1512820790801-4152794da337?w=400&h=300&fit=crop"),
            new SeedProduct("The Alchemist", "By Paulo Coelho — inspirational fable", bd(299), 60, "HarperOne",
                    4.4, 390, "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=300&fit=crop")
    );

    private static final List<SeedProduct> HOME_KITCHEN = List.of(
            new SeedProduct("Instant Pot Duo", "7-in-1 electric pressure cooker, 6 quart", bd(8999), 25, "Instant Pot",
                    4.6, 180, "https://images.unsplash.com/photo-1585515320310-259814833e62?w=400&h=300&fit=crop"),
            new SeedProduct("Espresso Coffee Maker", "15-bar pump, milk frother included", bd(12999), 18, "Breville",
                    4.5, 95, "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=400&h=300&fit=crop"),
            new SeedProduct("Cotton Bed Sheet Set", "King size, 300 thread count, 4-piece", bd(2499), 30, "Spaces",
                    4.3, 65, "https://images.unsplash.com/photo-1631049307264-da0ec9d70304?w=400&h=300&fit=crop"),
            new SeedProduct("Non-Stick Cookware Set", "5-piece induction-compatible set", bd(3499), 22, "Prestige",
                    4.4, 88, "https://images.unsplash.com/photo-1556909212-d5b604d0f90c?w=400&h=300&fit=crop"),
            new SeedProduct("LED Table Lamp", "Adjustable warm white desk lamp", bd(1299), 40, "Philips",
                    4.2, 54, "https://images.unsplash.com/photo-1507473885765-e6ed057f782c?w=400&h=300&fit=crop")
    );

    @EventListener(ApplicationReadyEvent.class)
    @Transactional
    public void seedProducts() {
        seedCategory("Electronics", ELECTRONICS);
        seedCategory("Clothing", CLOTHING);
        seedCategory("Books", BOOKS);
        seedCategory("Home & Kitchen", HOME_KITCHEN);
    }

    private void seedCategory(String categoryName, List<SeedProduct> seeds) {
        Category category = categoryRepo.findAll().stream()
                .filter(c -> categoryName.equalsIgnoreCase(c.getName()))
                .findFirst()
                .orElse(null);
        if (category == null) return;

        Set<String> allowedNames = seeds.stream().map(SeedProduct::name).collect(Collectors.toSet());

        for (SeedProduct seed : seeds) {
            Product product = productRepo.findByName(seed.name()).orElseGet(() ->
                    Product.builder().name(seed.name()).build());
            product.setDescription(seed.description());
            product.setPrice(seed.price());
            product.setStock(seed.stock());
            product.setImageUrl(seed.imageUrl());
            product.setCategory(category);
            product.setBrand(seed.brand());
            product.setRating(seed.rating());
            product.setReviewCount(seed.reviewCount());
            product.setActive(true);
            productRepo.save(product);
        }

        productRepo.findByCategoryId(category.getId()).stream()
                .filter(p -> !allowedNames.contains(p.getName()))
                .forEach(p -> {
                    p.setActive(false);
                    productRepo.save(p);
                });
    }

    private static BigDecimal bd(int value) {
        return BigDecimal.valueOf(value);
    }
}
