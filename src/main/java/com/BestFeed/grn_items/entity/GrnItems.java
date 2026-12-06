package com.BestFeed.grn_items.entity;

import java.math.BigDecimal;
import java.time.LocalDate;

import com.BestFeed.grn.entity.Grn;
import com.BestFeed.item.entity.Item;

import jakarta.persistence.*;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Entity
@Table(name = "grn_items")

@Data
@NoArgsConstructor
@AllArgsConstructor
public class GrnItems {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Integer id;

    @ManyToOne
    @JoinColumn(name = "grn_id", referencedColumnName = "id")
    private Grn grn_id;

    @ManyToOne
    @JoinColumn(name = "product_id", referencedColumnName = "id")
    private Item product_id;

    private Integer quantity;
    private Integer free_quantity;
    private BigDecimal cost_per_unit;
    private BigDecimal subtotal;
    private BigDecimal selling_price;
    private LocalDate expiry_date;
}
