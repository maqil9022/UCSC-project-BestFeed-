package com.BestFeed.purchase_order_items.dao;

import jakarta.transaction.Transactional;

import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Modifying;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import com.BestFeed.purchase_order_items.entity.purchase_order_items;

@Repository
public interface PurchaseHasItemsDao extends JpaRepository<purchase_order_items, Integer> {

    // 1. Fetch all items associated with a specific Purchase Order ID
    @Query("select p from purchase_order_items p where p.purchase_id.id = :purchaseId")
    List<purchase_order_items> findByPurchaseId(@Param("purchaseId") Integer purchaseId);

    // 2. Fetch all purchase occurrences for a specific Item ID
    @Query("select p from purchase_order_items p where p.item_id.id = :itemId")
    List<purchase_order_items> findByItemId(@Param("itemId") Integer itemId);

    // 3. Delete all line items linked to a specific Purchase Order
    @Modifying
    @Transactional
    @Query("delete from purchase_order_items p where p.purchase_id.id = :purchaseId")
    void deleteByPurchaseId(@Param("purchaseId") Integer purchaseId);
}