// import { Component } from '@angular/core';

// @Component({
//   selector: 'app-sign-up',
//   imports: [],
//   templateUrl: './sign-up.component.html',
//   styleUrl: './sign-up.component.css'
// })
// export class SignUpComponent {

// }

// const showHiddenPass = (passId: string, eyeId: string): void => {
//   const input = document.getElementById(passId) as HTMLInputElement | null;
//   const iconEye = document.getElementById(eyeId) as HTMLElement | null;

//   if (!input || !iconEye) {
//     console.error(`Elements with IDs "${passId}" or "${eyeId}" not found.`);
//     return;
//   }

//   iconEye.addEventListener("click", () => {
//     if (input.type === "password") {
//       input.type = "text";
//       iconEye.classList.add("ri-eye-line");
//       iconEye.classList.remove("ri-eye-off-line");
//     } else {
//       input.type = "password";
//       iconEye.classList.remove("ri-eye-line");
//       iconEye.classList.add("ri-eye-off-line");
//     }
//   });
// };


// document.addEventListener("DOMContentLoaded", () => {
//   showHiddenPass("signup-pass", "signup-eye");
// });


// showHiddenPass('signup-pass', 'signup-eye');
