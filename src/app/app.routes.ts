import { Routes } from '@angular/router';
import { LoginComponent } from './login.component';
import { RegisterComponent } from './register.component';
import { MoviesComponent } from './movies.component';
import { ShowtimesComponent } from './showtimes.component';
import { SeatsComponent } from './seats.component';
import { ConfirmationComponent } from './confirmation.component';
import { AdminComponent } from './admin.component';
import { AuthGuard } from './auth.guard';
import { AdminGuard } from './admin.guard';

export const routes: Routes = [
  { path: '', redirectTo: '/login', pathMatch: 'full' },
  { path: 'login', component: LoginComponent },
  { path: 'register', component: RegisterComponent },
  {
    path: 'movies',
    component: MoviesComponent,
    canActivate: [AuthGuard]
  },
  {
    path: 'showtimes/:movieId',
    component: ShowtimesComponent,
    canActivate: [AuthGuard]
  },
  {
    path: 'seats/:showId',
    component: SeatsComponent,
    canActivate: [AuthGuard]
  },
  {
    path: 'confirmation',
    component: ConfirmationComponent,
    canActivate: [AuthGuard]
  },
  {
    path: 'admin',
    component: AdminComponent,
    canActivate: [AdminGuard]
  },
  { path: '**', redirectTo: '/login' }
];
