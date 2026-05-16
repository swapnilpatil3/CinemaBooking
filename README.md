# CineReserve – Real-Time Movie Ticket & Seat Booking Platform

A production-ready Angular 17 standalone frontend application for movie ticket booking with real-time seat selection, JWT authentication, and an admin dashboard.

## 🎬 Features

### ✅ Authentication
- **Login & Register** - Secure JWT-based authentication
- **Role-Based Access** - User and Admin roles
- **Auto Token Attachment** - HTTP interceptor handles JWT tokens
- **Session Persistence** - LocalStorage-based token management

### ✅ Movie Management
- **Movie Listing** - Browse all available movies with beautiful cards
- **Movie Details** - Genre, duration, rating, language, and poster display
- **Responsive Grid** - Adapts to all screen sizes

### ✅ Showtime Selection
- **Date-Based Filtering** - Select movies by date
- **Showtime Buttons** - Easy time slot selection
- **RxJS combineLatest** - Reactive data loading

### ✅ Interactive Seat Booking
- **Theater Layout** - 8 rows (A-H) with 10 seats each
- **Seat States** - Available (Green), Selected (Blue), Sold (Grey)
- **VIP Pricing** - Gold Class for rows G & H with special pricing
- **Real-Time Calculations** - Live total amount updates
- **Booking Summary Panel** - Sticky sidebar showing selected seats and prices

### ✅ Booking Confirmation
- **Unique Reference Number** - Booking confirmation code
- **Receipt Details** - Movie, time, seats, and amount
- **Print & Download** - Ticket management options
- **Email Notification** - Integration-ready

### ✅ Admin Dashboard
- **Add Movies** - Create new movie listings
- **Add Showtimes** - Schedule movie showings
- **View Bookings** - Monitor all reservations
- **Reactive Forms** - Validation and error handling

### ✅ Technical Excellence
- **Standalone Components** - Modern Angular architecture
- **TypeScript Strict Mode** - Full type safety
- **Bootstrap 5** - Responsive UI framework
- **Dark Cinema Theme** - Modern, engaging design
- **Error Handling** - Global HTTP interceptor
- **Route Guards** - Protected routes with AuthGuard & AdminGuard

## 🛠️ Tech Stack

- **Angular 17** - Latest standalone components
- **TypeScript 5.9** - Strict typing
- **Bootstrap 5** - Responsive UI
- **RxJS 7.8** - Reactive programming
- **Reactive Forms** - Form validation
- **Angular Router** - Navigation & Guards
- **HttpClient** - API communication

## 📁 Project Structure

```
src/app/
├── models.ts                  # All TypeScript interfaces
├── environment.ts             # API configuration
│
├── auth.service.ts           # Authentication logic
├── movie.service.ts          # Movie API calls
├── showtime.service.ts       # Showtime management
├── seat.service.ts           # Seat availability
├── booking.service.ts        # Booking operations
├── admin.service.ts          # Admin features
│
├── auth.guard.ts             # Route protection
├── admin.guard.ts            # Admin-only access
├── jwt.interceptor.ts        # Token injection
├── error.interceptor.ts      # Error handling
│
├── login.component.*         # Login page
├── register.component.*      # Registration page
├── movies.component.*        # Movie listing
├── showtimes.component.*     # Showtime selection
├── seats.component.*         # Seat booking
├── confirmation.component.*  # Booking confirmation
├── admin.component.*         # Admin dashboard
├── navbar.ts|html|css       # Navigation bar
│
├── app.ts                    # Root component
├── app.routes.ts             # Route configuration
├── app.config.ts             # App providers
└── app.html|css              # Global styles
```

## 🚀 Getting Started

### Prerequisites
- Node.js 18+
- npm 9+
- Angular CLI 21+

### Installation

```bash
# Navigate to project
cd CineReserveUI

# Install dependencies
npm install

# Start development server
ng serve
```

Open `http://localhost:4200` in your browser.

## 🔌 API Configuration

Update the API URL in `src/app/environment.ts`:

```typescript
export const environment = {
  production: false,
  apiUrl: 'https://localhost:5001/api'  // Your .NET Core API
};
```

## 📡 API Endpoints

### Authentication
```
POST /api/auth/login
POST /api/auth/register
```

### Movies
```
GET /api/movies
GET /api/movies/{id}
POST /api/movies (Admin)
```

### Showtimes
```
GET /api/shows/movie/{movieId}
GET /api/shows/{id}
POST /api/shows (Admin)
```

### Seats
```
GET /api/seats/show/{showId}
```

### Bookings
```
POST /api/bookings
GET /api/bookings/{bookingReference}
GET /api/bookings (Admin)
```

## 🔐 Authentication Flow

1. **Register** - Create new user account
2. **Login** - Get JWT token
3. **Token Storage** - Saved in localStorage
4. **Auto-Attach** - JwtInterceptor adds token to requests
5. **Error Handling** - ErrorInterceptor catches 401 errors
6. **Navigation** - Redirects to login on unauthorized access

## 🎨 UI Design

### Color Scheme
- **Primary**: #e94560 (Red)
- **Secondary**: #ff6b6b (Light Red)
- **Background**: #1a1a2e (Dark)
- **Cards**: #0f3460 (Deep Blue)
- **Text**: #ffffff (White)

### Themes
- Cinema-inspired dark theme
- Gradient backgrounds
- Smooth animations & transitions
- Responsive Bootstrap grid
- Shadow effects for depth

## 📱 Responsive Breakpoints

- **Desktop**: 1200px+
- **Tablet**: 768px - 1199px
- **Mobile**: < 768px

## 🔄 Data Flow

```
User Input → Component → Service → HTTP Interceptor → API
                                       ↓
                                  JWT Token Added
                                       ↓
                                   Response
                                       ↓
                          Error Interceptor Handling
                                       ↓
                            Component State Update
                                       ↓
                                  UI Re-render
```

## 🔍 Key Features Explained

### Seat Booking System
- Fetches available seats for selected showtime
- Real-time seat state management
- Prevents booking already sold seats
- Displays VIP premium pricing
- Calculates total dynamically

### Route Guards
- **AuthGuard**: Requires authentication for protected routes
- **AdminGuard**: Requires Admin role for admin routes
- Redirects unauthorized users to login

### Interceptors
- **JwtInterceptor**: Automatically adds Bearer token
- **ErrorInterceptor**: Handles 401 errors globally

### Form Validation
- Reactive forms with Angular FormBuilder
- Real-time validation feedback
- Custom validators (email, password match)
- Error messages display

## 📦 Build & Deployment

### Development Build
```bash
ng build
```

### Production Build
```bash
ng build --configuration production
```

### Serve Production Build
```bash
npm start
```

## 🧪 Testing

```bash
# Run unit tests
ng test

# Run with coverage
ng test --code-coverage
```

## 🐛 Troubleshooting

### CORS Issues
- Ensure backend CORS headers include frontend URL
- Check API endpoint configuration

### Token Expiry
- Implement token refresh logic
- Clear localStorage on 401

### Seat Booking Fails
- Verify showtime ID exists
- Check seat availability
- Review error messages in console

## 📝 Notes

- All API URLs configured via environment.ts
- JWT token stored in localStorage
- No mock data - connects to real backend
- Fully typed with TypeScript
- Production-ready code quality

## 🔐 Security

- JWT token stored securely
- HTTP interceptor adds token to requests
- Route guards protect admin routes
- Error interceptor handles unauthorized access
- Form validation prevents invalid data submission

## 📄 License

MIT License

## 🤝 Contributing

For contributing to this project, please follow Angular style guide and maintain code quality.

---

**Built with ❤️ using Angular 17**

