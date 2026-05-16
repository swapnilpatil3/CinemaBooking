import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, Router } from '@angular/router';

@Component({
  selector: 'app-booking-success',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './booking-success.html',
  styleUrls: ['./booking-success.css']
})
export class BookingSuccess {
  movieTitle = '';
  seats = '';

  constructor(private route: ActivatedRoute, private router: Router) {
    this.movieTitle = this.route.snapshot.queryParamMap.get('title') || 'your movie';
    this.seats = this.route.snapshot.queryParamMap.get('seats') || '';
  }

  backToMovies(): void {
    this.router.navigate(['/movies']);
  }
}
