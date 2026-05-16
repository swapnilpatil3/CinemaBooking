import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, RouterModule, ActivatedRoute } from '@angular/router';
import { ApiService, ApiSeat } from '../../services/api.service';

@Component({
  selector: 'app-seats',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './seats.html',
  styleUrls: ['./seats.css']
})
export class Seats implements OnInit {
  seatRows: string[] = ['A','B','C','D','E','F','G','H'];
  seatsPerRow = 10;

  seats: ApiSeat[] = [];
  selectedSeats: ApiSeat[] = [];
  totalAmount = 0;
  loading = false;
  error = '';

  activeShowtimeId = 1;
  showId: number | null = null;

  constructor(
    private router: Router,
    private route: ActivatedRoute,
    private api: ApiService
  ) {}

  ngOnInit(): void {
    this.route.paramMap.subscribe(params => {
      const idParam = params.get('id');
      this.showId = idParam ? Number(idParam) : null;
      this.loadSeats();
    });
  }

  loadSeats(): void {
    if (!this.showId) {
      this.buildDemoSeats();
      return;
    }

    this.loading = true;
    this.error = '';
    this.api.getShowSeats(this.showId).subscribe({
      next: seats => {
        this.seats = seats.map(s => ({ ...s, selected: false }));
        this.selectedSeats = [];
        this.calculateTotal();
        this.loading = false;
      },
      error: err => {
        this.error = 'Failed to load seats.';
        this.loading = false;
        console.error(err);
      }
    });
  }

  private buildDemoSeats(): void {
    const vipRows = new Set(['G','H']);
    this.seats = [];
    for (const row of this.seatRows) {
      for (let n = 1; n <= this.seatsPerRow; n++) {
        const id = `${row}${n}`;
        const price = vipRows.has(row) ? 300 : 150;
        this.seats.push({ id, row, number: n, sold: false, price, selected: false });
      }
    }
    this.selectedSeats = [];
    this.calculateTotal();
  }

  toggleSeat(seat: ApiSeat): void {
    if (seat.sold) {
      return;
    }
    seat.selected = !seat.selected;
    const idx = this.selectedSeats.findIndex(s => s.id === seat.id);
    if (idx > -1) {
      this.selectedSeats.splice(idx, 1);
    } else {
      this.selectedSeats.push(seat);
    }
    this.calculateTotal();
  }

  calculateTotal(): void {
    this.totalAmount = this.selectedSeats.reduce((sum, s) => sum + s.price, 0);
  }

  clearSelection(): void {
    this.selectedSeats = [];
    this.seats.forEach(s => s.selected = false);
    this.calculateTotal();
  }

  changeShowtime(id: number): void {
    this.activeShowtimeId = id;
    this.loadSeats();
  }

  confirmBooking(): void {
    if (this.selectedSeats.length === 0) {
      alert('Select seats');
      return;
    }

    if (!this.showId) {
      this.selectedSeats.forEach(s => {
        const idx = this.seats.findIndex(x => x.id === s.id);
        if (idx >= 0) {
          this.seats[idx].sold = true;
        }
      });
      this.clearSelection();
      this.router.navigate(['/booking-success']);
      return;
    }

    const seatIds = this.selectedSeats.map(s => s.id);
    this.api.bookSeats(this.showId, seatIds).subscribe({
      next: () => this.router.navigate(['/booking-success']),
      error: err => {
        alert(err?.error?.message || 'Booking failed.');
        this.loadSeats();
      }
    });
  }
}