import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-signin',
  templateUrl: './signIn.component.html',
  styleUrls: ['./signIn.component.css'],
  imports: [FormsModule, CommonModule],
  standalone: true,
})
export class SigninComponent {
  username: string = '';
  password: string = '';

  constructor(
    private authService: AuthService,
    private router: Router,
  ) {}

  onSignin() {
    console.log('Username:', this.username);
    console.log('Password:', this.password);

    this.authService.login(this.username, this.password).subscribe({
      next: (response: any) => {
        console.log('Signin Success:', response);
        this.router.navigate(['/userdashboard']);
      },
      error: (err: any) => {
        console.error('Signin Failed:', err);
        alert('Invalid Username or Password!');
      },
    });
  }
}
