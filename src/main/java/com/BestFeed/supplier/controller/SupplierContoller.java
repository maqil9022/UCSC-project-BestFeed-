package com.BestFeed.supplier.controller;

import com.BestFeed.supplier.dao.SupplierDao;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.servlet.ModelAndView;

import com.BestFeed.supplier.entity.Supplier;

import java.time.LocalDateTime;
import java.util.List;

@RestController
public class SupplierContoller {

    @Autowired // create instance form given interface
    private SupplierDao supplierDao;

    // request mapping for supplier
    @RequestMapping(value = "/supplier")
    public ModelAndView supplierUI() {
        ModelAndView supplierView = new ModelAndView();
        supplierView.setViewName("supplier.html");
        return supplierView;
    }

    // define get mapping for get all supplier data[URL "/supplier/alldata"]
    @GetMapping(value = "/supplier/alldata", produces = "application/json")
    public List<Supplier> getAllData() {
        return supplierDao.findAll();
    }

    @GetMapping(value = "/supplier/companyname", produces = "application/json")
    public List<Supplier> getCompanyname() {
        // Returns full objects or custom projection with companyname
        return supplierDao.findAll();
    }

    // define post mapping for insert supplier record
    @PostMapping(value = "/supplier/insert")
    public String saveSupplier(@RequestBody Supplier supplier) {
        // need to check logged user privilage

        // need to check duplicate
        Supplier empByCompanyname = supplierDao.getByCompanyname(supplier.getCompanyname());
        if (empByCompanyname != null) {
            return "Company Name already exist!";
        }
        // checking for nic
        Supplier empByContactpersonname = supplierDao.getByContactpersonname(supplier.getContactpersonname());
        if (empByContactpersonname != null) {
            return "Contact person name already exist!";
        }

        Supplier empBySupplieremail = supplierDao.getBySupplieremail(supplier.getSupplieremail());
        if (empBySupplieremail != null) {
            return "Email already exist!";
        }

        Supplier empBySuppliercontact = supplierDao.getBySuppliercontact(supplier.getSuppliercontact());
        if (empBySuppliercontact != null) {
            return "Contact number already exist!";
        }

        Supplier empByCompanytelephone = supplierDao.getByCompanytelephone(supplier.getCompanytelephone());
        if (empByCompanytelephone != null) {
            return "Company telephone already exist!";
        }

        Supplier empByBankaccountnumber = supplierDao.getByBankaccountnumber(supplier.getBankaccountnumber());
        if (empByBankaccountnumber != null) {
            return "Address already exist!";
        }

        Supplier empByBankaccnameholder = supplierDao.getByBankaccnameholder(supplier.getBankaccnameholder());
        if (empByBankaccnameholder != null) {
            return "Address already exist!";
        }

        // using try catch
        try {
            supplierDao.save(supplier);
            // dependancies
            return "ok";
        } catch (Exception exception) {
            return "insert not Completed :" + exception.getMessage();
        }
    }

    // define delete mapping for delete employee records
    @DeleteMapping(value = "supplier/delete")
    public String deleteSupplier(@RequestBody Supplier supplier) {
        // need to check log user privilage

        // need to check data existence
        Supplier extSupplier = supplierDao.getReferenceById(supplier.getId());
        if (extSupplier == null) {
            return "delete not Completed :Supplier not found";
        }
        // try to do opration
        try {
            // set auto generated value

            // do operation
            supplierDao.delete(supplier);
            // dependancies

            return "ok";
        } catch (Exception exception) {
            return "Delete not Completed" + exception.getMessage();
        }
    }

    @PutMapping(value = "/supplier/update")
    public String updateSupplier(@RequestBody Supplier supplier) {
        // need to check logged user privilage

        // need to check data existence
        Supplier extSupplier = supplierDao.getReferenceById(supplier.getId());
        if (extSupplier == null) {
            return "update not Completed :Supplier not found";
        }

        // need to check duplicate
        Supplier empByCompanyname = supplierDao.getByCompanyname(supplier.getCompanyname());
        if (empByCompanyname != null && empByCompanyname.getId() != extSupplier.getId()) {
            return "update not completed  \n Company name already exist!";
        }
        Supplier empByContactpersonname = supplierDao.getByContactpersonname(supplier.getContactpersonname());
        if (empByContactpersonname != null && empByContactpersonname.getId() != extSupplier.getId()) {
            return "update not completed  \n Contact person name already exist!";
        }
        Supplier empBySupplieremail = supplierDao.getBySupplieremail(supplier.getSupplieremail());
        if (empBySupplieremail != null && empBySupplieremail.getId() != extSupplier.getId()) {
            return "update not completed  \n Email already exist!";
        }
        Supplier empBySuppliercontact = supplierDao.getBySuppliercontact(supplier.getSuppliercontact());
        if (empBySuppliercontact != null && empBySuppliercontact.getId() != extSupplier.getId()) {
            return "update not completed  \n Supplier contact already exist!";
        }
        Supplier empByCompanytelephone = supplierDao.getByCompanytelephone(supplier.getCompanytelephone());
        if (empByCompanytelephone != null && empByCompanytelephone.getId() != extSupplier.getId()) {
            return "update not completed  \n Company telephone already exist!";
        }
        Supplier empByBankaccountnumber = supplierDao.getByBankaccountnumber(supplier.getBankaccountnumber());
        if (empByBankaccountnumber != null && empByBankaccountnumber.getId() != extSupplier.getId()) {
            return "update not completed  \n Bank account number already exist!";
        }
        Supplier empByBankaccnameholder = supplierDao.getByBankaccnameholder(supplier.getBankaccnameholder());
        if (empByBankaccnameholder != null && empByBankaccnameholder.getId() != extSupplier.getId()) {
            return "update not completed  \n Bank account name holder already exist!";
        }

        // use try catch
        try {

            // set auto generated value
            // supplier.setUpdatedatetime(LocalDateTime.now());
            // opperation
            supplierDao.save(supplier);
            // dependances

            return "ok";
        } catch (Exception exception) {
            return "update not Completed :" + exception.getMessage();
        }
    }

}
