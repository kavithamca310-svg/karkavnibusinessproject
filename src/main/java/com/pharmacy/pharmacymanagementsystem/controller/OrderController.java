package com.pharmacy.pharmacymanagementsystem.controller;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.pharmacy.pharmacymanagementsystem.modal.Order;
import com.pharmacy.pharmacymanagementsystem.service.OrderService;

@RestController
@RequestMapping("/api/orders")
public class OrderController {
	 @Autowired
	    private OrderService service;

	    @GetMapping
	    public List<Order> getAllOrders() {
	        return service.getAllOrders();
	    }

	    @PostMapping
	    public Order createOrder(@RequestBody Order order) {
	        return service.createOrder(order);
	    }
}
