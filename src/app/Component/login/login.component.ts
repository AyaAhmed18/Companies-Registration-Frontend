import { Component } from '@angular/core';
import { SignUpService } from '../../Services/sign-up.service';
import { Router } from '@angular/router';
import { LoginService } from '../../Services/login.service';
import { Login } from '../../Models/login';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-login',
  imports: [FormsModule,CommonModule],
  templateUrl: './login.component.html',
  styleUrl: './login.component.css'
})
export class LoginComponent {
 LoginModel: Login = {
    emailAddress: "",
    passwordHash: "",
  }

  constructor(private authService: LoginService, private router: Router) {}

  login() {
    this.authService.Login(this.LoginModel).subscribe({
      next: (res) => {
        localStorage.setItem('englishName', res.englishName?? '');
        localStorage.setItem('arabichName', res.arabicName?? '');
        localStorage.setItem('companyLogo', res.companyLogo??'');
        this.router.navigate(['/dashboard'])
      },
      error: (err) => {
        alert(err.error?.message || 'Login failed');
      }
    });
  }
}
