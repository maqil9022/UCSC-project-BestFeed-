package com.BestFeed.item.dao;

import com.BestFeed.item.entity.Item;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;


public interface ItemDao extends JpaRepository<Item,Integer> {

    //    create query for get item by given item name
    @Query(value = "select e from Item e where e.category=?1")
    public Item getByCategory(String category);



    //    create query for get item by given item name
    @Query(value = "select e from Item e where e.name=?1")
    public Item getByName(String name);



    //    create query for get item by given reorderpoint
    @Query(value = "select e from Item e where e.reorderpoint=?1")
    public Item getByReorderpoint(String reorderpoint);

    //    create query for get item by given reorderquantity
    @Query(value = "select e from Item e where e.reorderquantity=?1")
    public Item getByReoderquantity(String reorderquantity);
   
}
