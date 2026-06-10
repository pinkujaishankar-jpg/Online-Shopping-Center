package com.shopping.dto;

import com.shopping.entity.Product;
import lombok.*;

@Data @Builder @NoArgsConstructor @AllArgsConstructor
public class CartItemResponseDto {
    private Long id;
    private Product product;
    private Integer quantity;
}
