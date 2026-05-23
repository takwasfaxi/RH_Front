import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class AuthService {

  private api = 'http://127.0.0.1:8000/api';

  constructor(private http: HttpClient) {}

  login(data: any) {
    return this.http.post(`${this.api}/login`, data);
  }

  verify2fa(data: any) {
    return this.http.post(`${this.api}/verify-2fa`, data);
  }

  forgotPassword(data: any) {
    return this.http.post(`${this.api}/forgot-password`, data);
  }

  resetPassword(data: any) {
    return this.http.post(`${this.api}/reset-password`, data);
  }

  logout() {
    return this.http.post(`${this.api}/logout`, {});
  }
}