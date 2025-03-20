import { Component } from '@angular/core';
import { HeaderComponent } from "../../CommonComponents/header/header.component";
import { FooterComponent } from "../../CommonComponents/footer/footer.component";

@Component({
  selector: 'app-feedback',
  imports: [HeaderComponent, FooterComponent],
  templateUrl: './feedback.component.html',
  styleUrl: './feedback.component.css'
})
export class FeedbackComponent {

}
