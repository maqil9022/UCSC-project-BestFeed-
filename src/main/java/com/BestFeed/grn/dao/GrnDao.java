package com.BestFeed.grn.dao;

import com.BestFeed.grn.entity.Grn;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

@Repository
public interface GrnDao extends JpaRepository<Grn, Integer> {

    // create query for get grn by given grn number (used for duplicate checking)
    @Query(value = "select g from Grn g where g.grn_number = :grnNumber")
    public Grn getByGrnNumber(@Param("grnNumber") String grnNumber);

}
