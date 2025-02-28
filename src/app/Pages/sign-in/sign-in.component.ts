// import { Component } from '@angular/core';

// @Component({
//   selector: 'app-sign-in',
//   imports: [],
//   templateUrl: './sign-in.component.html',
//   styleUrl: './sign-in.component.css'
// })
// export class SignInComponent {

// }
// const showHiddenPass = (loginPass: string, loginEye: string): void => {
//   const input = document.getElementById(loginPass) as HTMLInputElement | null;
//   const iconEye = document.getElementById(loginEye) as HTMLElement | null;

//   if (!input || !iconEye) {
//     console.error(`Elements with IDs "${loginPass}" or "${loginEye}" not found.`);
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
//   showHiddenPass("login-pass", "login-eye");
// });

