package com.BestFeed.inventory;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import com.BestFeed.inventory.dao.InventoryDao;
import com.BestFeed.inventory.entity.Inventory;
import com.BestFeed.grn_items.entity.GrnItems;

import java.time.LocalDate;
import java.util.List;

@Service
public class InventoryService {

    @Autowired
    private InventoryDao inventoryDao;

    // Called once per GRN line when a delivery is received
    @Transactional
    public void addStock(GrnItems grnItem) {
        int bought = grnItem.getQuantity() == null ? 0 : grnItem.getQuantity();
        int free = grnItem.getFree_quantity() == null ? 0 : grnItem.getFree_quantity();

        Inventory inv = new Inventory();
        inv.setGrnItem(grnItem);
        inv.setItem(grnItem.getProduct_id()); // CHECK 1: your GrnItem getter for product_id
        inv.setQuantity(bought + free);
        inv.setExpiryDate(grnItem.getExpiry_date()); // CHECK 2: getter for expiry_date
        inv.setReceivedDate(LocalDate.now());
        inventoryDao.save(inv);
    }

    // Called later by Sales / usage
    @Transactional
    public void removeStock(Integer itemId, int needed) {
        List<Inventory> boxes = inventoryDao.findAvailableFefo(itemId);

        int total = 0;
        for (Inventory b : boxes)
            total += b.getQuantity();
        if (total < needed) {
            throw new RuntimeException("Not enough stock");
        }

        for (Inventory box : boxes) {
            if (needed == 0)
                break;
            int take = Math.min(box.getQuantity(), needed);
            box.setQuantity(box.getQuantity() - take);
            needed -= take;
            inventoryDao.save(box);
        }
    }

}
