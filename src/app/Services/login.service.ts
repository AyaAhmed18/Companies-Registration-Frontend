import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Login } from '../Models/login';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class LoginService {

  constructor(private httpclient: HttpClient) {}
  private baseUrl = 'http://localhost:5078/api/Company';

  Login(LoginData: Login): Observable<Login> 
  {
    return this.httpclient.post<Login>(`${this.baseUrl}/login`, LoginData);
  }
}
