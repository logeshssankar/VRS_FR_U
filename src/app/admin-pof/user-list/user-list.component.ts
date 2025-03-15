import { Component, OnInit } from '@angular/core';
import { UserService, User } from '../../services/user.service';
import { CommonModule } from '@angular/common';
import { FormsModule, ReactiveFormsModule, FormGroup, FormControl } from '@angular/forms';
import { AdminNavComponent } from "../admin-nav/admin-nav.component";

@Component({
  selector: 'app-user-list',
  standalone:true,
  imports: [CommonModule, FormsModule, ReactiveFormsModule, AdminNavComponent],
  templateUrl: './user-list.component.html',
  styleUrls: ['./user-list.component.css'],
})
export class UserListComponent implements OnInit {
  users: User[] = [];
  updateForm: FormGroup;
  selectedUser: User | null=null;

  constructor(private userService: UserService) {
    this.updateForm = new FormGroup({
      user_id: new FormControl(null),
      userName: new FormControl(''),
      email: new FormControl(''),
      license_Number: new FormControl(''),
      security_deposit: new FormControl(''),
    });
  } 
  ngOnInit() {
    this.fetchUsers();
  }
  fetchUsers() {
    this.userService.getUser().subscribe((data) => {
      this.users = data;
    });
  }



  setDefaultImage(event: Event) {
    (event.target as HTMLImageElement).src = 'public/Imgs/user_logo.png';
  }

  deleteUser(userId: number) {
    if (confirm('Are you sure you want to delete this user?')) {
      this.userService.deleteUser(userId).subscribe({
        next: () => {
          alert('User deleted successfully!');
          this.fetchUsers();
        },
        error: (err:any) => {
          console.error('Error deleting user:', err);
          alert('Failed to delete user.');
        },
      });
    }
  }
  openUpdateModal(user: User) {
    this.selectedUser = user;
    this.updateForm.patchValue({
      user_id: user.user_id || null,
      userName: user.userName || '',
      email: user.email || '',
      license_Number: user.license_Number || '',
      security_deposit: user.security_deposit || '',
    });
    console.log("Selected User: ", user);
    console.log("Form Values Before Update: ", this.updateForm.value);
  }
    
  updateUser() {
    if (!this.selectedUser) {
      alert('No user selected for update.');
      console.log("Updated User Data: ",this.updateUser);
      return;
    }

    const updatedUser = { ...this.updateForm.value };

    this.userService.updateUser(updatedUser).subscribe({
      next: () => {
        alert('User updated successfully!');
        this.fetchUsers();  // ✅ Refresh user list
        this.selectedUser = null;
      },
    
      error: (err:any) => {
        console.error('Error updating user:', err);
        alert('Failed to update user.');
      },
    });
  }
}
  

//   ngOnInit() {
//     this.userService.getUser().subscribe((data) => { // ✅ Corrected method call
//       this.users = data;
//     });
//   }
// }
