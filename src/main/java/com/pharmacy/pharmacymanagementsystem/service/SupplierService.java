package com.pharmacy.pharmacymanagementsystem.service;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.pharmacy.pharmacymanagementsystem.modal.Supplier;
import com.pharmacy.pharmacymanagementsystem.repository.SupplierRepository;
@Service
public class SupplierService {
	 @Autowired
	    private SupplierRepository repository;

	    public List<Supplier> getAllSuppliers() {
	        return repository.findAll();
	    }

	    public Supplier createSupplier(Supplier supplier) {
	        return repository.save(supplier);
	    }
}
