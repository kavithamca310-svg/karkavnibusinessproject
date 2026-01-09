package com.pharmacy.pharmacymanagementsystem.controller;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.pharmacy.pharmacymanagementsystem.modal.Medicine;
import com.pharmacy.pharmacymanagementsystem.service.MedicineService;

@RestController
@RequestMapping("/api/medicines")
public class MedicineController {
	 @Autowired
	    private MedicineService service;

	    @GetMapping
	    public List<Medicine> getAllMedicines() {
	        return service.getAllMedicines();
	    }

	    @GetMapping("/{id}")
	    public Medicine getMedicineById(@PathVariable Long id) {
	        return service.getMedicineById(id);
	    }

	    @PostMapping
	    public Medicine createMedicine(@RequestBody Medicine medicine) {
	        return service.saveMedicine(medicine);
	    }

	    @PutMapping("/{id}")
	    public Medicine updateMedicine(@PathVariable Long id, @RequestBody Medicine medicine) {
	        medicine.setId(id);
	        return service.saveMedicine(medicine);
	    }

	    @DeleteMapping("/{id}")
	    public void deleteMedicine(@PathVariable Long id) {
	        service.deleteMedicine(id);
	    }
}
