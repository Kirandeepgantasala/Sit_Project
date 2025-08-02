import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class AuthService {

 private  apiURL:string = "http://localhost:8080";
  constructor(private http:HttpClient) { }

  requestPasswordReset(email:string) :Observable<any>{
    return this.http.post(`${this.apiURL}/forgot-password`,{email});
  }

  validateResetToken(token:string):Observable<any>{
    return this.http.get(`${this.apiURL}/validate-reset-token`,{params: {token}});
  }

  resetPassword(token:string, newPwd:string, confirmPwd:string):Observable<any>{
    return this.http.post(`${this.apiURL}/reset-password`,{
      token,
      newPwd,
      confirmPwd
    
    });
  }
  





}

