import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { HttpClient } from '@angular/common/http';
import { Router } from '@angular/router';


@Component({
  selector: 'app-signin',
  templateUrl: './signIn.component.html',
  styleUrls: ['./signIn.component.css'],
  imports: [FormsModule, CommonModule],
  standalone: true
})
export class SigninComponent {
  username: string = '';
  password: string = '';

  constructor(private http: HttpClient, private router: Router) {}  

  onSignin() {
       
      console.log('Username:', this.username);
      console.log('Password:', this.password);
      
      this.http.get(`http://localhost:8080/User/signin/${this.username}/${this.password}`)
        .subscribe(
          (response: any) => {
            console.log('Signin Success:', response);
            localStorage.setItem('user', JSON.stringify(response)); 
            this.router.navigate(['/user-dashboard']); 
          },
          (error) => {
            console.error('Signin Failed:', error);
            alert('Invalid Username or Password!');
          }
        );
    }
  }
