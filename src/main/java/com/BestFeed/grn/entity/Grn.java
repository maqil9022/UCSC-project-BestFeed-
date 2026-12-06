package com.BestFeed.grn.entity;


import com.BestFeed.PurchaseOrders.entity.PurchaseOrders;
import com.BestFeed.supplier.entity.Supplier;

import jakarta.persistence.*;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.math.BigDecimal;
import java.time.LocalDateTime;

@Entity //
@Table(name = "grns") //

@Data
@NoArgsConstructor
@AllArgsConstructor
public class Grn{

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Integer id;
    private String grn_number;

    @ManyToOne
    @JoinColumn(name = "supplier_id", referencedColumnName = "id")
    private Supplier supplier_id;

    @ManyToOne
    @JoinColumn(name = "purchase_order_id", referencedColumnName = "id")
    private PurchaseOrders purchase_order_id;

    private String payment_type;
    private BigDecimal items_subtotal;
    private BigDecimal extra_costs_total;
    private BigDecimal grand_total;
    private String note;
    private LocalDateTime created_at;
}
