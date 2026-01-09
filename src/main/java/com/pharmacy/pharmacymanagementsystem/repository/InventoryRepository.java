package com.pharmacy.pharmacymanagementsystem.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import com.pharmacy.pharmacymanagementsystem.modal.Inventory;
@Repository
public interface InventoryRepository extends JpaRepository<Inventory, Long> {

}
