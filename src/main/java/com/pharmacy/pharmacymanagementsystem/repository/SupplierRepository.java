package com.pharmacy.pharmacymanagementsystem.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import com.pharmacy.pharmacymanagementsystem.modal.Supplier;
@Repository
public interface SupplierRepository extends JpaRepository<Supplier, Long> {

}
