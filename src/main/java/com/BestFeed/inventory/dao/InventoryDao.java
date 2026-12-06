package com.BestFeed.inventory.dao;

import com.BestFeed.inventory.entity.Inventory;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import java.util.List;

public interface InventoryDao extends JpaRepository<Inventory,Integer> {


    // Boxes of one item that still have stock, earliest expiry first (no-expiry last)
    @Query("SELECT i FROM Inventory i " +
           "WHERE i.item.id = :itemId AND i.quantity > 0 " +
           "ORDER BY CASE WHEN i.expiryDate IS NULL THEN 1 ELSE 0 END, i.expiryDate ASC")
    List<Inventory> findAvailableFefo(@Param("itemId") Integer itemId);

    // Total stock of one item
    @Query("SELECT COALESCE(SUM(i.quantity), 0) FROM Inventory i WHERE i.item.id = :itemId")
    Integer totalForItem(@Param("itemId") Integer itemId);

    
}
