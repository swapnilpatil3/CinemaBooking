import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';

@Component({
  selector: 'app-confirmation',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './confirmation.component.html',
  styleUrls: ['./confirmation.component.css']
})
export class ConfirmationComponent implements OnInit {
  bookingReference: string | null = null;
  totalAmount: number = 0;

  constructor(private router: Router) {}

  ngOnInit(): void {
    this.bookingReference = sessionStorage.getItem('bookingReference');
    const amount = sessionStorage.getItem('totalAmount');
    this.totalAmount = amount ? parseInt(amount, 10) : 0;

    if (!this.bookingReference) {
      this.router.navigate(['/movies']);
    }
  }

  printTicket(): void {
    window.print();
  }

  downloadTicket(): void {
    alert('Ticket download feature coming soon!');
  }

  goToHome(): void {
    sessionStorage.removeItem('bookingReference');
    sessionStorage.removeItem('totalAmount');
    this.router.navigate(['/movies']);
  }
}
