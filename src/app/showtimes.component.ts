import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, ActivatedRoute } from '@angular/router';
import { ShowtimeService } from './showtime.service';
import { Showtime, Movie } from './models';

@Component({
  selector: 'app-showtimes',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './showtimes.component.html',
  styleUrls: ['./showtimes.component.css']
})
export class ShowtimesComponent implements OnInit {
  movie: Movie | null = null;
  showtimes: Showtime[] = [];
  uniqueDates: string[] = [];
  selectedDate: string | null = null;
  selectedShowtime: Showtime | null = null;
  loading = false;
  error = '';
  movieId: number | null = null;

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private showtimeService: ShowtimeService
  ) {}

  ngOnInit(): void {
    this.route.params.subscribe(params => {
      this.movieId = Number(params['movieId']);
      if (this.movieId) {
        this.loadShowtimes();
      }
    });
  }

  loadShowtimes(): void {
    if (!this.movieId) return;

    this.loading = false;
    this.error = '';
    this.movie = this.movieForId(this.movieId);
    this.showtimes = this.fallbackShowtimes(this.movieId);
    this.extractDates();
    this.selectedDate = this.uniqueDates[0] ?? null;

    this.showtimeService.getShowtimesByMovie(this.movieId).subscribe({
      next: (showtimes) => {
        if (showtimes.length > 0) {
          this.movie = this.normalizeMovie(showtimes[0].movie) ?? this.movie;
          this.showtimes = showtimes;
        }
        this.extractDates();
        this.selectedDate = this.uniqueDates[0] ?? null;
      },
      error: (err) => {
        this.error = '';
        console.error(err);
      }
    });
  }

  extractDates(): void {
    const dates = new Set<string>();
    this.showtimes.forEach(showtime => {
      dates.add(showtime.showDate);
    });
    this.uniqueDates = Array.from(dates);
  }

  getShowtimesByDate(date: string): Showtime[] {
    return this.showtimes.filter(st => st.showDate === date);
  }

  selectShowtime(showtime: Showtime): void {
    this.selectedShowtime = showtime;
    this.router.navigate(['/seats', showtime.id]);
  }

  private movieForId(movieId: number): Movie {
    const movies: Movie[] = [
      { id: 1, title: 'Leo', genre: 'Action', duration: '2h 30m' },
      { id: 2, title: 'KGF', genre: 'Action', duration: '2h 45m' },
      { id: 3, title: 'Kantara', genre: 'Drama', duration: '2h 20m' },
      { id: 4, title: 'Salaar', genre: 'Action', duration: '2h 50m' }
    ];

    return {
      ...(movies.find((movie) => movie.id === movieId) ?? movies[0]),
      rating: '4.5',
      language: 'English'
    };
  }

  private normalizeMovie(movie: Movie | undefined): Movie | null {
    if (!movie) {
      return null;
    }

    return {
      ...movie,
      id: movie.id ?? movie.movieId ?? this.movieId ?? 0,
      duration: typeof movie.duration === 'number' ? `${movie.duration} min` : movie.duration,
      rating: movie.rating || '4.5',
      language: movie.language || 'English'
    };
  }

  private fallbackShowtimes(movieId: number): Showtime[] {
    const today = new Date().toISOString().split('T')[0];

    return [
      {
        id: movieId,
        movieId,
        showDate: today,
        showTime: '6:00 PM',
        screenName: 'Screen 1'
      }
    ];
  }

  goBack(): void {
    this.router.navigate(['/movies']);
  }
}
