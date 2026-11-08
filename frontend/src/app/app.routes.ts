import { Routes } from '@angular/router';
import { authGuard } from './core/guards/auth.guard';

export const routes: Routes = [
  {
    path: '',
    loadComponent: () => import('./features/home/home.component').then(m => m.HomeComponent),
    title: 'Moments Freeze — Freeze your golden moments'
  },
  {
    path: 'about',
    loadComponent: () => import('./shared/components/fragment-redirect/fragment-redirect.component').then(m => m.FragmentRedirectComponent),
    data: { section: 'about' },
    title: 'About — Moments Freeze'
  },
  {
    path: 'services',
    loadComponent: () => import('./shared/components/fragment-redirect/fragment-redirect.component').then(m => m.FragmentRedirectComponent),
    data: { section: 'services' },
    title: 'Services & Work — Moments Freeze'
  },
  {
    path: 'services/:slug',
    loadComponent: () => import('./features/services/service-detail/service-detail.component').then(m => m.ServiceDetailComponent),
    title: 'Services & Work — Moments Freeze'
  },
  {
    path: 'portfolio',
    loadComponent: () => import('./shared/components/fragment-redirect/fragment-redirect.component').then(m => m.FragmentRedirectComponent),
    data: { section: 'services' },
    title: 'Services & Work — Moments Freeze'
  },
  {
    path: 'portfolio/:slug',
    loadComponent: () => import('./shared/components/fragment-redirect/fragment-redirect.component').then(m => m.FragmentRedirectComponent),
    data: { section: 'services' }
  },
  {
    path: 'feedback',
    loadComponent: () => import('./shared/components/fragment-redirect/fragment-redirect.component').then(m => m.FragmentRedirectComponent),
    data: { section: 'feedback' },
    title: 'Client Feedback — Moments Freeze'
  },
  {
    path: 'testimonials',
    loadComponent: () => import('./shared/components/fragment-redirect/fragment-redirect.component').then(m => m.FragmentRedirectComponent),
    data: { section: 'feedback' },
    title: 'Client Feedback — Moments Freeze'
  },
  {
    path: 'contact',
    loadComponent: () => import('./shared/components/fragment-redirect/fragment-redirect.component').then(m => m.FragmentRedirectComponent),
    data: { section: 'contact' },
    title: 'Contact — Moments Freeze'
  },
  {
    path: 'admin/login',
    loadComponent: () => import('./features/admin/admin-login/admin-login.component').then(m => m.AdminLoginComponent),
    title: 'Staff Login — Moments Freeze Admin'
  },
  {
    path: 'admin',
    loadComponent: () => import('./features/admin/admin-dashboard/admin-dashboard.component').then(m => m.AdminDashboardComponent),
    canActivate: [authGuard],
    title: 'Staff Dashboard — Moments Freeze Admin'
  },
  {
    path: '**',
    redirectTo: ''
  }
];
