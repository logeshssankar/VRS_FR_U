import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { VehicleService } from '../../services/vehicle.service';
import { Vehicle } from '../../interface/vehicle';
import { HttpClientModule, HttpClient } from '@angular/common/http';
import {
  FormsModule,
  ReactiveFormsModule,
  FormGroup,
  FormControl,
  Validators,
} from '@angular/forms';
import { catchError } from 'rxjs/operators';
import { throwError } from 'rxjs';
import { VehiclecardComponent } from '../../vehiclecard/vehiclecard.component';
import { AdminNavComponent } from '../admin-nav/admin-nav.component';

declare var bootstrap: any;

@Component({
  selector: 'app-vehicle-list',
  standalone: true,
  imports: [
    CommonModule,
    HttpClientModule,
    FormsModule,
    ReactiveFormsModule,
    AdminNavComponent,
  ],
  templateUrl: './vehicle-list.component.html',
  styleUrls: ['./vehicle-list.component.css'],
})
export class VehicleListComponent implements OnInit {
  vehicles: any;
  updateModal: any;
  addModal: any;
  vehicleForm: FormGroup;
  addVehicleForm: FormGroup;
  selectedVehicleId: number | null = null;
  imagePreview: string | ArrayBuffer | null = null;
  selectedFile: File | null = null;

  filteredVehicles: any;
  searchQuery: string = '';
  vehicleType: string = 'all';
  availability: string = 'all';

  constructor(
    private vehicleService: VehicleService,
    private http: HttpClient,
    private cdRef: ChangeDetectorRef,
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
    this.updateModal = new bootstrap.Modal(
      document.getElementById('updateVehicleModal'),
    );
    this.addModal = new bootstrap.Modal(
      document.getElementById('addVehicleModal'),
    );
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
  openUpdateModal(vehicle: Vehicle) {
    console.log('Opening update modal for vehicle:', vehicle);
    this.selectedVehicleId = vehicle.vehicle_id;
    this.vehicleForm.setValue({
      vehicleName: vehicle.vehicleName,
      vehicleNumber: vehicle.vehicleNumber,
      vehicleType: vehicle.vehicleType,
      totalKm: vehicle.totalKm,
      lastServiceKm: vehicle.lastServiceKm,
      previousServiceAsPerKm: vehicle.previousServiceAsPerKm,
      rentalPrice: vehicle.rentalPrice,
      imageUrl: vehicle.imageUrl || '',
    });
    this.updateModal.show();
  }

  saveUpdatedVehicle() {
    if (this.selectedVehicleId === null) {
      alert('Error: No vehicle selected for update.');
      return;
    }

    const updatedVehicle = {
      ...this.vehicleForm.value,
      vehicle_id: this.selectedVehicleId,
    };

    if (this.selectedFile) {
      this.uploadImage(this.selectedFile).subscribe(
        (response) => {
          if (response.fileUrl) {
            updatedVehicle.imageUrl = response.fileUrl;
          }
          this.updateVehicleData(updatedVehicle);
        },
        (error) => {
          console.error('Image Upload Error:', error);
          alert('Image upload failed!');
        },
      );
    } else {
      this.updateVehicleData(updatedVehicle);
    }
  }

  updateVehicleData(vehicle: any) {
    this.vehicleService
      .updateVehicle(vehicle.vehicle_id, vehicle)
      .subscribe(() => {
        alert('Vehicle updated successfully!');
        this.fetchVehicles();
        this.updateModal.hide();
      });
  }

  deleteVehicle(id: number) {
    if (confirm('Are you sure you want to delete this vehicle?')) {
      this.vehicleService.deleteVehicle(id).subscribe(() => {
        alert('Vehicle deleted successfully!');
        this.fetchVehicles();
      });
    }
  }

  addVehicle() {
    const newVehicle: Vehicle = this.addVehicleForm.value;
    if (this.selectedFile) {
      this.uploadImage(this.selectedFile).subscribe(
        (response) => {
          if (response.fileUrl) {
            newVehicle.imageUrl = response.fileUrl;
          }
          this.saveVehicleData(newVehicle);
        },
        (error) => {
          console.error('Image Upload Error:', error);
          alert('Image upload failed!');
        },
      );
    } else {
      this.saveVehicleData(newVehicle);
    }
  }

  saveVehicleData(vehicle: Vehicle) {
    this.vehicleService.addVehicle(vehicle).subscribe(() => {
      alert('Vehicle added successfully!');
      this.fetchVehicles();
      this.addModal.hide();
    });
  }

  onFileSelected(event: any) {
    const file = event.target.files[0];
    if (file) {
      this.selectedFile = file;
      const reader = new FileReader();
      reader.onload = () => {
        this.imagePreview = reader.result;
      };
      reader.readAsDataURL(file);
    }
  }

  applyFilter() {
    console.log(
      'Filtering with:',
      this.searchQuery,
      this.vehicleType,
      this.availability,
    );

    this.filteredVehicles = this.vehicles.filter(
      (vehicle: {
        vehicleName: string;
        vehicleType: string;
        availability: any;
      }) => {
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

        return matchesSearch && matchesType && matchesAvailability;
      },
    );

    if (
      !this.searchQuery &&
      this.vehicleType === 'all' &&
      this.availability === 'all'
    ) {
      this.filteredVehicles = [...this.vehicles];
    }
  }

  uploadImage(file: File) {
    const formData = new FormData();
    formData.append('file', file);
    return this.http.post<{ fileUrl?: string }>(
      'http://localhost:8080/vehicle/upload',
      formData,
    );
  }
   closeForm(): void {

    this.selectedFile = null;
    this.cdRef.detectChanges();
  }
}
