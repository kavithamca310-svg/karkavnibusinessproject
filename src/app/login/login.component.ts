import { Component } from '@angular/core';
import {Router} from '@angular/router';
import { FormBuilder, Validators, FormArray,FormGroup } from '@angular/forms';
import {AuthService} from '../services/auth.service';

@Component({
  selector: 'app-login',
  standalone: false,
  templateUrl: './login.component.html',
  styleUrl: './login.component.css'
})
export class LoginComponent {
  loginForm: FormGroup;
  errorMessage: string = '';

  constructor(private fb: FormBuilder, private authService: AuthService, private router: Router) {
    this.loginForm = this.fb.group({
      username: ['', Validators.required],
      password: ['', Validators.required]
    });
  }

  onSubmit() {
    //this.router.navigate(['/homecomponent']);
  if (this.loginForm.valid) {
      this.authService.login(this.loginForm.value).subscribe(
        response => {
          localStorage.setItem('token', response.token);
          this.router.navigate(['/homecomponent']);
        },
        error => {
          this.errorMessage = 'Invalid credentials. Please try again.';
        }
      );
    }
  }
}
