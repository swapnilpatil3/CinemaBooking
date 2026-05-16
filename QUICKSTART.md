# CineReserve Quick Start Guide

## 🚀 Setup & Run

### 1. Install Dependencies
```bash
npm install
```

### 2. Configure API Endpoint
Edit `src/app/environment.ts`:
```typescript
export const environment = {
  production: false,
  apiUrl: 'https://localhost:5001/api'  // Update with your backend URL
};
```

### 3. Start Development Server
```bash
npm start
# or
ng serve
```

Visit `http://localhost:4200`

## 📝 Project Structure

### Core Services
- **AuthService** - Login, register, token management
- **MovieService** - Fetch movies, add movies (admin)
- **ShowtimeService** - Get showtimes, add showtimes (admin)
- **SeatService** - Fetch available seats
- **BookingService** - Create bookings, fetch booking details
- **AdminService** - Admin dashboard data

### Security
- **AuthGuard** - Protects authenticated routes
- **AdminGuard** - Protects admin-only routes
- **JwtInterceptor** - Adds Bearer token to requests
- **ErrorInterceptor** - Handles HTTP errors globally

### Pages
1. **Login** - User authentication
2. **Register** - New account creation
3. **Movies** - Browse all movies
4. **Showtimes** - Select date and showtime
5. **Seats** - Interactive seat booking
6. **Confirmation** - Booking receipt
7. **Admin** - Manage movies, showtimes, bookings

## 🔑 Key Features

### Real-Time Features
- ✅ Live seat availability
- ✅ Dynamic price calculation
- ✅ Instant booking confirmation
- ✅ Real-time seat state updates

### User Features
- ✅ Secure JWT authentication
- ✅ Movie browsing with filters
- ✅ Interactive seat selection
- ✅ Booking confirmation & receipt
- ✅ Print/download tickets

### Admin Features
- ✅ Add new movies
- ✅ Schedule showtimes
- ✅ View all bookings
- ✅ Manage theater operations

## 📡 API Integration

All API calls use:
- **Base URL**: from `environment.ts`
- **Auth**: Bearer token via JwtInterceptor
- **Error Handling**: Global ErrorInterceptor
- **Response Format**: JSON

## 🎨 Customization

### Colors
Edit `src/styles.css` and component `.css` files:
```css
--primary: #e94560;
--secondary: #ff6b6b;
--background: #1a1a2e;
--dark: #0f3460;
```

### Fonts
Modify in `src/styles.css`:
```css
font-family: 'Your Font', sans-serif;
```

### Layout
Adjust Bootstrap breakpoints or create custom responsive classes.

## 🧪 Testing

```bash
# Unit tests
ng test

# Build for testing
ng build --configuration development
```

## 📦 Production Build

```bash
# Build
ng build --configuration production

# Output in dist/ folder
# Deploy to your server
```

## 🔧 Troubleshooting

| Issue | Solution |
|-------|----------|
| CORS error | Check backend CORS configuration |
| 401 Unauthorized | Login again, check token in localStorage |
| Blank page | Check console for errors, verify API URL |
| Styles not loading | Clear cache, rebuild project |

## 📚 File Reference

```
src/app/
├── *.component.ts       # Component logic
├── *.component.html     # Component template
├── *.component.css      # Component styles
├── *.service.ts         # API services
├── *.guard.ts          # Route guards
├── *.interceptor.ts    # HTTP interceptors
├── models.ts           # TypeScript interfaces
├── environment.ts      # Configuration
└── app.routes.ts       # Routing config
```

## 🚨 Important Notes

1. **Environment Configuration** - Must update API URL before running
2. **CORS Setup** - Backend must allow frontend origin
3. **JWT Token** - Stored in localStorage, not HttpOnly
4. **Error Handling** - Check browser console for detailed errors
5. **Responsive Design** - Test on mobile devices

## 📞 Support

For issues or questions:
1. Check browser console for errors
2. Verify API endpoint is running
3. Ensure CORS is configured
4. Review network requests in DevTools

---

**Ready to book some tickets? Let's go! 🎬**
