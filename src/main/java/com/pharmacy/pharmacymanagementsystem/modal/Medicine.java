package com.pharmacy.pharmacymanagementsystem.modal;

import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.Table;

@Entity
@Table(name="medicine")
public class Medicine {
	  @Id
	    @GeneratedValue(strategy = GenerationType.IDENTITY)
	    private Long id;
	    private String name;
	    private String code;
	    private String manufacturer;
	    private int stock;
	    private double price;
	    private String batchNumber;
	    private Long expiryDate;
	    
	    // Getters and Setters
	    public Long getId() { return id; }
	    public void setId(Long id) { this.id = id; }
	    public String getName() { return name; }
	    public void setName(String name) { this.name = name; }
	    public String getCode() { return code; }
	    public void setCode(String code) { this.code = code; }
	    public String getManufacturer() { return manufacturer; }
	    public void setManufacturer(String manufacturer) { this.manufacturer = manufacturer; }
	    public int getStock() { return stock; }
	    public void setStock(int stock) { this.stock = stock; }
	    public double getPrice() { return price; }
	    public void setPrice(double price) { this.price = price; }
	    public String getBatchNumber() { return batchNumber; }
	    public void setBatchNumber(String batchNumber) { this.batchNumber = batchNumber; }
	    public Long getExpiryDate() { return expiryDate; }
	    public void setExpiryDate(Long expiryDate) { this.expiryDate = expiryDate; }
}
