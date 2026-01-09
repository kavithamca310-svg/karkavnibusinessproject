package com.pharmacy.pharmacymanagementsystem.controller;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.pharmacy.pharmacymanagementsystem.modal.Supplier;
import com.pharmacy.pharmacymanagementsystem.service.SupplierService;

@RestController
@RequestMapping("/api/suppliers")
public class SupplierController {
	 @Autowired
	    private SupplierService service;

	    @GetMapping
	    public List<Supplier> getAllSuppliers() {
	        return service.getAllSuppliers();
	    }

	    @PostMapping
	    public Supplier createSupplier(@RequestBody Supplier supplier) {
	        return service.createSupplier(supplier);
	    }
}
