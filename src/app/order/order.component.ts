import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { HeaderComponent } from "../CommonComponents/header/header.component";
import { RentalService } from '../services/rental.service';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { AuthService } from '../services/auth.service';

@Component({
  selector: 'app-order',
  standalone: true, 
  imports: [CommonModule, FormsModule, HeaderComponent], 
  templateUrl: './order.component.html',
  styleUrls: ['./order.component.css']
})

export class OrderComponent implements OnInit{

  rentedVehicles :any = [];
  
  userId: number | null = null;


  selectedRental: any = null;
  extendDays: number = 0; // Track the number of extended days
  showExtendForm: boolean = false;

  constructor(private rentalService: RentalService, private authService: AuthService,private cdRef: ChangeDetectorRef) {}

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
          damageLabel: '',         
          kilometersDriven: 0      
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
        // Handle both JSON and text responses
        const message = typeof response === 'string' ? response : response?.message;
        alert(message);
        this.fetchRentedVehicles(this.userId!);
      },
      (error: any) => {
        console.error('Error returning vehicle:', error);
      }
    );
  }
  


  openExtendForm(rental: any): void {
    console.log("Opening popup for:", rental.vehicle.vehicleName);  // ✅ Debugging
    this.selectedRental = { ...rental };
    this.extendDays = 0;
    this.showExtendForm = true;
    this.cdRef.detectChanges(); // ✅ Force UI update
  }
  
  closeExtendForm(): void {
    this.showExtendForm = false;
    this.selectedRental = null;
    this.cdRef.detectChanges();  // ✅ Force UI update
  }
  

  extendRental(): void {
    if (!this.selectedRental) return;
  
    if (this.extendDays >= 3) {
      alert("Only three days allowed for extension.");
      return;
    }
  
    this.rentalService.extendRental(this.selectedRental.rentalId).subscribe(
      (response: any) => {
        alert(response.message);
        
        // Increment extend days
        this.extendDays++;
  
        // Update return date dynamically
        let currentReturnDate = new Date(this.selectedRental.rentalEnd);
        currentReturnDate.setDate(currentReturnDate.getDate() + 1);
        this.selectedRental.rentalEnd = currentReturnDate.toISOString().split('T')[0];
  
        this.fetchRentedVehicles(this.userId!);
      },
      (error: any) => {
        console.error('Error extending rental:', error);
      }
    );
  }
  
}
