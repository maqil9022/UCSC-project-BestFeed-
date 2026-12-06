package com.BestFeed.supplier.dao;

import com.BestFeed.supplier.entity.Supplier;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;


public interface SupplierDao extends JpaRepository<Supplier,Integer> {

    //    create query for get supplier by given company name
    @Query(value = "select e from Supplier e where e.companyname=?1")
    public Supplier getByCompanyname(String companyname);

    //    create query for get supplier by given company name
    @Query(value = "select e from Supplier e where e.contactpersonname=?1")
    public Supplier getByContactpersonname(String contactpersonname);

    //    create query for get supplier by given company name
    @Query(value = "select e from Supplier e where e.supplieremail=?1")
    public Supplier getBySupplieremail(String supplieremail);

    //    create query for get supplier by given company name
    @Query(value = "select e from Supplier e where e.suppliercontact=?1")
    public Supplier getBySuppliercontact(String suppliercontact);

    //    create query for get supplier by given company name
    @Query(value = "select e from Supplier e where e.companytelephone=?1")
    public Supplier getByCompanytelephone(Integer companytelephone);

    //    create query for get supplier by given company name
    @Query(value = "select e from Supplier e where e.bankname=?1")
    public Supplier getByBankname(String bankname);

    //    create query for get supplier by given company name
    @Query(value = "select e from Supplier e where e.bankaccountnumber=?1")
    public Supplier getByBankaccountnumber(Integer bankaccountnumber);

    //    create query for get supplier by given company name
    @Query(value = "select e from Supplier e where e.bankaccnameholder=?1")
    public Supplier getByBankaccnameholder(String bankaccnameholder);

    //    create query for get supplier by given company name
    @Query(value = "select e from Supplier e where e.bankbranch=?1")
    public Supplier getByBankbranch(String bankbranch);

    //    create query for get supplier by given company name
    @Query(value = "select e from Supplier e where e.businessregistrationnumber=?1")
    public Supplier getByBusinessregistrationnumber(Integer businessregistrationnumber);

}
