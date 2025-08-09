import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { SignUp } from '../Models/sign-up';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class SignUpService {

  constructor(private httpclient: HttpClient) {}
  private baseUrl = 'http://localhost:5078/api/Company';


 SignUp(SignUpData: SignUp): Observable<SignUp> 
  {
    return this.httpclient.post<SignUp>(`${this.baseUrl}`, SignUpData);
  }

  uploadLogo(image: FormData): Observable<{ logoUrl: string }> {
    return this.httpclient.post<{ logoUrl: string }>(`${this.baseUrl}/upload-logo`, image);
  }

  validateOtp(data: { email: string; otp: string }): Observable<any> {
    return this.httpclient.post(`${this.baseUrl}/validate-otp`, data);
  }

  setPassword(data: { emailAddress: string; passwordHash: string; confirmPassword: string }): Observable<any> {
    return this.httpclient.post(`${this.baseUrl}/set-password`, data);
  }
}
