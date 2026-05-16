import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { MovieService } from './movie.service';
import { ShowtimeService } from './showtime.service';
import { AdminService } from './admin.service';
import { Movie, Showtime, Booking, CreateMovieRequest, CreateShowtimeRequest } from './models';

@Component({
  selector: 'app-admin',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './admin.component.html',
  styleUrls: ['./admin.component.css']
})
export class AdminComponent implements OnInit {
  activeTab = 'movies';
  movieForm!: FormGroup;
  showtimeForm!: FormGroup;
  movies: Movie[] = [];
  showtimes: Showtime[] = [];
  bookings: Booking[] = [];
  loading = false;
  formSubmitted = false;
  successMessage = '';
  errorMessage = '';

  constructor(
    private formBuilder: FormBuilder,
    private router: Router,
    private movieService: MovieService,
    private showtimeService: ShowtimeService,
    private adminService: AdminService
  ) {}

  ngOnInit(): void {
    this.initializeForms();
    this.loadMovies();
    this.loadShowtimes();
    this.loadBookings();
  }

  initializeForms(): void {
    this.movieForm = this.formBuilder.group({
      title: ['', [Validators.required, Validators.minLength(2)]],
      genre: ['', Validators.required],
      duration: ['', Validators.required],
      rating: ['', [Validators.required, Validators.min(0), Validators.max(10)]],
      language: ['', Validators.required],
      posterUrl: ['', [Validators.required, Validators.pattern(/^https?:\/\/.+/)]],
      description: ['']
    });

    this.showtimeForm = this.formBuilder.group({
      movieId: ['', Validators.required],
      showDate: ['', Validators.required],
      showTime: ['', Validators.required],
      screenName: ['', Validators.required]
    });
  }

  loadMovies(): void {
    this.movieService.getAllMovies().subscribe({
      next: (data) => {
        this.movies = data;
      },
      error: (err) => {
        console.error('Failed to load movies:', err);
      }
    });
  }

  loadShowtimes(): void {
    // This would typically fetch all showtimes from backend
    // For now, we'll load from individual movie
  }

  loadBookings(): void {
    this.adminService.getAllBookings().subscribe({
      next: (data) => {
        this.bookings = data;
      },
      error: (err) => {
        console.error('Failed to load bookings:', err);
      }
    });
  }

  get mf() { return this.movieForm.controls; }
  get sf() { return this.showtimeForm.controls; }

  switchTab(tab: string): void {
    this.activeTab = tab;
    this.formSubmitted = false;
    this.successMessage = '';
    this.errorMessage = '';
  }

  addMovie(): void {
    this.formSubmitted = true;
    this.successMessage = '';
    this.errorMessage = '';

    if (this.movieForm.invalid) {
      return;
    }

    this.loading = true;
    const movieData: CreateMovieRequest = this.movieForm.value;

    this.movieService.createMovie(movieData).subscribe({
      next: (response) => {
        this.loading = false;
        this.successMessage = 'Movie added successfully!';
        this.movieForm.reset();
        this.formSubmitted = false;
        this.loadMovies();
        setTimeout(() => this.successMessage = '', 3000);
      },
      error: (err) => {
        this.loading = false;
        this.errorMessage = err.error?.message || 'Failed to add movie';
      }
    });
  }

  addShowtime(): void {
    this.formSubmitted = true;
    this.successMessage = '';
    this.errorMessage = '';

    if (this.showtimeForm.invalid) {
      return;
    }

    this.loading = true;
    const showtimeData: CreateShowtimeRequest = this.showtimeForm.value;

    this.showtimeService.createShowtime(showtimeData).subscribe({
      next: (response) => {
        this.loading = false;
        this.successMessage = 'Showtime added successfully!';
        this.showtimeForm.reset();
        this.formSubmitted = false;
        setTimeout(() => this.successMessage = '', 3000);
      },
      error: (err) => {
        this.loading = false;
        this.errorMessage = err.error?.message || 'Failed to add showtime';
      }
    });
  }

  goToHome(): void {
    this.router.navigate(['/movies']);
  }
}
