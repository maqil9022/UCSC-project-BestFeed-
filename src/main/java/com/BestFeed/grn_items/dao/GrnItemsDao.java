package com.BestFeed.grn_items.dao;

import jakarta.transaction.Transactional;

import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Modifying;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import com.BestFeed.grn_items.entity.GrnItems;

@Repository
public interface GrnItemsDao extends JpaRepository<GrnItems, Integer> {

    // Fetch all line items belonging to a specific GRN
    @Query("select g from GrnItems g where g.grn_id.id = :grnId")
    List<GrnItems> findByGrnId(@Param("grnId") Integer grnId);

    // Delete all line items linked to a specific GRN
    @Modifying
    @Transactional
    @Query("delete from GrnItems g where g.grn_id.id = :grnId")
    void deleteByGrnId(@Param("grnId") Integer grnId);
}
