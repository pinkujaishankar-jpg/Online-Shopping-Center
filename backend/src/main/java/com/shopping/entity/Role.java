package com.shopping.entity;

import jakarta.persistence.*;
import lombok.*;

// ── ROLE ────────────────────────────────────────
@Entity @Table(name = "roles")
@Data @NoArgsConstructor @AllArgsConstructor
public class Role {
    @Id @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Integer id;
    private String name;
}
