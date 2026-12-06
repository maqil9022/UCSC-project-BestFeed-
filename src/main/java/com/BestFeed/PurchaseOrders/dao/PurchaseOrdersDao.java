package com.BestFeed.PurchaseOrders.dao;

import com.BestFeed.PurchaseOrders.entity.PurchaseOrders;
import com.BestFeed.supplier.entity.Supplier;


import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;


public interface PurchaseOrdersDao extends JpaRepository<PurchaseOrders,Integer> {

    //    create query for get purchase by givenpurchaseno
    @Query(value = "select e from PurchaseOrders e where e.po_number=?1")
    public PurchaseOrders getBypo_number(String po_number);

    //    create query for get Purchase by given itemSupplier
    @Query(value = "select e from PurchaseOrders e where e.supplier_id=?1")
    public PurchaseOrders getBysupplier_id(Supplier supplier_id);

    //    create query for get Purchase by given status
    @Query(value = "select e from PurchaseOrders e where e.status=?1")
    public PurchaseOrders getBystatus(String status);


    //    create query for get Purchase by given ordereddate
    @Query(value = "select e from PurchaseOrders e where e.created_at=?1")
    public PurchaseOrders getBycreated_at(String created_at);

    //    create query for get Purchase by given expecteddate
    @Query(value = "select e from PurchaseOrders e where e.expected_date=?1")
    public PurchaseOrders getByexpectedDate(String expected_date);

}
