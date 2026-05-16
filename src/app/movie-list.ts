import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { ApiService, ShowItem } from './services/api.service';

@Component({
  selector: 'app-movie-list',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './movie-list.html',
  styleUrls: ['./movie-list.css']
})
export class MovieList implements OnInit {
  shows: ShowItem[] = [];
  loading = true;
  error = '';

  constructor(private api: ApiService) {}

  ngOnInit(): void {
    this.api.getShows().subscribe({
      next: (shows: ShowItem[]) => {
        this.shows = shows;
        this.loading = false;
      },
      error: (err: any) => {
        this.error = 'Cannot load shows from backend.';
        console.error(err);
        this.loading = false;
      }
    });
  }
}
