import { Component, OnInit } from '@angular/core';
import { HeaderComponent } from "../CommonComponents/header/header.component";
import { RentalService } from '../services/rental.service';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { AuthService } from '../services/auth.service';

@Component({
  selector: 'app-order',
  standalone: true, // Mark as standalone
  imports: [CommonModule, FormsModule, HeaderComponent], // Correct order
  templateUrl: './order.component.html',
  styleUrls: ['./order.component.css']
})

export class OrderComponent implements OnInit{
extendRental(arg0: any) {
throw new Error('Method not implemented.');
}

  rentedVehicles :any = [];
  
  userId: number | null = null;

  constructor(private rentalService: RentalService, private authService: AuthService) {}

  ngOnInit(): void {
    this.authService.getUserId().subscribe((id) => {
      if (id !== null) {
        this.userId = id;
        this.fetchRentedVehicles(id);
        console.log("not fetched")
      }
    });
  }
  

  fetchRentedVehicles(userId: number): void {
    this.rentalService.getUserRentals(userId).subscribe(
      (data: any) => {
        this.rentedVehicles = data.map((rental: any) => ({
          ...rental,
          damageLabel: '',         // Initialize damage label
          kilometersDriven: 0      // Initialize kilometers driven
        }));
      },
      (error: any) => {
        console.error('Error fetching rented vehicles:', error);
      }
    );
  }
  returnVehicle(rentalId: number, vehicleId: number, damageLabel: string, kilometersDriven: number): void {
    if (!damageLabel || kilometersDriven < 0) {
      alert("Please enter valid damage details and kilometers driven.");
      return;
    }

    this.rentalService.returnVehicle(rentalId, vehicleId, damageLabel, kilometersDriven).subscribe(
      (response: any) => {
        alert("Vehicle returned successfully!");
        this.fetchRentedVehicles(this.userId!); // Refresh the list after returning
      },
      (error: any) => {
        console.error('Error returning vehicle:', error);
      }
    );
  }
}
