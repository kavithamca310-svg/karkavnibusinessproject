import { Component } from '@angular/core';
import { ReportService } from '../services/report.service';

@Component({
  selector: 'app-profitloss',
  standalone: false,
  templateUrl: './profitloss.component.html',
  styleUrl: './profitloss.component.css'
})
export class ProfitlossComponent  {
  constructor(private reportService:ReportService) {}
  year: number = new Date().getFullYear();
  month: number = new Date().getMonth() + 1;
  report: any = null;
  errorMessage: string = '';
  ngOnInit(): void {
    this.fetchProfitLoss();
  }
  fetchProfitLoss(): void {
    this.reportService.getMonthlyProfitLoss(this.year, this.month).subscribe({
      next: (data) => {
        this.report = data;
        this.errorMessage = '';
      },
      error: (error) => {
        this.errorMessage = 'Failed to fetch report. Please try again.';
        console.error(error);
      }
    });
  }
}
