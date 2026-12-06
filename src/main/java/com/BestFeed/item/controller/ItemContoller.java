package com.BestFeed.item.controller;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.servlet.ModelAndView;

import com.BestFeed.item.dao.ItemDao;
import com.BestFeed.item.entity.Item;
import java.util.List;

@RestController
public class ItemContoller {

    @Autowired // create instance form given interface
    private ItemDao itemDao;

    // request mapping for items
    @RequestMapping(value = "/item")
    public ModelAndView itemUI() {
        ModelAndView itemView = new ModelAndView();
        itemView.setViewName("items.html");
        return itemView;
    }

    // define get mapping for get all item data[URL "/item/alldata"]
    @GetMapping(value = "/item/alldata", produces = "application/json")
    public List<Item> getAllData() {
        return itemDao.findAll();
    }

    // define post mapping for insert item record
    @PostMapping(value = "/item/insert")
    public String saveItem(@RequestBody Item item) {
        // need to check logged user privilage

        // need to check duplicate

        // checking for name
        Item empByname = itemDao.getByName(item.getName());
        if (empByname != null) {
            return "Item Name already exist!";
        }

        // using try catch
        try {
            itemDao.save(item);
            // dependancies
            return "ok";
        } catch (Exception exception) {
            return "insert not Completed :" + exception.getMessage();
        }
    }

    // define delete mapping for delete employee records
    @DeleteMapping(value = "item/delete")
    public String deleteItem(@RequestBody Item item) {
        // need to check log user privilage

        // need to check data existence
        Item extItem = itemDao.getReferenceById(item.getId());
        if (extItem == null) {
            return "delete not Completed :Item not found";
        }
        // try to do opration
        try {
            // set auto generated value

            // do operation
            itemDao.delete(item);

            // dependancies

            return "ok";
        } catch (Exception exception) {
            return "Delete not Completed" + exception.getMessage();
        }
    }

    @PutMapping(value = "/item/update")
    public String updateItem(@RequestBody Item item) {
        // need to check logged user privilage

        // need to check data existence
        Item extItem = itemDao.getReferenceById(item.getId());
        if (extItem == null) {
            return "update not Completed :Supplier not found";
        }

        // need to check duplicate
        Item empByName= itemDao.getByName(item.getName());
        if (empByName != null && !empByName.getId().equals(extItem.getId())) {
            return "update not completed  \n Company name already exist!";
        }
        // use try catch
        try {

            // set auto generated value
            // supplier.setUpdatedatetime(LocalDateTime.now());
            // opperation
            itemDao.save(item);
            // dependances

            return "ok";
        } catch (Exception exception) {
            return "update not Completed :" + exception.getMessage();
        }
    }

}
