package com.shopping.controller;

import com.shopping.entity.*;
import com.shopping.repository.*;
import lombok.RequiredArgsConstructor;
import org.springframework.http.*;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
@RequestMapping("/api/addresses")
@RequiredArgsConstructor
public class AddressController {

    private final AddressRepository addressRepo;
    private final UserRepository userRepo;

    // GET /api/addresses
    @GetMapping
    public ResponseEntity<List<Address>> getAll(@AuthenticationPrincipal UserDetails userDetails) {
        User user = userRepo.findByEmail(userDetails.getUsername()).orElseThrow();
        return ResponseEntity.ok(addressRepo.findByUserId(user.getId()));
    }

    // POST /api/addresses
    @PostMapping
    public ResponseEntity<Address> create(@RequestBody Address address,
                                           @AuthenticationPrincipal UserDetails userDetails) {
        User user = userRepo.findByEmail(userDetails.getUsername()).orElseThrow();
        address.setUser(user);
        return ResponseEntity.status(HttpStatus.CREATED).body(addressRepo.save(address));
    }

    // DELETE /api/addresses/{id}
    @DeleteMapping("/{id}")
    public ResponseEntity<?> delete(@PathVariable Long id,
                                     @AuthenticationPrincipal UserDetails userDetails) {
        return addressRepo.findById(id)
                .filter(a -> a.getUser().getEmail().equals(userDetails.getUsername()))
                .map(a -> { addressRepo.delete(a); return ResponseEntity.ok("Deleted"); })
                .orElse(ResponseEntity.notFound().build());
    }
}
