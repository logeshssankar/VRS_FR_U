import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { BehaviorSubject, Observable } from 'rxjs';
import { Router } from '@angular/router';

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private apiUrl = 'http://localhost:8080/User/signin';
  private userIdSubject = new BehaviorSubject<number | null>(null);

  constructor(private http: HttpClient, private router: Router) {
    // Load stored user ID when the service initializes
    const storedUser = localStorage.getItem('user');
    if (storedUser) {
      const user = JSON.parse(storedUser);
      this.userIdSubject.next(user.userId);
    }
  }

  /** Login user and store ID */
  login(username: string, password: string): Observable<any> {
    return new Observable(observer => {
      this.http.get<any>(`${this.apiUrl}/${username}/${password}`).subscribe({
        next: (response) => {
          if (response.userId) {
            localStorage.setItem('user', JSON.stringify(response)); 
            this.userIdSubject.next(response.userId); // Update subject
          }
          observer.next(response);
          observer.complete();
        },
        error: (err) => observer.error(err),
      });
    });
  }

  /** Get User ID as Observable */
  getUserId(): Observable<number | null> {
    return this.userIdSubject.asObservable();
  }

  /** Get User ID Directly (Synchronous) */
  getUserIdSync(): number | null {
    return this.userIdSubject.value;
  }

  /** Logout */
  logout() {
    localStorage.removeItem('user');
    this.userIdSubject.next(null);
    this.router.navigate(['/signin']);
  }
}
