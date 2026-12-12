/**
 * Purpose: Defines all public routes (/, /services/:slug) and legacy fragment redirects.
 * Impact if changed: Renaming route paths breaks navigation links or pillar pages.
 */
import { Routes } from '@angular/router';
import { HomeComponent } from './features/home/home.component';

export const routes: Routes = [
  {
    path: '',
    component: HomeComponent,
    title: 'Moments Freeze — Freeze your golden moments'
  },
  {
    path: 'about',
    loadComponent: () => import('./shared/components/fragment-redirect/fragment-redirect.component').then(m => m.FragmentRedirectComponent),
    data: { section: 'why-us' },
    title: 'Why Us — Moments Freeze'
  },
  {
    path: 'services',
    loadComponent: () => import('./shared/components/fragment-redirect/fragment-redirect.component').then(m => m.FragmentRedirectComponent),
    data: { section: 'services' },
    title: 'Services — Moments Freeze'
  },
  {
    path: 'services/:slug',
    loadComponent: () => import('./features/services/service-detail/service-detail.component').then(m => m.ServiceDetailComponent),
    title: 'Services — Moments Freeze'
  },
  {
    path: 'portfolio',
    loadComponent: () => import('./shared/components/fragment-redirect/fragment-redirect.component').then(m => m.FragmentRedirectComponent),
    data: { section: 'results' },
    title: 'Results — Moments Freeze'
  },
  {
    path: 'portfolio/:slug',
    loadComponent: () => import('./shared/components/fragment-redirect/fragment-redirect.component').then(m => m.FragmentRedirectComponent),
    data: { section: 'results' }
  },
  {
    path: 'contact',
    loadComponent: () => import('./shared/components/fragment-redirect/fragment-redirect.component').then(m => m.FragmentRedirectComponent),
    data: { section: 'contact' },
    title: 'Contact — Moments Freeze'
  },
  {
    path: '**',
    redirectTo: ''
  }
];
