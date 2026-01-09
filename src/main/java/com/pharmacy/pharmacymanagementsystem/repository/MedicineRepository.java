package com.pharmacy.pharmacymanagementsystem.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import com.pharmacy.pharmacymanagementsystem.modal.Medicine;
@Repository
public interface MedicineRepository extends JpaRepository<Medicine, Long> {

}
