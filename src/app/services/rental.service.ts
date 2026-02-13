import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Vehicle } from '../interface/vehicle';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class RentalService {
  private rentalUrl = 'http://localhost:8080/rental/admin/all-rentals';
  private returnUrl = 'http://localhost:8080/rental/return';

  constructor(private http: HttpClient) {}

  getRentedVehicles(): Observable<Vehicle[]> {
    return this.http.get<any[]>(`${this.rentalUrl}`);
  }

  getUserRentals(userId: number): Observable<any[]> {
    return this.http.get<any[]>(
      `http://localhost:8080/rental/user/${userId}/rentals`,
    );
  }

  returnVehicle(
    rentalId: number,
    vehicleId: number,
    damageLabel: string,
    kilometersDriven: number,
  ): Observable<any> {
    const params = { damageLabel, kilometersDriven };
    return this.http.post(
      `${this.returnUrl}/${rentalId}/${vehicleId}`,
      {},
      { params, responseType: 'text' },
    );
  }

  extendRental(rentalId: number): Observable<any> {
    return this.http.put(
      `http://localhost:8080/rental/extend/${rentalId}`,
      {},
      { responseType: 'json' },
    );
  }
}
