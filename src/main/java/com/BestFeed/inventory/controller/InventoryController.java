package com.BestFeed.inventory.controller;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.servlet.ModelAndView;

import com.BestFeed.inventory.entity.Inventory;
import com.BestFeed.inventory.dao.InventoryDao;
import java.util.List;

@RestController
public class InventoryController {

    @Autowired // create instance form given interface
    private InventoryDao inventoryDao;

    // request mapping for inventory
    @RequestMapping(value = "/inventory")
    public ModelAndView inventoryUI() {
        ModelAndView inventoryView = new ModelAndView();
        inventoryView.setViewName("inventory.html");
        return inventoryView;
    }

    // define get mapping for get all inventory data[URL "/inventory/alldata"]
    @GetMapping(value = "/inventory/alldata", produces = "application/json")
    public List<Inventory> getAllData() {
        return inventoryDao.findAll();
    }

    // define post mapping for insert inventory record
    @PostMapping(value = "/inventory/insert")
    public String saveItem(@RequestBody Inventory inventory) {


        
        // need to check logged user privilage

        // need to check duplicate
        if (inventory.getId() != null && inventoryDao.existsById(inventory.getId())) {
            return "Inventory record already exists!";
        }

        // using try catch
        try {
            inventoryDao.save(inventory);
            // dependancies
            return "ok";
        } catch (Exception exception) {
            return "insert not Completed :" + exception.getMessage();
        }
    }

    // define delete mapping for delete inventory records
    @DeleteMapping(value = "inventory/delete")
    public String deleteItem(@RequestBody Inventory inventory) {
        // need to check log user privilage

        // need to check data existence
        Inventory extInventory = inventory.getId() != null
                ? inventoryDao.findById(inventory.getId()).orElse(null)
                : null;
        if (extInventory == null) {
            return "delete not Completed :Item not found";
        }
        // try to do opration
        try {
            // set auto generated value

            // do operation
            inventoryDao.delete(extInventory);

            // dependancies

            return "ok";
        } catch (Exception exception) {
            return "Delete not Completed" + exception.getMessage();
        }
    }

    @PutMapping(value = "/inventory/update")
    public String updateItem(@RequestBody Inventory inventory) {
        // need to check logged user privilage

        // need to check data existence
        Inventory extInventory = inventory.getId() != null
                ? inventoryDao.findById(inventory.getId()).orElse(null)
                : null;
        if (extInventory == null) {
            return "update not Completed :Inventory record not found";
        }
        // use try catch
        try {

            // set auto generated value
            // supplier.setUpdatedatetime(LocalDateTime.now());
            // opperation
            inventoryDao.save(inventory);
            // dependances

            return "ok";
        } catch (Exception exception) {
            return "update not Completed :" + exception.getMessage();
        }
    }

}
