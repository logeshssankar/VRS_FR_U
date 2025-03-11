
import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface User {
  user_id: number;
  user_name: string;
  email: string;
  license_Number: string;
  security_deposit: number;
}

@Injectable({
  providedIn: 'root',
})
export class UserService {
  private apiUrl = 'http://localhost:8080/User/list';
  private deleteUrl = 'http://localhost:8080/User';
  private updateUrl = 'http://localhost:8080/User';

  constructor(private http: HttpClient) {}

  getUser(): Observable<User[]> {
    return this.http.get<User[]>(this.apiUrl);
  }
  deleteUser(userId: number): Observable<void> {
    return this.http.delete<void>(`${this.deleteUrl}/delete/${userId}`);
  }

  updateUser(userData: User): Observable<User> {
    return this.http.put<User>(`${this.updateUrl}/update`, userData);
  }

  
}
