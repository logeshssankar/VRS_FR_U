import { Component } from '@angular/core';
import { HttpClient, HttpClientModule } from '@angular/common/http';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-admin-login',
  templateUrl: './admin.component.html',
  styleUrls: ['./admin.component.css'],
  imports: [FormsModule, CommonModule, HttpClientModule],
  standalone: true,
})
export class AdminComponent {
  adminName: string = '';
  password: string = '';
  message: string = '';

  constructor(private adminAuthService: AuthService) {}

  onLogin() {
    console.log(this.adminName);
    console.log(this.password);
    this.adminAuthService.loginadmin(this.adminName, this.password).subscribe(
      (response) => {
        this.message = 'Login successful!';
        alert(this.message);
        window.location.href = '/admindashboard';
      },
      (error) => {
        console.log(error);
        this.message = 'Invalid credentials';
        alert(this.message);
      },
    );
  }
}
