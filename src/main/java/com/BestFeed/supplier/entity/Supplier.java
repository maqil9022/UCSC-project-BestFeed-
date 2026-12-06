package com.BestFeed.supplier.entity;

import jakarta.persistence.*;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Entity //
@Table(name = "supplier") //

@Data
@NoArgsConstructor
@AllArgsConstructor
public class Supplier{
    @Id//pk
    @GeneratedValue(strategy = GenerationType.IDENTITY)//AI
    private Integer id  ;
    private String companyname ;
    private String contactpersonname ;
    private String suppliercontact ;
    private String supplieremail ;
    private Integer companytelephone ;
    private String bankname ;
    private Integer bankaccountnumber ;
    private String bankaccnameholder ;
    private String bankbranch ;
    private Integer businessregistrationnumber;


}
