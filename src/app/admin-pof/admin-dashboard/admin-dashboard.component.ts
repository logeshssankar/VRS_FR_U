import { Component } from '@angular/core';
import { AdminNavComponent } from "../admin-nav/admin-nav.component";
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-admin-dashboard',
  standalone:true,
  imports: [AdminNavComponent,FormsModule , ReactiveFormsModule, CommonModule, RouterLink],
  templateUrl: './admin-dashboard.component.html',
  styleUrl: './admin-dashboard.component.css'
})
export class AdminDashboardComponent {
imagePreview: any;
showButton: boolean = false;

onFileSelected($event: Event) {
throw new Error('Method not implemented.');
}
addVehicleForm: any;

// toggleButton() {
//   this.showButton = !this.showButton;
// }


}
