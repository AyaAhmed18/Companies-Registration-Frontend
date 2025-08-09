import { Component } from '@angular/core';
import { SignUpService } from '../../Services/sign-up.service';
import { SignUp } from '../../Models/sign-up';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';

@Component({
  selector: 'app-sign-up',
  standalone: true,
  imports: [FormsModule,CommonModule],
  templateUrl: './sign-up.component.html',
  styleUrl: './sign-up.component.css'
})
export class SignUPComponent {
  signUpModel: SignUp = {
    englishName: '',
    arabicName: '',
    emailAddress: '',
    phoneNumber: '',
    websiteURL: '',
    companyLogo: '',
    isVerified: false
  };
  otpTooltip: string = '';
constructor(private signUpService: SignUpService,private router:Router) { }


onSubmit() {
  
  this.signUpService.SignUp(this.signUpModel).subscribe({
    next: (response) => {
      alert('Sign up successful! OTP sent to email.');
        this.otpTooltip = 'Use OTP sent to your email.';
        this.router.navigate(['/validate-otp'], {
          state: { email: this.signUpModel.emailAddress }
        });
      },
    error: (error) => {
      console.error('Error occurred during sign up:', error);
    }
  });
}



previewUrl: string | ArrayBuffer | null = null;

onFileSelected(event: Event) {
  const file = (event.target as HTMLInputElement).files?.[0];
  if (!file) return;

  // Show preview
  const reader = new FileReader();
  reader.onload = () => {
    this.previewUrl = reader.result;
  };
  reader.readAsDataURL(file);

  // Upload logo to backend
  const formData = new FormData();
  formData.append('companyImage', file);

  this.signUpService.uploadLogo(formData).subscribe({
    next: (res) => {
      this.signUpModel.companyLogo = res.logoUrl; 
    },
    error: (err) => {
      console.error('Logo upload failed', err);
    }
  });
}
}



