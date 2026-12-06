package com.BestFeed.grn_extra_costs.dao;

import jakarta.transaction.Transactional;

import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Modifying;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import com.BestFeed.grn_extra_costs.entity.GrnExtraCosts;

@Repository
public interface GrnExtraCostsDao extends JpaRepository<GrnExtraCosts, Integer> {

    // Fetch all extra costs belonging to a specific GRN
    @Query("select g from GrnExtraCosts g where g.grn_id.id = :grnId")
    List<GrnExtraCosts> findByGrnId(@Param("grnId") Integer grnId);

    // Delete all extra costs linked to a specific GRN
    @Modifying
    @Transactional
    @Query("delete from GrnExtraCosts g where g.grn_id.id = :grnId")
    void deleteByGrnId(@Param("grnId") Integer grnId);
}
