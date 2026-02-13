import { HttpClient } from '@angular/common/http';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';

@Component({
  selector: 'app-signup',
  templateUrl: './signUp.component.html',
  styleUrls: ['./signUp.component.css'],
  imports: [FormsModule],
  standalone: true,
})
export class SignupComponent {
  username: string = '';
  email: string = '';
  password: string = '';

  constructor(
    private http: HttpClient,
    private router: Router,
  ) {}

  onSignup() {
    this.http
      .post('http://localhost:8080/User/signup', {
        userName: this.username,
        email: this.email,
        password: this.password,
      })
      .subscribe({
        next: (response: any) => {
          console.log('Signup Success:', response);
          alert('User Registered Successfully!');
          this.router.navigate(['/signIn']);
        },
        error: (error) => {
          console.error('Signup Failed:', error);
          alert(error.error?.error || 'Signup failed! Please try again.');
        },
      });
  }
}
