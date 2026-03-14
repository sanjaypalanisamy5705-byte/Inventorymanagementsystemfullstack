package com.inventory.repository;

import com.inventory.model.Transaction;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import java.util.List;

public interface TransactionRepository extends JpaRepository<Transaction, Long> {

    List<Transaction> findByProduct_ProductIdOrderByTransactionDateDesc(Long productId);

    Page<Transaction> findAllByOrderByTransactionDateDesc(Pageable pageable);

    @Query("SELECT t FROM Transaction t ORDER BY t.transactionDate DESC")
    List<Transaction> findRecent(Pageable pageable);

    @Query("SELECT COUNT(t) FROM Transaction t WHERE DATE(t.transactionDate) = CURRENT_DATE")
    long countTodayTransactions();
}
