import { Component,AfterViewInit, OnInit  } from '@angular/core';
import { DatePipe } from '@angular/common';
import { HttpClient } from '@angular/common/http';
import { Medicine } from '../models/medicine.model';
import { environment } from '../../environments/environment';

@Component({
  selector: 'app-home',
  standalone: false,
  templateUrl: './home.component.html',
  styleUrl: './home.component.css',
  providers: [DatePipe]
})
export class HomeComponent implements OnInit{
   todayDate: string=''; 
   totalSales:number = 0;
   todaySales:number = 0;
   totalCustomers:string='';
   OutOfStocksAsOnToday:number=0;
   monthlySales: any[] = [];
   expiringMedicineList:Medicine[]=[];
   lessthan10stockmedicines:Medicine[]=[];
   totalPages: number = 0;
   currentPage: number = 0;
   stockcurrentPage:number=0;
   stocktotalPages:number=0;
  private apiBaseUrl=environment.apiBaseUrl;
   constructor(private datePipe: DatePipe,private http: HttpClient) {
    this.todayDate = this.datePipe.transform(new Date(), 'dd/MM/yyyy') || '';
   }
   
   ngOnInit(): void {
   this.loadDashboardData();
   this.loadExpiringSoonData(0);
   this.loadStockListData(0);
  }
  
  getDateDifference(expiryDate: string): number {
    const today = new Date();  // Current date
    const targetDate = new Date(expiryDate); // Convert string to Date
    const differenceInTime = targetDate.getTime() - today.getTime(); // Get difference in milliseconds
    const differenceInDays = Math.ceil(differenceInTime / (1000 * 3600 * 24)); // Convert to days
    return differenceInDays;
  }
  loadExpiringSoonData(page: number): void {
    this.http.get<any>(this.apiBaseUrl+'/dashboard/expiringsoonWithPage?page='+page+'&size='+10).subscribe(data => {
      this.expiringMedicineList = data.content;
      this.totalPages = data.totalPages;
      this.currentPage = page;
    }, error => {
      console.error(error);
    });
    
  }
  loadStockListData(page: number): void {
    this.http.get<any>(this.apiBaseUrl+'/dashboard/stocklistlessthanten?page='+page+'&size='+10).subscribe(data => {
      this.lessthan10stockmedicines = data.content;
      this.stocktotalPages = data.totalPages;
      this.stockcurrentPage = page;
    }, error => {
      console.error(error);
    });
    
  }
  loadDashboardData(): void {
    this.http.get<any>(this.apiBaseUrl+'/dashboard').subscribe(data => {
      this.totalSales = data.totalSales;   
      this.todaySales=data.todaySales;     
      this.totalCustomers=data.totalCustomers; 
      this.OutOfStocksAsOnToday=data.totalOutOfStock;
    }, error => {
      console.error(error);
    });
    
  }
  nextPage() {
    if (this.currentPage < this.totalPages - 1) {
      this.currentPage++;
      this.loadExpiringSoonData(this.currentPage);
    }
  }

  prevPage() {
    if (this.currentPage > 0) {
      this.currentPage--;
      this.loadExpiringSoonData(this.currentPage);
    }
  }
  stocknextPage() {
    if (this.stockcurrentPage < this.stocktotalPages - 1) {
      this.stockcurrentPage++;
      this.loadStockListData(this.stockcurrentPage);
    }
  }

  stockprevPage() {
    if (this.stockcurrentPage > 0) {
      this.stockcurrentPage--;
      this.loadStockListData(this.stockcurrentPage);
    }
  }
  reloadAndRedirect() {
    window.location.assign('/homecomponent');
  }
}
