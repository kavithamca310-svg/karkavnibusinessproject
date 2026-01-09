import { Component, OnInit } from '@angular/core';
import { MedicineService } from '../services/medicine.service';
import { Medicine } from '../models/medicine.model';
@Component({
  selector: 'app-medicine',
  standalone: false,
  templateUrl: './medicine.component.html',
  styleUrl: './medicine.component.css'
})
export class MedicineComponent implements OnInit {
  medicines: Medicine[] = [];
  showAddForm = false; 
  medicine: Medicine = {
  id:0,
  name:'',
  brand:'',
  category: '',
  batchNo:'',
  expiryDate:'',
  price:0,
  sellingprice:0,
  stock: 0,
  barcode: '',
  gstPercent:0,
  cgstPercent:0,
  sgstPercent:0,
  discountPercent:0,
  package:''
  };
  page: number = 1;
  pageSize: number = 10;
  totalPages : number = 1;
  currentPage = 0;
  isEditing = false;
  
  constructor(private medicineService: MedicineService) {}

  ngOnInit(): void {
    this.loadMedicines();
  }

  // Fetch all medicines
  loadMedicines(): void {
    this.medicineService.getMedicinesWithPage(this.currentPage, this.pageSize).subscribe(
      (data) => {
        this.medicines = data.content;
         this.totalPages = data.totalPages;
      },
      (error) => {
        console.error(error);
      }
    );
  }
  toggleAddForm() {
    this.isEditing = false; // Reset editing mode
    this.showAddForm = !this.showAddForm;
    this.medicine = this.medicine;
  }
  nextPage() {
    if (this.currentPage < this.totalPages - 1) {
      this.currentPage++;
      this.loadMedicines();
    }
  }

  prevPage() {
    if (this.currentPage > 0) {
      this.currentPage--;
      this.loadMedicines();
    }
  }
  // Save or Update Medicine
  saveMedicine(): void {
    if (this.medicine.id) {
      // Update existing medicine
      this.medicineService.updateMedicine(this.medicine.id,this.medicine).subscribe(() => {
        this.loadMedicines();
        this.resetForm();
        this.showAddForm = false;
      }, error => {
        console.error(error);
      });
   
    } else {
      // Add new medicine
      this.medicineService.addMedicine(this.medicine).subscribe(() => {
        this.loadMedicines();
        this.resetForm();
        this.showAddForm = false;
      }, error => {
        console.error(error);
      });
    }
  }

  // Edit Medicine
  editMedicine(medicine: any) {
    this.isEditing = true;
    this.showAddForm = true; // Show the form when editing
    this.medicine = { ...medicine }; // Copy existing data into form
  }

  // Delete Medicine
  deleteMedicine(id: number): void {
    if (confirm('Are you sure you want to delete this medicine?')) {
      this.medicineService.deleteMedicine(id).subscribe(() => {
        this.loadMedicines();
      }, error => {
        console.error(error);
      }
    );     
    }
  }

  // Check if the medicine is expired
  isExpired(expiryDate: string): boolean {
    return new Date(expiryDate) < new Date();
  }

  // Reset Form
  resetForm(): void {
    this.medicine = {
  id:0,
  name:'',
  brand:'',
  category: '',
  batchNo:'',
  expiryDate:'',
  price:0,
  sellingprice:0,
  stock: 0,
  barcode: '',
  gstPercent:0,
  cgstPercent:0,
  sgstPercent:0,
  discountPercent:0,
  package:''
    };
  }
}
