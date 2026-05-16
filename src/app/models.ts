export interface Movie {
  id: number;
  movieId?: number;
  title: string;
  genre: string;
  duration: string | number;
  rating?: string;
  language?: string;
  description?: string;
  posterUrl?: string;
}

export interface Showtime {
  id: number;
  showtimeId?: number;
  movieId: number;
  showDate: string;
  showTime: string;
  screenName: string;
  basePrice?: number;
  movie?: Movie;
}

export interface Seat {
  seatId: number;
  rowNumber: string;
  seatNumber: number;
  status: string;
  price: number;
}

export interface BookingRequest {
  userId: number;
  showtimeId: number;
  seats: Array<{
    rowNumber: string;
    seatNumber: number;
  }>;
}

export interface BookingResponse {
  bookingReference: string;
  totalAmount: number;
}

export interface LoginRequest {
  email: string;
  password: string;
}

export interface RegisterRequest {
  firstName: string;
  lastName: string;
  email: string;
  password: string;
}

export interface AuthResponse {
  token: string;
  role: 'User' | 'Admin';
  userId?: string;
}

export interface AuthUser {
  token: string;
  role: 'User' | 'Admin';
  userId?: string;
}

export interface CreateMovieRequest {
  title: string;
  genre: string;
  duration: string;
  rating: string;
  language: string;
  description: string;
  posterUrl: string;
}

export interface CreateShowtimeRequest {
  movieId: number;
  showDate: string;
  showTime: string;
  screenName: string;
}

export interface Booking {
  id?: number;
  bookingReference: string;
  movieName: string;
  showDate: string;
  showTime: string;
  screenName?: string;
  seats: string[] | string;
  totalAmount: number;
  bookingDate: string;
}
