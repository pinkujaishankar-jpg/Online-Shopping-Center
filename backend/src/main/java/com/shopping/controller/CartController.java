package com.shopping.controller;

import com.shopping.dto.CartItemResponseDto;
import com.shopping.dto.CartResponseDto;
import com.shopping.entity.*;
import com.shopping.repository.*;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/cart")
@RequiredArgsConstructor
@Transactional
public class CartController {

    private final CartRepository cartRepo;
    private final ProductRepository productRepo;
    private final UserRepository userRepo;

    private Cart getOrCreateCart(UserDetails userDetails) {
        User user = userRepo.findByEmail(userDetails.getUsername()).orElseThrow();
        return cartRepo.findByUserId(user.getId())
                .orElseGet(() -> cartRepo.save(Cart.builder().user(user).build()));
    }

    private CartResponseDto toDto(Cart cart) {
        List<CartItemResponseDto> items = cart.getItems().stream()
                .map(i -> CartItemResponseDto.builder()
                        .id(i.getId())
                        .product(i.getProduct())
                        .quantity(i.getQuantity())
                        .build())
                .toList();
        return CartResponseDto.builder()
                .id(cart.getId())
                .items(items)
                .build();
    }

    @GetMapping
    public ResponseEntity<CartResponseDto> getCart(@AuthenticationPrincipal UserDetails userDetails) {
        return ResponseEntity.ok(toDto(getOrCreateCart(userDetails)));
    }

    @PostMapping("/add")
    public ResponseEntity<CartResponseDto> addItem(@AuthenticationPrincipal UserDetails userDetails,
                                                    @RequestParam Long productId,
                                                    @RequestParam(defaultValue = "1") int quantity) {
        Cart cart = getOrCreateCart(userDetails);
        Product product = productRepo.findById(productId).orElseThrow();

        cart.getItems().stream()
                .filter(i -> i.getProduct().getId().equals(productId))
                .findFirst()
                .ifPresentOrElse(
                        item -> item.setQuantity(item.getQuantity() + quantity),
                        () -> cart.getItems().add(
                                CartItem.builder().cart(cart).product(product).quantity(quantity).build())
                );
        return ResponseEntity.ok(toDto(cartRepo.save(cart)));
    }

    @PutMapping("/update")
    public ResponseEntity<CartResponseDto> updateItem(@AuthenticationPrincipal UserDetails userDetails,
                                                       @RequestParam Long productId,
                                                       @RequestParam int quantity) {
        Cart cart = getOrCreateCart(userDetails);
        if (quantity <= 0) {
            cart.getItems().removeIf(i -> i.getProduct().getId().equals(productId));
        } else {
            cart.getItems().stream()
                    .filter(i -> i.getProduct().getId().equals(productId))
                    .findFirst()
                    .ifPresent(i -> i.setQuantity(quantity));
        }
        return ResponseEntity.ok(toDto(cartRepo.save(cart)));
    }

    @DeleteMapping("/remove")
    public ResponseEntity<CartResponseDto> removeItem(@AuthenticationPrincipal UserDetails userDetails,
                                                       @RequestParam Long productId) {
        Cart cart = getOrCreateCart(userDetails);
        cart.getItems().removeIf(i -> i.getProduct().getId().equals(productId));
        return ResponseEntity.ok(toDto(cartRepo.save(cart)));
    }

    @DeleteMapping("/clear")
    public ResponseEntity<CartResponseDto> clearCart(@AuthenticationPrincipal UserDetails userDetails) {
        Cart cart = getOrCreateCart(userDetails);
        cart.getItems().clear();
        cartRepo.save(cart);
        return ResponseEntity.ok(toDto(cart));
    }
}
