import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Medicine } from '../models/medicine.model';
import { environment } from '../../environments/environment';

@Injectable({
  providedIn: 'root'
})
export class ReportService {
  private apiBaseUrl=environment.apiBaseUrl;
  private apiUrl =this.apiBaseUrl+'/dashboard';

  constructor(private http: HttpClient) {}

   getExpiredMedicines(): Observable<Medicine[]> {
    return this.http.get<any>(`${this.apiUrl}/expired-medicines`);
  }
  getMonthlyProfitLoss(year: number, month: number): Observable<any> {
    return this.http.get<any>(`${this.apiUrl}/profit-loss?year=${year}&month=${month}`);
  }
}
