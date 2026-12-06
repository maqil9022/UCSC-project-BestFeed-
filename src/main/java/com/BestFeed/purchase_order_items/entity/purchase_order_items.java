package com.BestFeed.purchase_order_items.entity;

import java.math.BigDecimal;

import com.BestFeed.PurchaseOrders.entity.PurchaseOrders;
import com.BestFeed.item.entity.Item;

import jakarta.persistence.*;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Entity
@Table(name = "purchase_order_items")

@Data
@NoArgsConstructor
@AllArgsConstructor
public class purchase_order_items {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Integer id;

    @ManyToOne
    @JoinColumn(name = "purchase_order_id", referencedColumnName = "id")
    private PurchaseOrders purchase_id;

    @ManyToOne
    @JoinColumn(name = "product_id", referencedColumnName = "id")
    private Item item_id;

    private Integer quantity;

}
