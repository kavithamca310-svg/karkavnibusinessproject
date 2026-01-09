import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { HomeComponent } from './home/home.component';
import { LoginComponent } from './login/login.component';
import { MedicineComponent } from './medicine/medicine.component';
import { ReportsComponent } from './reports/reports.component';
import { SalesandbillComponent } from './salesandbill/salesandbill.component';
import { CustomersComponent } from './customers/customers.component';
import { ProfitlossComponent } from './profitloss/profitloss.component';

const routes: Routes = [  
  { path: 'login', component: LoginComponent },
  {path:'homecomponent',component:HomeComponent},
  {path:'medicinecomponent',component:MedicineComponent},
  {path:'reportcomponent',component:ReportsComponent},
  {path:'salesandbill',component:SalesandbillComponent},
  {path:'customers',component:CustomersComponent},
  {path:'profitloss',component:ProfitlossComponent},
  { path: '', redirectTo: 'login', pathMatch: 'full' }
]

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
