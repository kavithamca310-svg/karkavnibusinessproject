package com.pharmacy.pharmacymanagementsystem.repository;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.stereotype.Repository;

import com.pharmacy.pharmacymanagementsystem.modal.Sale;
@Repository
public interface SaleRepository extends JpaRepository<Sale,Long>{
	@Query("SELECT SUM(s.totalAmount) FROM Sale s")
    Double getTotalSales();
}
