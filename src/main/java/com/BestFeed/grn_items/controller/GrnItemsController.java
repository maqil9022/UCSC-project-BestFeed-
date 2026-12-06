package com.BestFeed.grn_items.controller;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.transaction.interceptor.TransactionAspectSupport;
import org.springframework.web.bind.annotation.*;

import com.BestFeed.grn_items.dao.GrnItemsDao;
import com.BestFeed.grn_items.entity.GrnItems;
import com.BestFeed.inventory.InventoryService;

import java.util.List;

@RestController
public class GrnItemsController {

    @Autowired
    private GrnItemsDao grnItemsDao;

    @Autowired
    private InventoryService inventoryService;

    // define get mapping for get all grn line items
    @GetMapping(value = "/grn_items/alldata", produces = "application/json")
    public List<GrnItems> getAllData() {
        return grnItemsDao.findAll();
    }

    // define get mapping for line items belonging to one grn
    @GetMapping(value = "/grn_items/byGrn/{grnId}", produces = "application/json")
    public List<GrnItems> getByGrn(@PathVariable("grnId") Integer grnId) {
        return grnItemsDao.findByGrnId(grnId);
    }

    // define post mapping for insert a grn line item
    @PostMapping(value = "/grn_items/insert")
    @Transactional
    public String saveLineItem(@RequestBody GrnItems lineItem) {
        try {
            GrnItems savedItem = grnItemsDao.save(lineItem);
            inventoryService.addStock(savedItem);
            return "ok";
        } catch (Exception exception) {
            TransactionAspectSupport.currentTransactionStatus().setRollbackOnly();
            return "insert not Completed : " + exception.getMessage();
        }
    }

    // define delete mapping for delete a single line item
    @DeleteMapping(value = "/grn_items/delete")
    public String deleteLineItem(@RequestBody GrnItems lineItem) {
        try {
            grnItemsDao.delete(lineItem);
            return "ok";
        } catch (Exception exception) {
            return "Delete not Completed : " + exception.getMessage();
        }
    }
}
