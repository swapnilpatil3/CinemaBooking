import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

const API_BASE = '/api';

export interface ApiSeat {
  id: string;
  row: string;
  number: number;
  sold: boolean;
  price: number;
  selected?: boolean;
}

export interface ShowItem {
  id: number;
  title: string;
  language: string;
  rating: number;
  price: number;
  image: string;
  dateTime: string;
}

@Injectable({ providedIn: 'root' })
export class ApiService {
  constructor(private http: HttpClient) {}

  getShows(): Observable<ShowItem[]> {
    return this.http.get<ShowItem[]>(`${API_BASE}/shows`);
  }

  getShowSeats(showId: number): Observable<ApiSeat[]> {
    return this.http.get<ApiSeat[]>(`${API_BASE}/shows/${showId}/seats`);
  }

  bookSeats(showId: number, seats: string[], userId = 'guest') {
    return this.http.post(`${API_BASE}/bookings`, { showId, seats, userId });
  }
}