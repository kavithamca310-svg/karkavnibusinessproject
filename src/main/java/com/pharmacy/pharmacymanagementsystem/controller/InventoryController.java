package com.pharmacy.pharmacymanagementsystem.controller;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.pharmacy.pharmacymanagementsystem.service.InventoryService;
import com.pharmacy.pharmacymanagementsystem.modal.Inventory;


@RestController
@RequestMapping("/api/inventory")
public class InventoryController {
	@Autowired
    private InventoryService service;

    @GetMapping
    public List<Inventory> getAllInventory() {
        return service.getAllInventory();
    }

    @GetMapping("/{medicineId}")
    public Inventory getInventoryByMedicineId(@PathVariable Long medicineId) {
        return service.getInventoryByMedicineId(medicineId);
    }

    @PutMapping
    public Inventory updateInventory(@RequestBody Inventory inventory) {
        return service.updateInventory(inventory);
    }
}
