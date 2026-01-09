package com.pharmacy.pharmacymanagementsystem.service;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.pharmacy.pharmacymanagementsystem.modal.Sale;
import com.pharmacy.pharmacymanagementsystem.repository.SaleRepository;
@Service
public class SaleService {
	@Autowired
    private SaleRepository repository;

    public List<Sale> getAllSales() {
        return repository.findAll();
    }

    public Sale createSale(Sale sale) {
        return repository.save(sale);
    }
    public Double getTotalSales() {
        return repository.getTotalSales();
    }
}
