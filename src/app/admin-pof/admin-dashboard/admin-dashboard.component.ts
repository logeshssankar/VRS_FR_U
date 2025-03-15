import { Component } from '@angular/core';
import { AdminNavComponent } from "../admin-nav/admin-nav.component";

@Component({
  selector: 'app-admin-dashboard',
  imports: [AdminNavComponent],
  templateUrl: './admin-dashboard.component.html',
  styleUrl: './admin-dashboard.component.css'
})
export class AdminDashboardComponent {
imagePreview: any;
onFileSelected($event: Event) {
throw new Error('Method not implemented.');
}
addVehicleForm: any;

}
