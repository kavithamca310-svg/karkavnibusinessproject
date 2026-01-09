import { Injectable } from '@angular/core';
import { HttpClient,HttpHeaders  } from '@angular/common/http';
import { JwtHelperService } from '@auth0/angular-jwt';
import { Router } from '@angular/router';
import { Observable } from 'rxjs';
import { environment } from '../../environments/environment';
@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private baseUrl = environment.apiBaseUrl;
  private apiUrl = this.baseUrl+'/auth';
  constructor(private http: HttpClient, private router: Router, private jwtHelper: JwtHelperService) {}

  login(credentials: { username: string; password: string }): Observable<any> {
    const body = new URLSearchParams();
   // body.set('grant_type', 'password');
    body.set('username', credentials.username);
    body.set('password', credentials.password);
    /*const headers = new HttpHeaders({
      'Content-Type': 'application/x-www-form-urlencoded',
      Authorization: 'Basic ' + btoa('client-id:client-secret') // Replace with actual OAuth client details
    });*/

    return this.http.post<any>(`${this.apiUrl}/login`, credentials);
  }
    logout() {
      localStorage.removeItem('token');
      this.router.navigate(['/login']);
    }
  
    isLoggedIn(): boolean {
      const token = localStorage.getItem('token');
      return token != null && !this.jwtHelper.isTokenExpired(token);
    }
  
    getToken(): string | null {
      return localStorage.getItem('token');
    }
  
    getUserRole(): string {
      const token = this.getToken();
      if (token) {
        const decodedToken = this.jwtHelper.decodeToken(token);
        return decodedToken?.role || '';
      }
      return '';
    }
}
