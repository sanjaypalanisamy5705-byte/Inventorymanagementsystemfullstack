package com.inventory.dto;

import com.inventory.model.Transaction;
import lombok.*;
import java.math.BigDecimal;
import java.time.LocalDateTime;

public class ProductDto {

    @Data @NoArgsConstructor @AllArgsConstructor @Builder
    public static class Request {
        private String productName;
        private String category;
        private Integer quantity;
        private BigDecimal price;
        private String supplier;
        private String sku;
        private Integer lowStockThreshold;
        private String description;
    }

    @Data @NoArgsConstructor @AllArgsConstructor @Builder
    public static class Response {
        private Long productId;
        private String productName;
        private String category;
        private Integer quantity;
        private BigDecimal price;
        private String supplier;
        private String sku;
        private Integer lowStockThreshold;
        private String description;
        private Boolean isActive;
        private Boolean isLowStock;
        private LocalDateTime createdDate;
        private LocalDateTime updatedAt;
    }

    @Data @NoArgsConstructor @AllArgsConstructor @Builder
    public static class PagedResponse {
        private java.util.List<Response> products;
        private int currentPage;
        private int totalPages;
        private long totalElements;
        private int pageSize;
    }
}

class TransactionDto {

    @Data @NoArgsConstructor @AllArgsConstructor @Builder
    public static class Request {
        private Long productId;
        private Integer quantity;
        private Transaction.TransactionType transactionType;
        private String referenceNote;
    }

    @Data @NoArgsConstructor @AllArgsConstructor @Builder
    public static class Response {
        private Long transactionId;
        private Long productId;
        private String productName;
        private Integer quantity;
        private Transaction.TransactionType transactionType;
        private String referenceNote;
        private LocalDateTime transactionDate;
    }
}
