import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Vehicle } from '../interface/vehicle';

@Injectable({
  providedIn: 'root'
})
export class VehicleService {
  private apiUrl = 'http://localhost:8080/vehicle/list';  
  private deleteUrl = 'http://localhost:8080/vehicle/delete'; 
  private updateUrl = 'http://localhost:8080/vehicle/update';
  private addUrl = 'http://localhost:8080/vehicle';
  // private uploadImageUrl= 'http://localhost:8080/uploadImage';

  constructor(private http: HttpClient) {}

  getVehicles(): Observable<Vehicle[]> {
    return this.http.get<Vehicle[]>(this.apiUrl);
  }

  deleteVehicle(id: number): Observable<any> {
    return this.http.delete<string>(`${this.deleteUrl}/${id}`);
  }

  updateVehicle(id: number, updatedVehicle: Vehicle): Observable<any> {
    return this.http.put<string>(`${this.updateUrl}/${id}`, updatedVehicle);
  }

  addVehicle(vehicle: Vehicle): Observable<Vehicle> {
    return this.http.post<Vehicle>(`${this.addUrl}/add`, vehicle);
  }
  
  // uploadImage(fileData: FormData) {
  //   return this.http.post<string>(`${this.uploadImageUrl}`, fileData);
  // }
  

  
  
  
}
