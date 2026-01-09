import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Customer } from '../models/customer.model';
import { environment } from '../../environments/environment';
@Injectable({
  providedIn: 'root'
})
export class CustomerService {
  private apiBaseUrl=environment.apiBaseUrl;
  private baseUrl = this.apiBaseUrl+'/customers';
  constructor(private http: HttpClient) {}
  addCustomer(customer: Customer): Observable<Customer> {
    return this.http.post<Customer>(this.baseUrl, customer);
  }
  getCustomers(): Observable<any> {
    return this.http.get(this.baseUrl+"/fetchAllPatientDetails");
  }
}
