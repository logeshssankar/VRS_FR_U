import { Component, AfterViewInit } from '@angular/core';
import { Router, RouterOutlet } from '@angular/router';
import { HomeComponent } from "./Pages/home/home.component";
import { HeaderComponent } from "./CommonComponents/header/header.component";
import { AboutComponent } from "./Pages/about/about.component";
import { FooterComponent } from "./CommonComponents/footer/footer.component";
import { SignupComponent } from './components/signup/signup.component';
import { SigninComponent } from './components/signin/signin.component';
import { VehiclecardComponent } from "./vehiclecard/vehiclecard.component";

// import { SignupComponent } from './components/signup/signup.component';


@Component({
  selector: 'app-root',
  imports: [RouterOutlet, HeaderComponent, VehiclecardComponent],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent  {
  title = 'VRS';
  isLoginPage = false;

  constructor(private router: Router) {
    // Listen for route changes
    this.router.events.subscribe(() => {
      this.isLoginPage = this.router.url.includes('/login'); // Adjust the URL path accordingly
    });
  }
}

  

