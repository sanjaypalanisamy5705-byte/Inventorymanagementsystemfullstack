package com.inventory.service;

import com.inventory.dto.ProductDto;
import com.inventory.model.*;
import com.inventory.repository.*;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.*;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.Map;

@Service
@RequiredArgsConstructor
public class ProductService {

    private final ProductRepository productRepo;
    private final TransactionRepository txRepo;

    public ProductDto.PagedResponse getProducts(int page, int size, String sort,
                                                 String search, String category) {
        Pageable pageable = PageRequest.of(page, size,
                Sort.by(Sort.Direction.DESC, sort.equals("name") ? "productName" : sort));
        Page<Product> result = productRepo.searchProducts(search, category, pageable);
        List<ProductDto.Response> dtos = result.getContent().stream().map(this::toResponse).toList();
        return ProductDto.PagedResponse.builder()
                .products(dtos).currentPage(page)
                .totalPages(result.getTotalPages()).totalElements(result.getTotalElements())
                .pageSize(size).build();
    }

    public ProductDto.Response getById(Long id) {
        return toResponse(productRepo.findById(id).orElseThrow());
    }

    @Transactional
    public ProductDto.Response createProduct(ProductDto.Request req) {
        Product product = Product.builder()
                .productName(req.getProductName()).category(req.getCategory())
                .quantity(req.getQuantity()).price(req.getPrice())
                .supplier(req.getSupplier()).sku(req.getSku())
                .lowStockThreshold(req.getLowStockThreshold() != null ? req.getLowStockThreshold() : 10)
                .description(req.getDescription()).build();
        Product saved = productRepo.save(product);
        if (req.getQuantity() > 0) {
            txRepo.save(Transaction.builder().product(saved)
                    .quantity(req.getQuantity()).transactionType(Transaction.TransactionType.IN)
                    .referenceNote("Initial stock on product creation").build());
        }
        return toResponse(saved);
    }

    @Transactional
    public ProductDto.Response updateProduct(Long id, ProductDto.Request req) {
        Product product = productRepo.findById(id).orElseThrow();
        int oldQty = product.getQuantity();
        product.setProductName(req.getProductName()); product.setCategory(req.getCategory());
        product.setQuantity(req.getQuantity());       product.setPrice(req.getPrice());
        product.setSupplier(req.getSupplier());       product.setSku(req.getSku());
        if (req.getLowStockThreshold() != null) product.setLowStockThreshold(req.getLowStockThreshold());
        product.setDescription(req.getDescription());
        Product saved = productRepo.save(product);
        int diff = req.getQuantity() - oldQty;
        if (diff != 0) {
            txRepo.save(Transaction.builder().product(saved).quantity(Math.abs(diff))
                    .transactionType(diff > 0 ? Transaction.TransactionType.IN : Transaction.TransactionType.OUT)
                    .referenceNote("Stock adjustment via product update").build());
        }
        return toResponse(saved);
    }

    @Transactional
    public void deleteProduct(Long id) {
        Product p = productRepo.findById(id).orElseThrow();
        p.setIsActive(false);
        productRepo.save(p);
    }

    public List<ProductDto.Response> getLowStockProducts() {
        return productRepo.findLowStockProducts().stream().map(this::toResponse).toList();
    }

    public Map<String, Object> getDashboardStats() {
        return Map.of(
                "totalProducts",      productRepo.countActiveProducts(),
                "lowStockCount",      productRepo.countLowStockProducts(),
                "totalInventoryValue",productRepo.getTotalInventoryValue(),
                "todayTransactions",  txRepo.countTodayTransactions(),
                "categories",         productRepo.findDistinctCategories()
        );
    }

    public List<String> getCategories() { return productRepo.findDistinctCategories(); }

    private ProductDto.Response toResponse(Product p) {
        return ProductDto.Response.builder()
                .productId(p.getProductId()).productName(p.getProductName())
                .category(p.getCategory()).quantity(p.getQuantity()).price(p.getPrice())
                .supplier(p.getSupplier()).sku(p.getSku())
                .lowStockThreshold(p.getLowStockThreshold())
                .description(p.getDescription()).isActive(p.getIsActive())
                .isLowStock(p.getQuantity() <= p.getLowStockThreshold())
                .createdDate(p.getCreatedDate()).updatedAt(p.getUpdatedAt()).build();
    }
}
