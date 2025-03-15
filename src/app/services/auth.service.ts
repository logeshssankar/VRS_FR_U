import { Injectable } from '@angular/core';
import { HttpClient, provideHttpClient } from '@angular/common/http';
import { BehaviorSubject, map, Observable, of } from 'rxjs';
import { Router } from '@angular/router';
import { bootstrapApplication } from '@angular/platform-browser';
import { AppComponent } from '../app.component';

@Injectable({
  providedIn: 'root'
})


export class AuthService {
  private apiUrl = 'http://localhost:8080/User/signin';
  private Url = 'http://localhost:8080/admin/login'; 
  private userIdSubject = new BehaviorSubject<number | null>(null);
  // currentUsername!: string | null;
  

  constructor(private http: HttpClient) {}

  loginadmin(adminName: string, password: string): Observable<any> {
    return this.http.post(this.Url, { adminName, password }, { responseType: 'text' });
  }
  
  
  login(userName: string, password: string): Observable<any> {
    return this.http.post<any>(`${this.apiUrl}`, { userName, password }).pipe(
      map(response => {
        if (response && response.user_id) {
          localStorage.setItem('user_id', response.user_id);
          this.userIdSubject.next(response.user_id);
        }
        return response;
      })
    );
  }

  // getCurrentUser(): string | null {
  //   return this.currentUsername;  // Fetch username when needed
  // }

  getUserId(): Observable<number | null> {
    const storedUserId = localStorage.getItem('user_id');
    if (storedUserId) {
      this.userIdSubject.next(Number(storedUserId));
    }
    return this.userIdSubject.asObservable();
  }


  // getUserId(): Observable<number | null> {
  //   return of(typeof window !== 'undefined' ? 
  //     (localStorage.getItem('user_id') ? parseInt(localStorage.getItem('user_id')!, 10) : null) 
  //     : null);
  // }
  
  logout() {
    console.log("logout-",localStorage.getItem('user_id'))
    localStorage.removeItem('user_id');
    this.userIdSubject.next(null);
  }
}