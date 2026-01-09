import { Component, OnInit } from '@angular/core';
import {Medicine} from '../models/medicine.model';
import { MedicineService } from '../services/medicine.service';
import { DatePipe } from '@angular/common';
import { faSave } from '@fortawesome/free-solid-svg-icons';
import { Invoice } from '../models/invoice.model';
import { InvoiceService } from '../invoice.service';
import { CustomerService } from '../services/customer.service';
import {Customer} from '../models/customer.model'
import { BarcodeFormat } from '@zxing/library';
import { Html5QrcodeScanner } from "html5-qrcode";
@Component({
  selector: 'app-salesandbill',
  standalone: false,
  templateUrl: './salesandbill.component.html',
  styleUrl: './salesandbill.component.css',
  providers: [DatePipe]
})
export class SalesandbillComponent implements OnInit{
  faSave = faSave;
  searchQuery: string = '';
  medicines: Medicine[] = [];
  searchResults:Medicine[]=[];
  selectedMedicines: Medicine[] = [];
  customerName: string = '';
  mobileNumber: string = '';
  age:number=0;
  gender:string='';
  address:string='';
  billNo:number=0;
  todayDate: any;
  sno:number=1;
  invoicedDate:any;
  invoice: Invoice = {
    billNo:'',
    customerName: '',
    customerMobile: '',
    totalAmount: 0,
    totalcost:0,
    totalgst:0,
    totalcgst:0,
    totalsgst:0,
    items: [],
    invoiceDate:''
  };
  customers: Customer[] = [];
  selectedCustomer: Customer | null = null;
  filteredCustomers: Customer[] = [];
  searchText: string = '';
  showDropdown: boolean = false;
  invoiceSummary: any;
  totalBillAmount=0;
  totalGstAmount=0;
  finalAmount:number=0;
  cgstAmount:number=0;
  sgstAmount:number=0;
  billNumber: string = '';
  totaldiscountedAmount:number=0;
  actualTotalCost:number=0;
  //added the config for barcode scanner
  medicineData: Medicine={
    id:0,
    name:'',
    brand:'',
    category:'',
    batchNo:'',
    expiryDate:'',
    price: 0,
    sellingprice: 0,
    stock: 0,
    barcode:'',
    gstPercent:0,
    cgstPercent:0,
    sgstPercent:0,
    discountPercent:0,
    package:'' 
  };

