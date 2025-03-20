import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-header',
  imports: [CommonModule, FormsModule],
  templateUrl: './header.component.html',
  styleUrls: ['./header.component.css']  // Fixed typo 'styleUrl' to 'styleUrls'
})
export class HeaderComponent implements OnInit {
  user: any = null;
  username: string | null = null;

  constructor(private router: Router, private authService: AuthService) {}

  ngOnInit() {
    this.username = this.authService.getCurrentUsername(); // Fetch the username
    const storedUser = localStorage.getItem('user_id');
    if (storedUser) {
      this.user = JSON.parse(storedUser);
    }
  }

  logout() {
    this.authService.logout();  // Using AuthService's logout method
    alert('Logged out successfully!');
    this.router.navigate(['/signIn']);  // Navigate to sign-in page
  }
}
