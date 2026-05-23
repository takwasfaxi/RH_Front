import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { BehaviorSubject, Observable, tap } from 'rxjs';
import { environment } from '../../../environments/environment';
import { User } from '../models/user.model';

import { LoginData, RegisterData, Verify2FAData } from '../models/auth.model';

@Injectable({
  providedIn: 'root',
})
export class AuthService {

  private api = environment.apiUrl;
  private tokenKey = 'token';
  private currentUserSubject = new BehaviorSubject<User | null>(null);



  currentUser$ = this.currentUserSubject.asObservable();

  constructor(private http: HttpClient) {}

  
  login(loginobj: LoginData): Observable<any> {
    return this.http.post(`${this.api}/login`, loginobj);
  }


  
  verify2fa(
  verifobj: Verify2FAData
): Observable<any> {

 return this.http.post<any>(
   `${this.api}/verify-2fa`,
   verifobj
 )
 .pipe(

  tap(res=>{

   console.log(
     "BACKEND VERIFY RESPONSE",
     res
   );

   const token =

     res.token ||

     res.access_token ||

     res.body?.token ||

     res.body?.access_token ||

     res.data?.token ||

     res.data?.access_token;

   console.log(
     "TOKEN DETECTED",
     token
   );

   if(token){

     this.setToken(token);

   }

   if(res.user){

     this.currentUserSubject.next(
       res.user
     );

   }

  })

 );

}

  register(registerobj: RegisterData): Observable<any> {
    return this.http.post(`${this.api}/register`, registerobj);
  }

  getMe(): Observable<User> {
    return this.http.get<User>(`${this.api}/user`)
      .pipe(
        tap(user => this.currentUserSubject.next(user))
      );
  }

  setToken(token: string): void {
    localStorage.setItem(this.tokenKey, token);
  }

  getToken(): string | null {
    return localStorage.getItem(this.tokenKey);
  }

  isAuthenticated(): boolean {
    return !!this.getToken();
  }

  logout(): void {

  localStorage.removeItem(this.tokenKey);

  localStorage.removeItem('user');

  this.currentUserSubject.next(null);

}

forgotPassword(email: string) {
  return this.http.post(`${this.api}/forgot-password`, { email });
}
resetPassword(data: any) {
  return this.http.post(`${this.api}/reset-password`, data);
}

getCurrentUser(): User | null {

  const memoryUser =
    this.currentUserSubject.value;

  if (memoryUser) {

    return memoryUser;

  }

  const localUser =
    localStorage.getItem('user');

  if (localUser) {

    const parsed =
      JSON.parse(localUser);

    this.currentUserSubject.next(parsed);

    return parsed;

  }

  return null;

}
 initAuth(): void {
  const token = this.getToken();
  if (token) {
    this.getMe().subscribe();
  }
}
}