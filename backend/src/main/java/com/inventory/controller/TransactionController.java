package com.inventory.controller;

import com.inventory.model.Transaction;
import com.inventory.repository.TransactionRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.PageRequest;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/transactions")
@RequiredArgsConstructor
public class TransactionController {

    private final TransactionRepository txRepo;

    @GetMapping
    public ResponseEntity<?> getAll(
            @RequestParam(defaultValue = "0")  int page,
            @RequestParam(defaultValue = "20") int size) {
        return ResponseEntity.ok(txRepo.findAllByOrderByTransactionDateDesc(PageRequest.of(page, size)));
    }

    @GetMapping("/recent")
    public ResponseEntity<List<Transaction>> getRecent(
            @RequestParam(defaultValue = "10") int limit) {
        return ResponseEntity.ok(txRepo.findRecent(PageRequest.of(0, limit)));
    }

    @GetMapping("/product/{productId}")
    public ResponseEntity<List<Transaction>> getByProduct(@PathVariable Long productId) {
        return ResponseEntity.ok(txRepo.findByProduct_ProductIdOrderByTransactionDateDesc(productId));
    }

    @PostMapping
    public ResponseEntity<?> create(@RequestBody Map<String, Object> body) {
        // Simplified direct transaction save — ProductService.updateProduct handles auto-transactions
        return ResponseEntity.ok(Map.of("message", "Use PUT /api/products/{id} for stock adjustments"));
    }
}
