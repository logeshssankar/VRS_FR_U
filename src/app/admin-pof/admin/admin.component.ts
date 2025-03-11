// import { Component } from '@angular/core';
// import { FormsModule } from '@angular/forms';
// import { CommonModule } from '@angular/common';
// import { HttpClient, HttpClientModule } from '@angular/common/http';

// @Component({
//   selector: 'app-admin-login',
//   templateUrl: './admin.component.html',
//   styleUrls: ['./admin.component.css'],
//   imports: [FormsModule, CommonModule,HttpClientModule],
//   standalone: true
// })
// export class AdminComponent {
//   username: string = '';
//   password: string = '';
//   message: string = '';

//   constructor(private http: HttpClient) { }

//   login() {
//     this.http.post('http://localhost:8080/admin/login', null, {
//       params: { adminName: this.username, password: this.password },
//       responseType: 'text'
//     }).subscribe(
//       response => {
//         this.message = response;
//       },
//       error => {
//         this.message = 'Invalid credentials';
//       }
//     );
//   }

//   onLogin(){}
// }

import { Component } from '@angular/core';
import { HttpClient, HttpClientModule } from '@angular/common/http';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-admin-login',
  templateUrl: './admin.component.html',
  styleUrls: ['./admin.component.css'],
  imports: [FormsModule,CommonModule,HttpClientModule],
  standalone: true
})
export class AdminComponent {
  username: string = '';
  password: string = '';
  message: string = '';

  constructor(private http: HttpClient) { }

  onLogin() {
    const adminCredentials = { admin_name: this.username, password: this.password };

    this.http.post('http://localhost:8080/admin/login', adminCredentials, { responseType: 'text' })
      .subscribe(
        response => {
          this.message = 'Login successful!';
          alert(this.message);
          window.location.href = '/admin-dashboard';  // Redirect after login
        },
        error => {
          this.message = 'Invalid credentials';
          alert(this.message);
        }
      );
  }
}
