package com.BestFeed.grn_extra_costs.entity;

import java.math.BigDecimal;

import com.BestFeed.grn.entity.Grn;

import jakarta.persistence.*;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Entity
@Table(name = "grn_extra_costs")

@Data
@NoArgsConstructor
@AllArgsConstructor
public class GrnExtraCosts {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Integer id;

    @ManyToOne
    @JoinColumn(name = "grn_id", referencedColumnName = "id")
    private Grn grn_id;

    private String cost_name;
    private BigDecimal amount;
}
