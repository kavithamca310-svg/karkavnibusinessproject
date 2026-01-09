import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class MasterService {

  constructor(private http:HttpClient) { }

  GetPatientDetails(): Observable<any>{
    return this.http.get('https://localhost:8081/pharmacy/fetchAllPatientDetails');
  }
  GetPatientDetailsByName(patientName:any): Observable<any>{
    return this.http.get('https://localhost:8081/pharmacy/fecthPatientDetailsByPatientName/'+patientName);
  }
  GetAllMedicineDetails(): Observable<any>{
    return this.http.get('https://localhost:8081/pharmacy/fetchAllItems');
  }
  GetMedicineById(itemId:any): Observable<any>{
    return this.http.get('https://localhost:8081/pharmacy/fecthInventoryDetailsById/'+itemId); 
  }

  SaveInvoice(invoicedata:any){
    return this.http.post('https://localhost:8081/pharmacy/saveBillingDetails',invoicedata);
  }

}
