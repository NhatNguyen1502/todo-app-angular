import { Routes } from '@angular/router';
import { Login } from './pages/login/login';
import { Signup } from './pages/signup/signup';
import { Home } from './pages/home/home';
import { authGuard } from './guards/auth-guard';
import { loginGuard } from './guards/login-guard';
import { AuthLayout } from './layouts/auth-layout/auth-layout';
import { MainLayout } from './layouts/main-layout/main-layout';

export const routes: Routes = [
  { path: '', redirectTo: 'login', pathMatch: 'full' },

  {
    path: '',
    component: AuthLayout,
    children: [
      { path: 'login', component: Login, canActivate: [loginGuard] },
      { path: 'signup', component: Signup, canActivate: [loginGuard] },
    ],
  },

  {
    path: '',
    component: MainLayout,
    children: [
      { path: 'home', component: Home, canActivate: [authGuard] },
    ],
  },

  { path: '**', redirectTo: 'login' },
];
