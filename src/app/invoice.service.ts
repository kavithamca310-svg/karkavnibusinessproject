import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Invoice } from './models/invoice.model';
import { environment } from '../environments/environment';

@Injectable({
  providedIn: 'root'
})
export class InvoiceService {
private apiBaseUrl=environment.apiBaseUrl;
  private apiUrl =this.apiBaseUrl+'/invoices';

  constructor(private http: HttpClient) {}

  saveInvoice(invoice: Invoice): Observable<Invoice> {
    return this.http.post<Invoice>(`${this.apiUrl}/save`, invoice);
  }
}
