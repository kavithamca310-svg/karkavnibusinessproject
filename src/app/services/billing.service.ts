import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';


@Injectable({
  providedIn: 'root'
})
export class BillingService {
  private apiUrl = 'https://localhost:8081/pharmacy/api/invoices';
  private medicineApiUrl = 'https://localhost:8081/pharmacy/api/medicines';

  constructor(private http: HttpClient) {}

  getInvoices(): Observable<any[]> {
    return this.http.get<any[]>(`${this.apiUrl}`);
  }

  searchMedicine(query: string): Observable<any[]> {
    return this.http.get<any[]>(`${this.medicineApiUrl}/search?query=${query}`);
  }
}
