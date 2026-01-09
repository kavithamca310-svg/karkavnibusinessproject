import { Component } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Medicine } from '../models/medicine.model';
import { Dailysales } from '../models/dailysales.model';
import { Monthlysales } from '../models/monthlysales.model';
import { environment } from '../../environments/environment';
@Component({
  selector: 'app-reports',
  standalone: false,
  templateUrl: './reports.component.html',
  styleUrl: './reports.component.css'
})
export class ReportsComponent {
   expiredMedicines:Medicine[] = [];
   totalPages:number=0;
   currentPage:number=0;
   stockcurrentPage:number=0;
   stocktotalPages:number=0;
   dailySales: Dailysales[] = [];
   monthlySales:Monthlysales[]=[];
   private apiBaseUrl=environment.apiBaseUrl;
  constructor(private http: HttpClient) {}

  ngOnInit(): void {
    this.loadStockListData(0);
    this.getDailySalesForMonth(0);
    this.getMonthlySales();
  }
  getDailySalesForMonth(page: number){
    this.http.get<any>(this.apiBaseUrl+'/dashboard/daily-report?page='+page+'&size='+10).subscribe(data => {
     this.dailySales=data.content;
    }, error => {
      console.error(error);
    }); 
  }
  getMonthlySales(){
    this.http.get<any>(this.apiBaseUrl+'/dashboard/monthly-report').subscribe(data => {
     this.monthlySales=data;
    }, error => {
      console.error(error);
    }); 
  }
  loadStockListData(page: number): void {
    this.http.get<any>(this.apiBaseUrl+'/dashboard/expired-medicines?page='+page+'&size='+10).subscribe(data => {
      this.expiredMedicines = data.content;
      this.totalPages = data.totalPages;
      this.currentPage = page;
    }, error => {
      console.error(error);
    });
    
  }
  nextPage() {
    if (this.currentPage < this.totalPages - 1) {
      this.currentPage++;
      this.loadStockListData(this.currentPage);
    }
  }

  prevPage() {
    if (this.currentPage > 0) {
      this.currentPage--;
      this.loadStockListData(this.currentPage);
    }
  }
  stocknextPage() {
    if (this.stockcurrentPage < this.stocktotalPages - 1) {
      this.stockcurrentPage++;
      this.getDailySalesForMonth(this.stockcurrentPage);
    }
  }

  stockprevPage() {
    if (this.stockcurrentPage > 0) {
      this.stockcurrentPage--;
      this.getDailySalesForMonth(this.stockcurrentPage);
    }
  }
}
