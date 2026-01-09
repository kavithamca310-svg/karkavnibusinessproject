package com.pharmacy.pharmacymanagementsystem.service;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.pharmacy.pharmacymanagementsystem.repository.OrderRepository;
import com.pharmacy.pharmacymanagementsystem.modal.Order;
@Service
public class OrderService {
	 @Autowired
	    private OrderRepository repository;

	    public List<Order> getAllOrders() {
	        return repository.findAll();
	    }

	    public Order createOrder(Order order) {
	        return repository.save(order);
	    }
}