  formatsEnabled: BarcodeFormat[] = Object.values(BarcodeFormat) as BarcodeFormat[];
//BarcodeFormat[] = [BarcodeFormat.CODE_128, BarcodeFormat.EAN_13, BarcodeFormat.QR_CODE];
//availableCameras: MediaDeviceInfo[] = [];
selectedCameraId: MediaDeviceInfo | undefined;
hasDevices =false;
barcode: string = '';
  constructor(private medicineService: MedicineService,private datePipe: DatePipe,private invoiceService:InvoiceService,private customerService:CustomerService) {
    const now = new Date();
    this.todayDate = this.datePipe.transform(now, 'dd MMM yyyy, hh:mm a');
    this.invoicedDate= new Intl.DateTimeFormat('en-CA').format(now); 
    }
  ngOnInit(): void {
   // this.getAvailableCameras();
    this.scannercode();
   this.setExternalCameraAsDefault();
    this.fetchMedicines();
    this.loadCustomers();    
  }
  scannercode(){
    const scanner = new Html5QrcodeScanner(
    "reader",
    { fps: 10, qrbox: 250 },
    false
  );

  scanner.render(
    (result) => {
      //console.log("Scanned result:", result);
      this.fetchMedicineData(result);
      scanner.clear(); // Stop scanning after success
    },
    (error) => {
     // console.warn("Scan error:", error);
    }
  );
  }
  /*getAvailableCameras(): void {
    navigator.mediaDevices.enumerateDevices().then((devices) => {
      this.availableCameras = devices.filter(device => device.kind === 'videoinput'); // Filter only video input devices
      if (this.availableCameras.length > 0) {
        this.selectedCameraId = this.availableCameras[0].deviceId; // Set default camera
      }
    }).catch(error => console.error('Error fetching cameras:', error));
  }*/
    onCamerasFound(devices: MediaDeviceInfo[]) {
      this.hasDevices = true;
      this.selectedCameraId = devices[0];
    }
    onPermissionResponse(granted: boolean): void {
      console.log('Camera permission:', granted);
    }
    setExternalCameraAsDefault(): void {
      navigator.mediaDevices.enumerateDevices().then((devices) => {
        const videoDevices = devices.filter(device => device.kind === 'videoinput');
    
        console.log('Available Cameras:', videoDevices); // Debugging
    
        if (videoDevices.length === 1) {
          this.selectedCameraId = videoDevices[0]; // Store full MediaDeviceInfo
        } else if (videoDevices.length > 1) {
          // Prefer external camera (avoid integrated laptop webcam)
          this.selectedCameraId = videoDevices.find(device => !device.label.toLowerCase().includes('integrated')) || videoDevices[0];
        }
    
        console.log('Using Camera:', this.selectedCameraId?.label);
      }).catch(error => console.error('Error selecting camera:', error));
    }
  onBarcodeScanned(): void {
    console.log('Scanned barcode:', this.barcode);
    if (!this.barcode) return;
    this.fetchMedicineData(this.barcode);
  }
  fetchMedicineData(barcode: string): void {
    this.medicineService.getMedicinesWithBarcode(barcode).subscribe(
      (data) => {
        this.medicineData = data;
        if(this.medicineData!=null){
          this.addToInvoice(this.medicineData);
          this.barcode='';
        }
      },
      (error) => {
        console.error(error);
      }
    );
  }
  fetchMedicines(): void {
    this.medicineService.getMedicines().subscribe(
      (data) => {
        this.medicines = data;
      },
      (error) => {
        console.error(error);
      }
    );
  }
  loadCustomers() {
    this.customerService.getCustomers().subscribe((data) => {
      this.customers = data.data;
      this.filteredCustomers = data;
     },(error) => {
      console.error(error);
    });
  }
  onSearchCustomerChange() {
    if (!this.searchText.trim()) {
      this.filteredCustomers = [];
      this.showDropdown = false;
      return;
    }
    this.filteredCustomers = this.customers.filter(customer =>
      customer.patientName.toLowerCase().includes(this.searchText.toLowerCase())      
    );
    this.showDropdown = this.filteredCustomers.length > 0;
  }
  selectCustomer(customer: Customer) {
    this.selectedCustomer = customer;
    this.searchText = customer.patientName;
    this.customerName=customer.patientName;
    this.age=customer.age;
    this.gender=customer.gender;
    this.address=customer.address;
    this.showDropdown = false;
  }
  onSearchChange(): void {
    if (this.searchQuery.trim() === '') {
      this.searchResults = [];
      return;
    }
    this.searchResults = this.medicines.filter(
      (med) =>
        med.name.toLowerCase().includes(this.searchQuery.toLowerCase()) ||
        med.id.toString().includes(this.searchQuery)
    );
  }

  addToInvoice(medicine: Medicine) {
    const existingMedicine = this.selectedMedicines.find(m => m.id === medicine.id);
    if (existingMedicine) {
      existingMedicine.stock++;
    } else {
      this.selectedMedicines.push({ ...medicine, stock: 1 });        
    }
    this.searchQuery = '';
    this.searchResults = [];
  }

  removeFromInvoice(medicineId: number) {
    this.selectedMedicines = this.selectedMedicines.filter((med) => med.id !== medicineId);
  }

