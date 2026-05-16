import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { map, timeout } from 'rxjs/operators';
import { environment } from './environment';
import { Showtime, CreateShowtimeRequest } from './models';

@Injectable({
  providedIn: 'root'
})
export class ShowtimeService {
  private apiUrl = `${environment.apiUrl}/shows`;

  constructor(private http: HttpClient) {}

  getAllShowtimes(): Observable<Showtime[]> {
    return this.http.get<Showtime[]>(this.apiUrl).pipe(
      timeout(15000),
      map((showtimes) => showtimes.map((showtime) => this.normalizeShowtime(showtime)))
    );
  }

  getShowtimesByMovie(movieId: number): Observable<Showtime[]> {
    return this.getAllShowtimes().pipe(
      map((showtimes) => showtimes.filter((showtime) => showtime.movieId === movieId))
    );
  }

  getShowtimeById(id: number): Observable<Showtime> {
    return this.getAllShowtimes().pipe(
      map((showtimes) => {
        const showtime = showtimes.find((item) => item.id === id);
        if (!showtime) {
          throw new Error('Showtime not found');
        }
        return showtime;
      })
    );
  }

  createShowtime(showtime: CreateShowtimeRequest): Observable<Showtime> {
    return this.http.post<Showtime>(this.apiUrl, showtime);
  }

  updateShowtime(id: number, showtime: CreateShowtimeRequest): Observable<Showtime> {
    return this.http.put<Showtime>(`${this.apiUrl}/${id}`, showtime);
  }

  deleteShowtime(id: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/${id}`);
  }

  private normalizeShowtime(showtime: Showtime): Showtime {
    const date = new Date(showtime.showDate);

    return {
      ...showtime,
      id: showtime.id ?? showtime.showtimeId ?? 0,
      showDate: Number.isNaN(date.getTime()) ? showtime.showDate : date.toISOString().split('T')[0],
      showTime: showtime.showTime || (Number.isNaN(date.getTime()) ? '6:00 PM' : date.toLocaleTimeString([], {
        hour: 'numeric',
        minute: '2-digit'
      })),
      screenName: showtime.screenName || 'Screen 1'
    };
  }
}
