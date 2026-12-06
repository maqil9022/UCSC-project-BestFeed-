package com.BestFeed.purchase_order_items.controller;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import com.BestFeed.purchase_order_items.dao.PurchaseHasItemsDao;
import com.BestFeed.purchase_order_items.entity.purchase_order_items;

import java.util.List;

@RestController
public class PurchaseOrderItemsController {

    @Autowired
    private PurchaseHasItemsDao purchaseHasItemsDao;

    // define get mapping for get all purchase order line items
    @GetMapping(value = "/purchase_order_items/alldata", produces = "application/json")
    public List<purchase_order_items> getAllData(){
        return purchaseHasItemsDao.findAll();
    }

    // define get mapping for get line items belonging to one purchase order
    @GetMapping(value = "/purchase_order_items/byPurchase/{purchaseId}", produces = "application/json")
    public List<purchase_order_items> getByPurchase(@PathVariable("purchaseId") Integer purchaseId){
        return purchaseHasItemsDao.findByPurchaseId(purchaseId);
    }

    // define post mapping for insert a purchase order line item
    @PostMapping(value = "/purchase_order_items/insert")
    public String saveLineItem(@RequestBody purchase_order_items lineItem){
        try {
            purchaseHasItemsDao.save(lineItem);
            return "ok";
        } catch (Exception exception) {
            return "insert not Completed : " + exception.getMessage();
        }
    }

    // define delete mapping for delete a single line item
    @DeleteMapping(value = "/purchase_order_items/delete")
    public String deleteLineItem(@RequestBody purchase_order_items lineItem){
        try {
            purchaseHasItemsDao.delete(lineItem);
            return "ok";
        } catch (Exception exception) {
            return "Delete not Completed : " + exception.getMessage();
        }
    }
}