  updateQuantity(medicine: Medicine, stock: number) {
    if (stock < 1) {
      medicine.stock = 1;
    }
  }

get totalAmount(): number {
  this.cgstAmount=0;
  this.sgstAmount=0;
  this.totalGstAmount=0;
  this.totaldiscountedAmount=0;
  this.actualTotalCost=0
  return this.selectedMedicines.reduce((total, med) =>{
      const productTotal = med.price * med.stock;
      const actualTotal=med.sellingprice*med.stock;
      this.actualTotalCost+=actualTotal;
      const gstAmount = this.calculateGST(med);
      const cgst=(gstAmount / 2);
      const sgst=(gstAmount / 2);
      const discountOnMedicine=this.calculateDiscountAmount(med);
      this.cgstAmount+=cgst;
      this.sgstAmount+=sgst;
      this.totalGstAmount+=gstAmount;
      this.invoice.totalAmount=total+productTotal-discountOnMedicine;
      this.invoice.totalgst=this.totalGstAmount;
      this.invoice.totalcgst= this.cgstAmount;
      this.invoice.totalsgst= this.sgstAmount;
      this.invoice.totalcost=this.actualTotalCost;
      this.totaldiscountedAmount+=discountOnMedicine;
      return total + productTotal-discountOnMedicine;
    }, 0);
  }

 /*get totalcost(): number {
  this.cgstAmount=0;
  this.sgstAmount=0;
  return this.selectedMedicines.reduce((total, med) =>{
      const productTotal = med.sellingprice * med.stock;
      //const gstAmount = this.calculateGSTForTotalCost(med);
     // const cgst=(gstAmount / 2);
     // const sgst=(gstAmount / 2);
    //  this.cgstAmount+=cgst;
     // this.sgstAmount+=sgst;
    //  this.totalGstAmount+=gstAmount;
      this.invoice.totalcost=total+productTotal;
      return total + productTotal;
    }, 0);
  }*/

