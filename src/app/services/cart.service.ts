import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Vehicle } from '../interface/vehicle';

@Injectable({
  providedIn: 'root',
})
export class CartService {
  private apiUrl = 'http://localhost:8080/cart';
  private rentalUrl = 'http://localhost:8080/rental';

  constructor(private http: HttpClient) {}

  getCart(userId: number): Observable<Vehicle[]> {
    return this.http.get<Vehicle[]>(`${this.apiUrl}/${userId}`);
  }

  addToCart(userId: number, vehicleId: number): Observable<any> {
    const params = new URLSearchParams();
    params.append('userId', userId.toString());
    params.append('vehicleId', vehicleId.toString());

    return this.http.post(
      `${this.apiUrl}/add?${params.toString()}`,
      {},
      { responseType: 'text' },
    );
  }

  removeFromCart(cartId: number): Observable<any> {
    return this.http.delete(`${this.apiUrl}/remove/${cartId}`, {
      responseType: 'json',
    });
  }

  clearCart(userId: number): Observable<any> {
    return this.http.delete(`${this.apiUrl}/clear/${userId}`);
  }

  rentVehicle(userId: number, vehicleId: number): Observable<any> {
    return this.http.post(
      `${this.rentalUrl}/rent/${userId}/${vehicleId}`,
      {},
      { responseType: 'text' },
    );
  }
}
