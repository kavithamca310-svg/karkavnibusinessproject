package com.pharmacy.pharmacymanagementsystem.service;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.pharmacy.pharmacymanagementsystem.repository.MedicineRepository;
import com.pharmacy.pharmacymanagementsystem.modal.Medicine;
@Service
public class MedicineService {
	 @Autowired
	    private MedicineRepository repository;

	    public List<Medicine> getAllMedicines() {
	        return repository.findAll();
	    }

	    public Medicine getMedicineById(Long id) {
	        return repository.findById(id).orElse(null);
	    }

	    public Medicine saveMedicine(Medicine medicine) {
	        return repository.save(medicine);
	    }

	    public void deleteMedicine(Long id) {
	        repository.deleteById(id);
	    }
}
