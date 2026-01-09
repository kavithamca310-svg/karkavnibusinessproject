import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { FormsModule, ReactiveFormsModule} from '@angular/forms';

import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { HomeComponent } from './home/home.component';
import { LoginComponent } from './login/login.component';
import { HttpClientModule, HTTP_INTERCEPTORS } from '@angular/common/http';
import {ToastrModule} from 'ngx-toastr';
import { JwtModule } from '@auth0/angular-jwt';
import { AuthService } from './services/auth.service';
import {AuthGuardService} from './services/auth.guard.service';
import {AuthInterceptorService} from './services/auth.interceptor.service';
import { MedicineComponent } from './medicine/medicine.component';
import { ReportsComponent } from './reports/reports.component';
import { SalesandbillComponent } from './salesandbill/salesandbill.component';
import { NgxChartsModule } from '@swimlane/ngx-charts';
import { NgxPaginationModule } from 'ngx-pagination';
import { LoadingComponent } from './loading/loading.component'
import { FontAwesomeModule } from '@fortawesome/angular-fontawesome';
import { CustomersComponent } from './customers/customers.component';
import { NgChartsModule } from 'ng2-charts';
import { ProfitlossComponent } from './profitloss/profitloss.component';
import { BarcodeScannerComponent } from './barcode-scanner/barcode-scanner.component';
import { ZXingScannerModule } from '@zxing/ngx-scanner';
@NgModule({
  declarations: [
    AppComponent,
    HomeComponent,
    LoginComponent,
    MedicineComponent,
    ReportsComponent,
    SalesandbillComponent,
    LoadingComponent,
    CustomersComponent,
    ProfitlossComponent,
    BarcodeScannerComponent
     ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    ZXingScannerModule,
    FormsModule,
    ReactiveFormsModule,
    HttpClientModule,
    NgxChartsModule, 
    FontAwesomeModule,
    NgxPaginationModule,
    NgChartsModule,
    JwtModule.forRoot({ config: { tokenGetter: () => localStorage.getItem('token') } }),
    ToastrModule.forRoot({
      positionClass :'toast-bottom-left',
      timeOut: 3000,
      progressBar: true,
      closeButton: true
    })
  ],
  providers: [AuthService,
    AuthGuardService,
    { provide: HTTP_INTERCEPTORS, useClass: AuthInterceptorService, multi: true }],
  bootstrap: [AppComponent]
})
export class AppModule { }
