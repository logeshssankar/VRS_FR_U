import { Component } from '@angular/core';
import { AuthService } from '../../app/services/auth.service';
import { HeaderComponent } from "../CommonComponents/header/header.component";
import { HomeComponent } from "../Pages/home/home.component";
import { FooterComponent } from "../CommonComponents/footer/footer.component";

@Component({
  selector: 'app-user-dashboard',
  templateUrl: './user-dashboard.component.html',
  styleUrls: ['./user-dashboard.component.css'],
  imports: [HeaderComponent]
})
export class UserDashboardComponent {
  username: string | null = null;

  constructor(private authService: AuthService) {}

  // ngOnInit() {
  //   this.username = this.authService.getCurrentUser();
  // }
}
