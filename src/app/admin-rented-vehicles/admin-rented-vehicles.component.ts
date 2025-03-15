import { Component, OnInit } from '@angular/core';
import { RentalService } from '../services/rental.service';
import { Vehicle } from '../interface/vehicle';
import { CommonModule } from '@angular/common';
import { AdminNavComponent } from "../admin-pof/admin-nav/admin-nav.component"; // ✅ Import this for *ngIf and *ngFor

@Component({
  selector: 'app-admin-rented-vehicles',
  standalone: true, // ✅ Ensure it's a standalone component
  imports: [CommonModule, AdminNavComponent], // ✅ Add CommonModule for *ngIf and *ngFor
  templateUrl: './admin-rented-vehicles.component.html',
  styleUrls: ['./admin-rented-vehicles.component.css']
})
export class AdminRentedVehiclesComponent implements OnInit {
  rentedVehicles :any;

  constructor(private rentalService: RentalService) {}

  ngOnInit(): void {
    this.fetchRentedVehicles();
  }

  fetchRentedVehicles(): void {
   
    this.rentalService.getRentedVehicles().subscribe(
      (data: any) => {
        this.rentedVehicles = data;
        console.log("data returned from service ",this.rentedVehicles);
      },
      (error: any) => {
        console.error('Error fetching rented vehicles:', error);
      }
    );
  }
}
