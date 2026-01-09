package com.pharmacy.pharmacymanagementsystem.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import com.pharmacy.pharmacymanagementsystem.modal.Order;
@Repository
public interface OrderRepository extends JpaRepository<Order, Long> {

}
