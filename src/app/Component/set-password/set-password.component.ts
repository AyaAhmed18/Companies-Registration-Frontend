import { Component } from '@angular/core';
import { SignUpService } from '../../Services/sign-up.service';
import { Router } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-set-password',
  imports: [FormsModule,CommonModule],
  templateUrl: './set-password.component.html',
  styleUrl: './set-password.component.css'
})
export class SetPasswordComponent {
  emailAddress: string = '';
  passwordHash: string = '';
  confirmPassword: string = '';

  constructor(private setPasswordService: SignUpService, private router: Router) {
    const state = this.router.getCurrentNavigation()?.extras?.state;
    this.emailAddress = state?.['email'] || '';
  }

  

  setPassword() {
    if (this.confirmPassword !== this.passwordHash) {
      alert('Passwords do not match.');
      return;
    }
    const dto = {
      emailAddress: this.emailAddress,
      passwordHash: this.passwordHash,
      confirmPassword: this.confirmPassword
    };


    this.setPasswordService.setPassword(dto).subscribe({
      next: (response) => {
        alert(response.message);
        this.router.navigate(['/login']);
      },
      error: err => alert('Something went wrong')
    });
  }
}
