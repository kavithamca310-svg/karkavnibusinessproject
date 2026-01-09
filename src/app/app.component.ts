import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  standalone: false,
  styleUrl: './app.component.css'
})
export class AppComponent{
  constructor(private router: Router) {}

  isLoginPage(): boolean {
    return this.router.url === '/login';  // Hide sidebar when on login page
  }
  logout() {
    localStorage.removeItem('token'); // Clear authentication token
    this.router.navigate(['/login']); // Redirect to login page
  }
}
