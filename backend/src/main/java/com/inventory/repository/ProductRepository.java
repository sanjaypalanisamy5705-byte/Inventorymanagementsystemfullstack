package com.inventory.repository;

import com.inventory.model.Product;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import java.util.List;

public interface ProductRepository extends JpaRepository<Product, Long> {

    Page<Product> findByIsActiveTrue(Pageable pageable);

    @Query("""
        SELECT p FROM Product p
        WHERE p.isActive = true
          AND (:search IS NULL OR LOWER(p.productName) LIKE LOWER(CONCAT('%',:search,'%'))
               OR LOWER(p.category) LIKE LOWER(CONCAT('%',:search,'%'))
               OR LOWER(p.supplier) LIKE LOWER(CONCAT('%',:search,'%')))
          AND (:category IS NULL OR p.category = :category)
        """)
    Page<Product> searchProducts(@Param("search") String search,
                                  @Param("category") String category,
                                  Pageable pageable);

    @Query("SELECT p FROM Product p WHERE p.isActive = true AND p.quantity <= p.lowStockThreshold")
    List<Product> findLowStockProducts();

    @Query("SELECT COUNT(p) FROM Product p WHERE p.isActive = true AND p.quantity <= p.lowStockThreshold")
    long countLowStockProducts();

    @Query("SELECT COUNT(p) FROM Product p WHERE p.isActive = true")
    long countActiveProducts();

    @Query("SELECT DISTINCT p.category FROM Product p WHERE p.isActive = true ORDER BY p.category")
    List<String> findDistinctCategories();

    @Query("SELECT SUM(p.price * p.quantity) FROM Product p WHERE p.isActive = true")
    java.math.BigDecimal getTotalInventoryValue();
}
