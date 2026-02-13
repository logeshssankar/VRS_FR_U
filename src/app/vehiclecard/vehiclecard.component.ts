import { Component, Input, OnInit } from '@angular/core';
import { Vehicle } from '../interface/vehicle';
import { CommonModule } from '@angular/common';
import { HttpClient, HttpClientModule } from '@angular/common/http';
import {
  FormControl,
  FormGroup,
  FormsModule,
  ReactiveFormsModule,
  Validators,
} from '@angular/forms';
import { VehicleService } from '../services/vehicle.service';
import bootstrap from '../../main.server';
import { CartService } from '../services/cart.service';
import { AuthService } from '../services/auth.service';
import { HeaderComponent } from '../CommonComponents/header/header.component';

@Component({
  selector: 'app-vehiclecard',
  standalone: true,
  imports: [
    CommonModule,
    HttpClientModule,
    FormsModule,
    ReactiveFormsModule,
    HeaderComponent,
  ],
  templateUrl: './vehiclecard.component.html',
  styleUrls: ['./vehiclecard.component.css'],
})
export class VehiclecardComponent implements OnInit {
  userId: number | null = null;

  vehicle: any;
  cartservice: any;
  vehicles: Vehicle[] = [];
  updateModal: any;
  addModal: any;
  vehicleForm: FormGroup;
  addVehicleForm: FormGroup;
  selectedVehicleId: number | null = null;
  imagePreview: string | ArrayBuffer | null = null;
  selectedFile: File | null = null;

  filteredVehicles = [...this.vehicles];
  searchQuery: string = '';
  vehicleType: string = 'all';
  availability: string = 'all';
  minPrice: number = 0;
  maxPrice: number = 10000;

  constructor(
    private vehicleService: VehicleService,
    private http: HttpClient,
    private cartService: CartService,
    private authService: AuthService,
  ) {
    this.vehicleForm = new FormGroup({
      vehicleName: new FormControl('', Validators.required),
      vehicleNumber: new FormControl('', Validators.required),
      vehicleType: new FormControl('', Validators.required),
      totalKm: new FormControl(0, Validators.required),
      lastServiceKm: new FormControl(0, Validators.required),
      previousServiceAsPerKm: new FormControl(0, Validators.required),
      rentalPrice: new FormControl(0, Validators.required),
      imageUrl: new FormControl(''),
    });

    this.addVehicleForm = new FormGroup({
      vehicleName: new FormControl('', Validators.required),
      vehicleNumber: new FormControl('', Validators.required),
      vehicleType: new FormControl('', Validators.required),
      totalKm: new FormControl(0, Validators.required),
      lastServiceKm: new FormControl(0, Validators.required),
      previousServiceAsPerKm: new FormControl(0, Validators.required),
      rentalPrice: new FormControl(0, Validators.required),
      imageUrl: new FormControl(''),
    });
  }

  ngOnInit(): void {
    this.fetchVehicles();
    this.authService.getUserId().subscribe({
      next: (data: number | null) => {
        console.log(' this.userId', this.userId);
        this.userId = data;
      },
    });
  }

  fetchVehicles(): void {
    this.vehicleService.getVehicles().subscribe({
      next: (data) => {
        this.vehicles = data;
        this.filteredVehicles = [...data];
      },
      error: (err) => console.error('Error fetching vehicles', err),
    });
  }

  addTocart(vehicleId: number) {
    if (!this.userId) return alert('User not logged in!');
    this.cartService.addToCart(this.userId, vehicleId).subscribe({
      next: (response) => {
        console.log('Vehicle added to cart:', response);
        alert('Vehicle added to cart successfully!');
      },
      error: (err) => {
        console.error('Error adding to cart:', err);
        alert('Failed to add vehicle to cart.');
      },
    });
  }

  applyFilter() {
    console.log(
      'Filtering with:',
      this.searchQuery,
      this.vehicleType,
      this.availability,
      this.minPrice,
      this.maxPrice,
    );

    this.filteredVehicles = this.vehicles.filter((vehicle) => {
      const matchesSearch =
        !this.searchQuery ||
        vehicle.vehicleName
          .toLowerCase()
          .includes(this.searchQuery.toLowerCase());
      const matchesType =
        this.vehicleType === 'all' ||
        vehicle.vehicleType.toLowerCase() === this.vehicleType.toLowerCase();
      const matchesAvailability =
        this.availability === 'all' ||
        (this.availability === 'available' && vehicle.availability) ||
        (this.availability === 'not-available' && !vehicle.availability);
      const matchesPrice =
        vehicle.rentalPrice >= this.minPrice &&
        vehicle.rentalPrice <= this.maxPrice;

      return (
        matchesSearch && matchesType && matchesAvailability && matchesPrice
      );
    });

    if (
      !this.searchQuery &&
      this.vehicleType === 'all' &&
      this.availability === 'all' &&
      this.minPrice === 0 &&
      this.maxPrice === 10000
    ) {
      this.filteredVehicles = [...this.vehicles];
    }
  }
}
