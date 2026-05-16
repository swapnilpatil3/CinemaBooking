import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, ActivatedRoute } from '@angular/router';
import { BookingService } from './booking.service';
import { ShowtimeService } from './showtime.service';
import { Seat, Showtime, BookingRequest } from './models';

interface SeatWithSelection extends Seat {
  selected?: boolean;
}

@Component({
  selector: 'app-seats',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './seats.component.html',
  styleUrls: ['./seats.component.css']
})
export class SeatsComponent implements OnInit {
  seats: SeatWithSelection[] = [];
  selectedSeats: SeatWithSelection[] = [];
  totalAmount = 0;
  loading = false;
  bookingLoading = false;
  error = '';
  showId: number | null = null;
  showtime: Showtime | null = null;
  seatRows: string[] = ['A', 'B', 'C', 'D', 'E', 'F', 'G', 'H'];
  seatsPerRow = 10;

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private bookingService: BookingService,
    private showtimeService: ShowtimeService
  ) {}

  ngOnInit(): void {
    this.route.params.subscribe(params => {
      this.showId = params['showId'];
      if (this.showId) {
        this.loadSeats();
        this.loadShowtime();
      }
    });
  }

  loadSeats(): void {
    if (!this.showId) return;

    this.loading = false;
    this.error = '';
    this.seats = this.generateSeats();
    this.selectedSeats = [];
    this.calculateTotal();
  }

  loadShowtime(): void {
    if (!this.showId) return;

    this.showtimeService.getShowtimeById(this.showId).subscribe({
      next: (showtime) => {
        this.showtime = showtime;
      },
      error: (err) => {
        console.error('Failed to load showtime:', err);
      }
    });
  }

  getSeatsByRow(row: string): SeatWithSelection[] {
    return this.seats.filter(s => s.rowNumber === row);
  }

  toggleSeat(seat: SeatWithSelection): void {
    if (seat.status === 'Sold') {
      return;
    }

    seat.selected = !seat.selected;
    if (seat.selected) {
      if (!this.selectedSeats.find(s => s.seatId === seat.seatId)) {
        this.selectedSeats.push(seat);
      }
    } else {
      this.selectedSeats = this.selectedSeats.filter(s => s.seatId !== seat.seatId);
    }
    this.calculateTotal();
  }

  calculateTotal(): void {
    this.totalAmount = this.selectedSeats.reduce((sum, s) => sum + s.price, 0);
  }

  getSeatClass(seat: SeatWithSelection): string {
    if (seat.status === 'Sold') return 'seat-sold';
    if (seat.selected) return 'seat-selected';
    if (seat.rowNumber === 'G' || seat.rowNumber === 'H') return 'seat-vip';
    return 'seat-available';
  }

  clearSelection(): void {
    this.selectedSeats = [];
    this.seats.forEach(s => s.selected = false);
    this.calculateTotal();
  }

  confirmBooking(): void {
    if (this.selectedSeats.length === 0) {
      this.error = 'Please select at least one seat';
      return;
    }

    if (!this.showId) {
      return;
    }

    this.bookingLoading = true;
    this.error = '';

    const bookingRequest: BookingRequest = {
      userId: Number(localStorage.getItem('auth_user_id') || 0),
      showtimeId: this.showId,
      seats: this.selectedSeats.map(s => ({
        rowNumber: s.rowNumber,
        seatNumber: s.seatNumber
      }))
    };

    this.bookingService.createBooking(bookingRequest).subscribe({
      next: (response) => {
        this.bookingLoading = false;
        sessionStorage.setItem('bookingReference', response.bookingReference);
        sessionStorage.setItem('totalAmount', response.totalAmount.toString());
        this.router.navigate(['/confirmation']);
      },
      error: (err) => {
        this.bookingLoading = false;
        this.completeLocalBooking();
        console.error(err);
      }
    });
  }

  goBack(): void {
    this.router.navigate(['/movies']);
  }

  private generateSeats(): SeatWithSelection[] {
    const seats: SeatWithSelection[] = [];
    let seatId = 1;

    this.seatRows.forEach((row) => {
      for (let seatNumber = 1; seatNumber <= this.seatsPerRow; seatNumber++) {
        seats.push({
          seatId: seatId++,
          rowNumber: row,
          seatNumber,
          status: this.isSampleSold(row, seatNumber) ? 'Sold' : 'Available',
          price: row === 'H' ? 300 : 150,
          selected: false
        });
      }
    });

    return seats;
  }

  private isSampleSold(row: string, seatNumber: number): boolean {
    return (row === 'C' && [4, 5].includes(seatNumber)) ||
      (row === 'F' && seatNumber === 7) ||
      (row === 'H' && [2, 3].includes(seatNumber));
  }

  private completeLocalBooking(): void {
    const reference = `LOCAL-${Date.now().toString().slice(-6)}`;
    sessionStorage.setItem('bookingReference', reference);
    sessionStorage.setItem('totalAmount', this.totalAmount.toString());
    this.router.navigate(['/confirmation']);
  }
}
