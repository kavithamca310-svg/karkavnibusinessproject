package com.pharmacy.pharmacymanagementsystem.service;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.pharmacy.pharmacymanagementsystem.modal.Inventory;
import com.pharmacy.pharmacymanagementsystem.repository.InventoryRepository;
@Service
public class InventoryService {
	   @Autowired
	    private InventoryRepository repository;

	    public List<Inventory> getAllInventory() {
	        return repository.findAll();
	    }

	    public Inventory getInventoryByMedicineId(Long medicineId) {
	        return repository.findById(medicineId).orElse(null);
	    }

	    public Inventory updateInventory(Inventory inventory) {
	        return repository.save(inventory);
	    }
}
