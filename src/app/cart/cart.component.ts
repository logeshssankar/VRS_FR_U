import { Component, OnInit } from '@angular/core';
import { CartService } from '../services/cart.service';
import { Vehicle } from '../interface/vehicle';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-cart',
  standalone:true,
  imports:[CommonModule],
  templateUrl: './cart.component.html',
  styleUrls: ['./cart.component.css']
})
export class CartComponent implements OnInit {
  cart: Vehicle[] = [];
  userId: number = 15;

  constructor(private cartService: CartService) {}
  ngOnInit() {
    this.fetchCart();
  }

  fetchCart() {
    this.cartService.getCart(this.userId).subscribe({
      next: (cartData) => {
        console.log("Cart Data:", cartData);
        
        // Extract only the vehicle details
        this.cart = cartData.map(item => item.vehicle);  
        
        console.log("Processed Cart Data:", this.cart);
      },
      error: (err) => console.error("Error fetching cart:", err)
    });
  }

  // addTocart(vehicleId: number) {
  //   this.cartService.addToCart(this.userId, vehicleId).subscribe({
  //     next: (response) => {
  //       console.log("Vehicle added to cart:", response);
  //       this.fetchCart(); // Refresh cart after adding
  //     },
  //     error: (err) => console.error("Error adding vehicle to cart:", err)
  //   });
  // }

  
  



  removeFromCart(vehicleId: number) {
    this.cartService.removeFromCart(vehicleId).subscribe(() => {
      this.cart = this.cart.filter(v => v.vehicle_id !== vehicleId);
    });
  }


  rentNow(vehicleId: number) {
    this.cartService.rentVehicle(this.userId, vehicleId).subscribe({
      next: (response) => {
        console.log("Vehicle rented successfully:", response);
        alert("Vehicle rented successfully!");
        this.removeFromCart(vehicleId); // Refresh the cart after renting
      },
      error: (err) => {
        console.error("Error renting vehicle:", err);
        alert("Failed to rent vehicle.");
      }
    });
  }
}  
