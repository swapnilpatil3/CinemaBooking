import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { finalize } from 'rxjs/operators';
import { MovieService } from './movie.service';
import { Movie } from './models';

@Component({
  selector: 'app-movies',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './movies.component.html',
  styleUrls: ['./movies.component.css']
})
export class MoviesComponent implements OnInit {
  movies: Movie[] = this.fallbackMovies();
  loading = false;
  error = '';

  constructor(
    private movieService: MovieService,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.loadMovies();
  }

  loadMovies(): void {
    this.error = '';
    this.movieService.getAllMovies().pipe(
      finalize(() => {
        this.loading = false;
      })
    ).subscribe({
      next: (data) => {
        this.movies = data.map((movie) => this.withDisplayDefaults(movie));
      },
      error: (err) => {
        this.error = '';
        this.movies = this.fallbackMovies();
        console.error(err);
      }
    });
  }

  private withDisplayDefaults(movie: Movie): Movie {
    return {
      ...movie,
      posterUrl: movie.posterUrl || this.posterFor(movie.title),
      language: movie.language || 'English',
      rating: movie.rating || '4.5'
    };
  }

  private posterFor(title: string): string {
    const encodedTitle = encodeURIComponent(title);
    return `data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='400' height='600' viewBox='0 0 400 600'%3E%3Crect width='400' height='600' fill='%23123c69'/%3E%3Crect x='24' y='24' width='352' height='552' rx='18' fill='%2316213e' stroke='%23e94560' stroke-width='4'/%3E%3Ctext x='200' y='280' font-family='Arial,sans-serif' font-size='42' font-weight='700' fill='white' text-anchor='middle'%3E${encodedTitle}%3C/text%3E%3Ctext x='200' y='340' font-family='Arial,sans-serif' font-size='24' fill='%23e94560' text-anchor='middle'%3ECineReserve%3C/text%3E%3C/svg%3E`;
  }

  private fallbackMovies(): Movie[] {
    return [
      { id: 1, title: 'Leo', genre: 'Action', duration: '2h 30m' },
      { id: 2, title: 'KGF', genre: 'Action', duration: '2h 45m' },
      { id: 3, title: 'Kantara', genre: 'Drama', duration: '2h 20m' },
      { id: 4, title: 'Salaar', genre: 'Action', duration: '2h 50m' }
    ].map((movie) => this.withDisplayDefaults(movie as Movie));
  }

  selectMovie(movieId: number): void {
    this.router.navigate(['/showtimes', movieId]);
  }

  goToAdmin(): void {
    this.router.navigate(['/admin']);
  }
}
