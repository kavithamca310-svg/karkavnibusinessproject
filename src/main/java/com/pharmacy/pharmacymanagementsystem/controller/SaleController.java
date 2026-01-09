package com.pharmacy.pharmacymanagementsystem.controller;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;

import com.pharmacy.pharmacymanagementsystem.service.SaleService;
import com.pharmacy.pharmacymanagementsystem.modal.Sale;

public class SaleController {
	@Autowired
    private SaleService service;

    @GetMapping
    public List<Sale> getAllSales() {
        return service.getAllSales();
    }

    @PostMapping
    public Sale createSale(@RequestBody Sale sale) {
        return service.createSale(sale);
    }
}
