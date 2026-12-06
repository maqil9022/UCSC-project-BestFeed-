package com.BestFeed.inventory.entity;

import com.BestFeed.grn_items.entity.GrnItems;
import com.BestFeed.item.entity.Item;

import jakarta.persistence.*;   // use javax.persistence.* if your other entities do
import java.time.LocalDate;

@Entity
@Table(name = "inventory")
public class Inventory {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Integer id;

    @ManyToOne
    @JoinColumn(name = "grn_item_id")
    private GrnItems grnItem;

    @ManyToOne
    @JoinColumn(name = "item_id")
    private Item item;

    private Integer quantity;

    @Column(name = "expiry_date")
    private LocalDate expiryDate;

    @Column(name = "received_date")
    private LocalDate receivedDate;

    public Integer getId() { return id; }
    public void setId(Integer id) { this.id = id; }

    public GrnItems getGrnItem() { return grnItem; }
    public void setGrnItem(GrnItems grnItem) { this.grnItem = grnItem; }

    public Item getItem() { return item; }
    public void setItem(Item item) { this.item = item; }

    public Integer getQuantity() { return quantity; }
    public void setQuantity(Integer quantity) { this.quantity = quantity; }

    public LocalDate getExpiryDate() { return expiryDate; }
    public void setExpiryDate(LocalDate expiryDate) { this.expiryDate = expiryDate; }

    public LocalDate getReceivedDate() { return receivedDate; }
    public void setReceivedDate(LocalDate receivedDate) { this.receivedDate = receivedDate; }
}