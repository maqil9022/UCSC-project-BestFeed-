package com.BestFeed.grn_extra_costs.controller;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import com.BestFeed.grn_extra_costs.dao.GrnExtraCostsDao;
import com.BestFeed.grn_extra_costs.entity.GrnExtraCosts;

import java.util.List;

@RestController
public class GrnExtraCostsController {

    @Autowired
    private GrnExtraCostsDao grnExtraCostsDao;

    // define get mapping for get all grn extra costs
    @GetMapping(value = "/grn_extra_costs/alldata", produces = "application/json")
    public List<GrnExtraCosts> getAllData() {
        return grnExtraCostsDao.findAll();
    }

    // define get mapping for extra costs belonging to one grn
    @GetMapping(value = "/grn_extra_costs/byGrn/{grnId}", produces = "application/json")
    public List<GrnExtraCosts> getByGrn(@PathVariable("grnId") Integer grnId) {
        return grnExtraCostsDao.findByGrnId(grnId);
    }

    // define post mapping for insert a grn extra cost
    @PostMapping(value = "/grn_extra_costs/insert")
    public String saveExtraCost(@RequestBody GrnExtraCosts extraCost) {
        try {
            grnExtraCostsDao.save(extraCost);
            return "ok";
        } catch (Exception exception) {
            return "insert not Completed : " + exception.getMessage();
        }
    }

    // define delete mapping for delete a single extra cost
    @DeleteMapping(value = "/grn_extra_costs/delete")
    public String deleteExtraCost(@RequestBody GrnExtraCosts extraCost) {
        try {
            grnExtraCostsDao.delete(extraCost);
            return "ok";
        } catch (Exception exception) {
            return "Delete not Completed : " + exception.getMessage();
        }
    }
}
