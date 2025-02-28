import { Component, AfterViewInit } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { HomeComponent } from "./Pages/home/home.component";
import { HeaderComponent } from "./CommonComponents/header/header.component";
import { AboutComponent } from "./Pages/about/about.component";
import { FooterComponent } from "./CommonComponents/footer/footer.component";
import { AdminComponent } from "./Pages/admin/admin.component";

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, HeaderComponent, FooterComponent, AdminComponent],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent  {
  // ngAfterViewInit(): void {
  //   if (typeof document !== 'undefined') {
  //     const input = document.getElementById('login-pass') as HTMLInputElement | null;
  //     const iconEye = document.getElementById('login-eye') as HTMLElement | null;

  //     if (input && iconEye) {
  //       iconEye.addEventListener("click", () => {
  //         input.type = input.type === "password" ? "text" : "password";
  //         iconEye.classList.toggle("ri-eye-line");
  //         iconEye.classList.toggle("ri-eye-off-line");
  //       });
  //     }
  //   }
  // }
  title = 'VRS';
}
  

