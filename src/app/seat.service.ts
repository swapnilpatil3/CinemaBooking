import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from './environment';
import { Seat } from './models';

@Injectable({
  providedIn: 'root'
})
export class SeatService {
  private apiUrl = `${environment.apiUrl}/seats`;

  constructor(private http: HttpClient) {}

  getSeatsByShowtime(showId: number): Observable<Seat[]> {
    return this.http.get<Seat[]>(`${this.apiUrl}/show/${showId}`);
  }
}
