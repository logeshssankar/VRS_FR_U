import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Vehicle } from '../interface/vehicle';

@Injectable({
  providedIn: 'root'
})
export class CartService {
  private apiUrl = 'http://localhost:8080/cart';

  constructor(private http: HttpClient) {}

  getCart(userId: number): Observable<Vehicle[]> {
    return this.http.get<Vehicle[]>(`${this.apiUrl}/${userId}`);
  } 

  addToCart(userId: number, vehicleId: number): Observable<any> {
    return this.http.post<any>(`${this.apiUrl}/add?userId=${userId}&vehicleId=${vehicleId}`, {}, { responseType: 'json' });
  }
  
  

  removeFromCart(cartId: number): Observable<any> {
    return this.http.delete(`${this.apiUrl}/remove/${cartId}`);
  }

  clearCart(userId: number): Observable<any> {
    return this.http.delete(`${this.apiUrl}/clear/${userId}`);
  }

  rentVehicle(userId: number, vehicleId: number): Observable<any> {
    return this.http.put(`${this.apiUrl}/rent/${userId}/${vehicleId}`, {}, { responseType: 'text' });
  }
  
}
