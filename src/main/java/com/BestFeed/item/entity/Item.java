package com.BestFeed.item.entity;


import jakarta.persistence.*;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Entity //
@Table(name = "item") //

@Data
@NoArgsConstructor
@AllArgsConstructor
public class Item{

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Integer id;
    private String category;
    private String name;
    private String reorderpoint;
    private String reorderquantity;
}
