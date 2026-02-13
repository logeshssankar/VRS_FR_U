import { Component, OnInit } from '@angular/core';
import { CartService } from '../services/cart.service';
import { Vehicle } from '../interface/vehicle';
import { CommonModule } from '@angular/common';
import { AuthService } from '../services/auth.service';
import { HeaderComponent } from '../CommonComponents/header/header.component';
import { FooterComponent } from '../CommonComponents/footer/footer.component';

@Component({
  selector: 'app-cart',
  standalone: true,
  imports: [CommonModule, HeaderComponent],
  templateUrl: './cart.component.html',
  styleUrls: ['./cart.component.css'],
})
export class CartComponent implements OnInit {
  cart: Vehicle[] = [];
  userId: number | null = null;

  constructor(
    private cartService: CartService,
    private authService: AuthService,
  ) {}
  ngOnInit() {
    this.authService.getUserId().subscribe((id: number | null) => {
      if (id !== null) {
        this.userId = id;
        this.fetchCart();
      }
    });
  }

  fetchCart() {
    if (!this.userId) return;
    this.cartService.getCart(this.userId).subscribe({
      next: (cartData) => {
        console.log('Cart Data:', cartData);
        this.cart = cartData.map((item) => ({
          ...item.vehicle,
          cartId: item.id,
        }));
      },
      error: (err) => console.error('Error fetching cart:', err),
    });
  }

  removeFromCart(cartId: number) {
    this.cartService.removeFromCart(cartId).subscribe({
      next: (response: string) => {
        console.log('Remove Response:', response);
        this.cart = this.cart.filter((v) => v.cartId !== cartId);

        alert(response);
        setTimeout(() => {
          this.fetchCart();
        }, 300);
      },
      error: (err) => {
        console.error('Error removing item from cart:', err);
      },
    });
  }

  rentNow(vehicleId: number) {
    if (!this.userId) {
      alert('User not logged in!');
      return;
    }

    this.cartService.rentVehicle(this.userId, vehicleId).subscribe({
      next: (response) => {
        console.log('Response from server:', response);

        if (response.includes('successfully')) {
          alert('Vehicle rented successfully!');

          const cartItem = this.cart.find((v) => v.vehicle_id === vehicleId);
          if (cartItem) {
            this.removeFromCart(cartItem.cartId);
          }
        } else {
          alert(response);
        }
      },
      error: (err) => {
        console.error('Error renting vehicle:', err);
        alert('You cannot rent this vehicle. please try again later.');
      },
    });
  }
}
