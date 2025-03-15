import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { Router, RouterLink } from '@angular/router';

@Component({
  selector: 'app-header',
  imports: [CommonModule],
  templateUrl: './header.component.html',
  styleUrl: './header.component.css'
})
export class HeaderComponent implements OnInit {
  user: any = null;
  authService: any;

  constructor(private router: Router) {}

  ngOnInit() {
    this.user = JSON.parse(localStorage.getItem('user_id')!);
  }

  logout() {
    console.log("logout-",localStorage.getItem('user_id'))
    localStorage.removeItem('user_id');
    this.user = null;
    this.router.navigate(['/signIn']);
  }

  // logout() {
  //   this.authService.logout();
  //   alert('Logged out successfully!');
  //   window.location.reload(); // Refresh to reflect logout
  // }
  
}