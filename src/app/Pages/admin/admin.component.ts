import { AfterViewInit, Component, ElementRef, Inject, PLATFORM_ID, Renderer2, ViewChild } from '@angular/core';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { CommonModule, isPlatformBrowser } from '@angular/common';

@Component({
  selector: 'app-admin',
  standalone: true, // ✅ Standalone component
  imports: [CommonModule, ReactiveFormsModule], // ✅ Import ReactiveFormsModule here
  templateUrl: './admin.component.html',
  styleUrls: ['./admin.component.css']
})
// export class AdminComponent {
//   adminForm: FormGroup;
//   showPassword: boolean = false;

//   constructor(private fb: FormBuilder) {
//     this.adminForm = this.fb.group({
//       username: ['', Validators.required],
//       password: ['', Validators.required]
//     });
//   }

//   togglePasswordVisibility() {
//     this.showPassword = !this.showPassword;
//   }

//   onSubmit() {
//     if (this.adminForm.valid) {
//       console.log('Admin Login Data:', this.adminForm.value);
//       // Handle login logic here
//     }
//   }
// }

/////

export class AdminComponent implements AfterViewInit {
onSubmit() {
throw new Error('Method not implemented.');
}
adminForm: any;
togglePasswordVisibility() {
throw new Error('Method not implemented.');
}
  @ViewChild('loginPass') loginPass!: ElementRef;
  @ViewChild('loginEye') loginEye!: ElementRef;
showPassword: any;

  constructor(private renderer: Renderer2) {}

  ngAfterViewInit(): void {
    if (this.loginEye && this.loginPass) {
      this.renderer.listen(this.loginEye.nativeElement, "click", () => {
        const input = this.loginPass.nativeElement as HTMLInputElement;
        input.type = input.type === "password" ? "text" : "password";

        this.renderer.addClass(this.loginEye.nativeElement, "ri-eye-line");
        this.renderer.removeClass(this.loginEye.nativeElement, "ri-eye-off-line");
      });
    }
  }
}
