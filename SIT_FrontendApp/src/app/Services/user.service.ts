import { Injectable } from '@angular/core';
import { User } from '../Models/User';
import { Observable } from 'rxjs/internal/Observable';
import { HttpClient } from '@angular/common/http';

@Injectable({
  providedIn: 'root'
})
export class UserService {

  private baseURL = "http://localhost:8080";
  constructor(private http:HttpClient) { }

  register(user:User):Observable<String>{
    return this.http.post(`${this.baseURL}/register`, user, {responseType:'text'});

  }

  login(user:User):Observable<String>{
    return this.http.post(`${this.baseURL}/login`, user, {responseType:'text'});

  }
}

