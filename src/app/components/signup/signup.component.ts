import { HttpClient } from '@angular/common/http';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';

@Component({
  selector: 'app-signup',
  templateUrl: './signUp.component.html',
  styleUrls: ['./signUp.component.css'],
  imports: [FormsModule],
  standalone: true
})
export class SignupComponent {
  username: string = '';
  email: string = '';
  password: string = '';

  constructor(private http: HttpClient, private router: Router) {}  

  onSignup() {
    console.log('Username:', this.username);
    console.log('Email:', this.email);
    console.log('Password:', this.password);
    this.http.post('http://localhost:8080/User/signup', {
      user_name: this.username,
      email: this.email,
      password: this.password
    }).subscribe(
      (response: any) => {
        console.log('Signup Success:', response);
        alert('User Registered Successfully!');
        this.router.navigate(['/signIn']);
      },
      (error) => {
        console.error('Signup Failed:', error);
        alert('Username already exists!');
      }
    );
  }
}