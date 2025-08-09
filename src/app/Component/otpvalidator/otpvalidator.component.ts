// Component TypeScript
import { Component, ViewChildren, QueryList, ElementRef, AfterViewInit } from '@angular/core';
import { SignUpService } from '../../Services/sign-up.service';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-otpvalidator',
  imports: [FormsModule, CommonModule],
  templateUrl: './otpvalidator.component.html',
  styleUrl: './otpvalidator.component.css'
})
export class OTPvalidatorComponent implements AfterViewInit {
  @ViewChildren('otpInput') otpInputs!: QueryList<ElementRef>;
  
  otpArray: string[] = ['', '', '', '', '', ''];
  email: string = '';

  constructor(private signUpService: SignUpService, private router: Router) {
    const nav = this.router.getCurrentNavigation();
    const state = nav?.extras.state as { email: string };
    this.email = state?.email || '';
  }

  ngAfterViewInit() {
    // Focus on first input after view init
    if (this.otpInputs.length > 0) {
      this.otpInputs.first.nativeElement.focus();
    }
  }

  get otp(): string {
    return this.otpArray.join('');
  }

  onInput(event: Event, index: number) {
    const input = event.target as HTMLInputElement;
    let value = input.value;

    // Remove non-digits and take only the last entered digit
    const digits = value.replace(/[^0-9]/g, '');
    
    if (digits.length > 0) {
      // Take the last digit entered
      const newDigit = digits[digits.length - 1];
      this.otpArray[index] = newDigit;
      input.value = newDigit; // Ensure input shows only one digit
      
      // Move to next input
      if (index < this.otpArray.length - 1) {
        this.otpInputs.toArray()[index + 1].nativeElement.focus();
      }
    } else {
      // If no digits, clear the field
      this.otpArray[index] = '';
      input.value = '';
    }
  }

  onKeyDown(event: KeyboardEvent, index: number) {
    const input = event.target as HTMLInputElement;
    
    if (event.key === 'Backspace') {
      event.preventDefault();
      
      if (this.otpArray[index]) {
        // Clear current field
        this.otpArray[index] = '';
        input.value = '';
      } else if (index > 0) {
        // Move to previous field and clear it
        const prevInput = this.otpInputs.toArray()[index - 1].nativeElement;
        this.otpArray[index - 1] = '';
        prevInput.value = '';
        prevInput.focus();
      }
    }
    
    // Arrow key navigation
    if (event.key === 'ArrowLeft' && index > 0) {
      this.otpInputs.toArray()[index - 1].nativeElement.focus();
    }
    
    if (event.key === 'ArrowRight' && index < this.otpArray.length - 1) {
      this.otpInputs.toArray()[index + 1].nativeElement.focus();
    }
    
    // Prevent default for number keys if field is already filled
    if (/^[0-9]$/.test(event.key) && this.otpArray[index]) {
      event.preventDefault();
      // Replace current digit with new one
      this.otpArray[index] = event.key;
      input.value = event.key;
      
      // Move to next field
      if (index < this.otpArray.length - 1) {
        this.otpInputs.toArray()[index + 1].nativeElement.focus();
      }
    }
  }

  onPaste(event: ClipboardEvent, index: number) {
    event.preventDefault();
    const pastedText = event.clipboardData?.getData('text') || '';
    const digits = pastedText.replace(/[^0-9]/g, '');
    
    if (digits.length > 0) {
      // Fill inputs starting from current index
      for (let i = 0; i < digits.length && (index + i) < this.otpArray.length; i++) {
        this.otpArray[index + i] = digits[i];
        this.otpInputs.toArray()[index + i].nativeElement.value = digits[i];
      }
      
      // Focus on next empty field or last field
      const nextIndex = Math.min(index + digits.length, this.otpArray.length - 1);
      this.otpInputs.toArray()[nextIndex].nativeElement.focus();
    }
  }

  onFocus(event: FocusEvent) {
    // Select all text when input is focused
    (event.target as HTMLInputElement).select();
  }

  validateOtp() {
    if (this.otp.length !== 6) {
      alert('Please enter complete OTP');
      return;
    }

    this.signUpService.validateOtp({ email: this.email, otp: this.otp }).subscribe({
      next: () => {
        alert('OTP verified successfully!');
        this.router.navigate(['/set-password'], { state: { email: this.email } });
      },
      error: (error) => {
        alert(error.error || 'Invalid OTP');
      }
    });
  }
}