  printInvoice() {
    this.saveInvoice();
    if (this.selectedMedicines.length === 0) {
      alert.apply("Select the medicine name to print!");
      return;
    }
    if(this.customerName==""){
      alert.apply("Provide the customer name to print!");
      return;  
    }
    this.generateBillNumberIfNeeded();

    const invoiceContent = `
      <div>
      <h2 style="text-align: center;">BALU PHARMACY</h2>
      <p align="center">SV Complex,Trichy Main Road,Nilavarapatti colony village</p>
      <p align="center">Nilavarapatti(po),Salem-636 201.</p>
      <p align="center">GST NO : 33FZKPB7352E1ZI</p>
      </div>
      <div style="display:flex">
      <div>     
      <p><strong>Bill No:</strong> ${this.billNumber}</p>
      <p><strong>Patient Name:</strong> ${this.customerName || 'N/A'}</p>
      <p><strong>Age:</strong> ${this.age || 'N/A'}</p>      
      </div>
      <div>
       <p align="center"><strong>Date:</strong> ${this.todayDate}</p>
       <p align="center"><strong>Gender:</strong> ${this.gender || 'N/A'}</p>
      <p align="center"><strong>address:</strong>${this.address||'NA'}</p>
      </div>
      </div>
      <table border="1" cellspacing="0" cellpadding="5" width="100%">
        <thead>
          <tr>
          <th>SNO</th>
            <th>PRODUCT DESCRIPTION</th>
            <th>BATCH</th>
            <th>EXP</th>
            <th>QTY</th>
            <th>GST%</th>
            <th>MRP</th>
          </tr>
        </thead>
        <tbody>
          ${this.selectedMedicines
            .map(
              med => `
            <tr>
              <td>${this.sno++}</td>
              <td>${med.name}</td>
              <td>${med.batchNo}</td>
              <td>${med.expiryDate}</td>
              <td>${med.stock}</td>
              <td>${med.gstPercent}</td>
              <td>${med.price}</td>
              </tr>
          `
            )
            .join('')}
        </tbody>
      </table>
      <div class="invoice-footer">
            <p><strong>CGST :</strong> ₹${this.cgstAmount.toFixed(2)}</p>
            <p><strong>SGST :</strong> ₹${this.sgstAmount.toFixed(2)}</p>
            <p><strong>Total Bill:</strong> ₹${this.totalAmount}</p>
             <p><strong>You saved on this bill:</strong> ₹${this.totaldiscountedAmount}</p>
       </div>
      <p>Thank you for your purchase!</p>
    `;

    const printWindow = window.open('', '', 'width=800,height=600');
    printWindow!.document.write(invoiceContent);
    printWindow!.document.close();
    printWindow!.print();
  }
  clearInvoice(): void {
    this.selectedMedicines = [];
    this.customerName = '';
  }
  searchCustomer(): void {
    if (this.mobileNumber.length === 10) {
      this.medicineService.getPatientDetailsByMobileNo(this.mobileNumber).subscribe(

        (data) => {
          this.customerName = data.data.patientName;
          this.age=data.data.age;
          this.gender=data.data.gender;
          this.address=data.data.address;
        },
        (error) => {
          console.error('Customer Not Found', error);
        }
       
      );
    }
  }
 calculateGST(medicine: any): number {
    if(medicine.price>0&&medicine.gstPercent>0){
      return medicine.price*medicine.stock*(medicine.gstPercent/100)
    }
    else{
      return 0;
    }
  }
  calculateCGST(medicine: any): number {
    if(medicine.price>0&&medicine.gstPercent>0){
      const cgstPercentAmount=medicine.price*medicine.stock*(medicine.gstPercent/100);
      return cgstPercentAmount/2
    }
    else{
      return 0;
    }
  }
  calculateSGST(medicine: any): number {
    if(medicine.price>0&&medicine.gstPercent>0){
      const sgstPercentAmount=medicine.price*medicine.stock*(medicine.gstPercent/100);
      return sgstPercentAmount/2
    }
    else{
      return 0;
    }
  }
 /* calculateGSTForTotalCost(medicine: any): number {
    if(medicine.sellingprice>0&&medicine.gstPercent>0){
      return medicine.sellingprice*medicine.stock*(medicine.gstPercent/100)
     let gstAmount=(medicine.price*medicine.gstPercent)/(100+medicine.gstPercent)
      return (medicine.price*medicine.gstPercent)/(100+medicine.gstPercent);
    }
    else{
      return 0;
    }
  }*/
  calculateDiscountAmount(medicine:any):number{
    if(medicine.discountPercent>0&&medicine.price>0){
      const discountValue=medicine.stock*(medicine.discountPercent/100)
      const discountOnMRP=medicine.price*discountValue
      return discountOnMRP;
    }else{
      return 0;
    }
  }
  generateBillNumberIfNeeded() {
    if (!this.billNumber) {
      const randomNumber = Math.floor(100000 + Math.random() * 900000); // 6-digit random number
      this.billNumber = `${randomNumber}`;
    }
  }
  saveInvoice(){
    if(this.customerName==""){
      alert.apply("Provide the customer name to save!");
      return;  
    }
    if (this.selectedMedicines.length === 0) {
      alert.apply("Select the medicine name to save!");
     return;
    }
    this.generateBillNumberIfNeeded();
    this.invoice.billNo=this.billNumber;
    this.invoice.customerName=this.customerName;
    this.invoice.customerMobile=this.mobileNumber;
    this.invoice.invoiceDate=this.invoicedDate;
    this.selectedMedicines.map((med) =>{
    const gstAmount = this.calculateGST(med);
     this.invoice.items.push({medicineid:med.id,medicineName: med.name, quantity: med.stock, unitPrice: med.price,sellingprice:med.sellingprice,totalcost:med.sellingprice*med.stock, totalPrice: med.price*med.stock});
  }, 0);
    this.invoiceService.saveInvoice(this.invoice).subscribe(response => {
      this.invoice = {billNo:'', customerName: '', customerMobile: '', totalAmount: 0,totalcost: 0,totalgst:0,totalcgst:0,totalsgst:0, items: [],invoiceDate:'' };
    }, error => {
      console.error(error);
    });
  }
}
