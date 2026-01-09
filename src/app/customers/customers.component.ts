import { Component } from '@angular/core';
import { Customer } from '../models/customer.model';
import { CustomerService } from '../services/customer.service';
import { DatePipe } from '@angular/common';
@Component({
  selector: 'app-customers',
  standalone: false,
  templateUrl: './customers.component.html',
  styleUrl: './customers.component.css',
  providers: [DatePipe]
})
export class CustomersComponent {
  customers: Customer[] = [];
  newCustomer: Customer = { mobileNo: '', patientName: '', gender: '',age:0, address: '' };
  dateOfRegistered:any;
  constructor(private customerService: CustomerService,private datePipe: DatePipe) {
    const now = new Date();
    this.dateOfRegistered = new Intl.DateTimeFormat('en-CA').format(now); 
  }
  addCustomer() {
    this.newCustomer.dateOfRegister=this.dateOfRegistered;
    this.customerService.addCustomer(this.newCustomer).subscribe(() => {
     this. newCustomer={ mobileNo: '', patientName: '', gender: '',age:0, address: '' };
     });
 }
}
