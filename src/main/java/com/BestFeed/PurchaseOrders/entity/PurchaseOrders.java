package com.BestFeed.PurchaseOrders.entity;

import jakarta.persistence.*;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.time.LocalDate;
import java.time.LocalDateTime;
import com.BestFeed.supplier.entity.Supplier;

@Entity //
@Table(name = "purchase_orders")

@Data
@NoArgsConstructor
@AllArgsConstructor
public class PurchaseOrders{
    @Id//pk
    @GeneratedValue(strategy = GenerationType.IDENTITY)//AI
    private Integer id ;
    
    private String po_number;

    @ManyToOne
    @JoinColumn(name = "supplier_id", referencedColumnName = "id")
    private Supplier supplier_id;

    private String status ;//pending,completed,cancelled

    private LocalDateTime created_at ;
    private LocalDate expected_date ;


}
