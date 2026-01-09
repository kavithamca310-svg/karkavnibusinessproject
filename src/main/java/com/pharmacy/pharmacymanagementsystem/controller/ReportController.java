package com.pharmacy.pharmacymanagementsystem.controller;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.GetMapping;

import com.pharmacy.pharmacymanagementsystem.service.SaleService;

public class ReportController {
	 @Autowired
	    private SaleService saleService;

	    @GetMapping("/total-sales")
	    public Double getTotalSales() {
	        return saleService.getTotalSales();
	    }
}
