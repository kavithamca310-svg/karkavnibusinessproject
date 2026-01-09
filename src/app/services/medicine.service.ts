import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable,of } from 'rxjs';
import { Medicine } from '../models/medicine.model';
import { environment } from '../../environments/environment';

@Injectable({
  providedIn: 'root'
})
export class MedicineService {
  private apiBaseUrl=environment.apiBaseUrl;
  private apiUrl =this.apiBaseUrl+'/medicines'; // Backend API

  constructor(private http: HttpClient) {}

  // Get all medicines
  getMedicines(): Observable<Medicine[]> {
    return this.http.get<Medicine[]>(this.apiUrl);
  }
  getMedicinesWithPage(page: number, size: number): Observable<any> {
    return this.http.get(`${this.apiUrl+"/getAllMedicinesWithPage"}?page=${page}&size=${size}`);
  }
  // Get medicine by ID
  getMedicinesWithBarcode(barcode: string): Observable<Medicine> {
    return this.http.get<Medicine>(`${this.apiUrl}/${barcode}`);
  }

  // Add new medicine
  addMedicine(medicine: Medicine): Observable<Medicine> {
    return this.http.post<Medicine>(this.apiUrl+"/save", medicine);
  }

  // Update medicine
  updateMedicine(id: number, medicine: Medicine): Observable<Medicine> {
    return this.http.put<Medicine>(`${this.apiUrl}/${id}`, medicine);
  }
  getPatientDetailsByMobileNo(mobileNo:any): Observable<any>{
    return this.http.get(this.apiBaseUrl+'/customers/fecthPatientDetailsByMobilNo/'+mobileNo);
  }
  // Delete medicine
  deleteMedicine(id: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/${id}`, { responseType: 'json' });
  }  
}
