package com.shopping.dto;

import lombok.*;
import java.util.List;

@Data @Builder @NoArgsConstructor @AllArgsConstructor
public class CartResponseDto {
    private Long id;
    private List<CartItemResponseDto> items;
}
