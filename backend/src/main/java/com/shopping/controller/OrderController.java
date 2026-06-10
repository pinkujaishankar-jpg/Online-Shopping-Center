package com.shopping.controller;

import com.shopping.entity.*;
import com.shopping.repository.*;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.*;
import org.springframework.http.*;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.web.bind.annotation.*;
import java.math.BigDecimal;
import java.util.List;

@RestController
@RequestMapping("/api/orders")
@RequiredArgsConstructor
public class OrderController {

    private final OrderRepository orderRepo;
    private final CartRepository cartRepo;
    private final UserRepository userRepo;
    private final AddressRepository addressRepo;

    // POST /api/orders/place?addressId=1
    @PostMapping("/place")
    public ResponseEntity<?> placeOrder(@AuthenticationPrincipal UserDetails userDetails,
                                         @RequestParam Long addressId,
                                         @RequestParam(defaultValue = "COD") String paymentMethod) {
        User user = userRepo.findByEmail(userDetails.getUsername()).orElseThrow();
        Cart cart = cartRepo.findByUserId(user.getId())
                .orElseThrow(() -> new RuntimeException("Cart is empty"));

        if (cart.getItems().isEmpty()) {
            return ResponseEntity.badRequest().body("Cart is empty");
        }

        Address address = addressRepo.findById(addressId).orElseThrow();

        // Build order from cart
        Order order = Order.builder()
                .user(user)
                .address(address)
                .paymentMethod(paymentMethod)
                .totalAmount(BigDecimal.ZERO)
                .build();

        List<OrderItem> items = cart.getItems().stream().map(ci ->
                OrderItem.builder()
                        .order(order)
                        .product(ci.getProduct())
                        .quantity(ci.getQuantity())
                        .price(ci.getProduct().getPrice())
                        .build()
        ).toList();

        BigDecimal total = items.stream()
                .map(i -> i.getPrice().multiply(BigDecimal.valueOf(i.getQuantity())))
                .reduce(BigDecimal.ZERO, BigDecimal::add);

        order.setItems(items);
        order.setTotalAmount(total);
        Order saved = orderRepo.save(order);

        // Clear cart
        cart.getItems().clear();
        cartRepo.save(cart);

        return ResponseEntity.status(HttpStatus.CREATED).body(saved);
    }

    // GET /api/orders/my
    @GetMapping("/my")
    public ResponseEntity<?> myOrders(@AuthenticationPrincipal UserDetails userDetails,
                                       @RequestParam(defaultValue = "0") int page,
                                       @RequestParam(defaultValue = "10") int size) {
        User user = userRepo.findByEmail(userDetails.getUsername()).orElseThrow();
        Pageable pageable = PageRequest.of(page, size);
        return ResponseEntity.ok(orderRepo.findByUserIdOrderByCreatedAtDesc(user.getId(), pageable));
    }

    // GET /api/orders/{id}
    @GetMapping("/{id}")
    public ResponseEntity<?> getOrder(@PathVariable Long id,
                                       @AuthenticationPrincipal UserDetails userDetails) {
        return orderRepo.findById(id)
                .filter(o -> o.getUser().getEmail().equals(userDetails.getUsername())
                        || userDetails.getAuthorities().stream()
                                .anyMatch(a -> a.getAuthority().equals("ROLE_ADMIN")))
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }

    // PUT /api/admin/orders/{id}/status  [ADMIN ONLY]
    @PutMapping("/admin/{id}/status")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<?> updateStatus(@PathVariable Long id,
                                           @RequestParam String status) {
        return orderRepo.findById(id).map(o -> {
            o.setStatus(status);
            return ResponseEntity.ok(orderRepo.save(o));
        }).orElse(ResponseEntity.notFound().build());
    }

    // GET /api/admin/orders  [ADMIN ONLY]
    @GetMapping("/admin/all")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<?> allOrders(@RequestParam(defaultValue = "0") int page,
                                        @RequestParam(defaultValue = "20") int size) {
        return ResponseEntity.ok(orderRepo.findAllByOrderByCreatedAtDesc(PageRequest.of(page, size)));
    }
}
