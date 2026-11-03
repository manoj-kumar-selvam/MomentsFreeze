import { Routes } from '@angular/router';
import { authGuard } from './core/guards/auth.guard';

export const routes: Routes = [
  {
    path: '',
    loadComponent: () => import('./features/home/home.component').then(m => m.HomeComponent),
    title: 'Moments Freeze — Boutique Digital Marketing Agency'
  },
  {
    path: 'about',
    loadComponent: () => import('./features/about/about.component').then(m => m.AboutComponent),
    title: 'About Moments Freeze — Story & Philosophy'
  },
  {
    path: 'services',
    loadComponent: () => import('./features/services/services-list/services-list.component').then(m => m.ServicesListComponent),
    title: 'Digital Services — Moments Freeze'
  },
  {
    path: 'services/:slug',
    loadComponent: () => import('./features/services/service-detail/service-detail.component').then(m => m.ServiceDetailComponent)
  },
  {
    path: 'portfolio',
    loadComponent: () => import('./features/portfolio/portfolio-gallery/portfolio-gallery.component').then(m => m.PortfolioGalleryComponent),
    title: 'Portfolio & Case Studies — Moments Freeze'
  },
  {
    path: 'portfolio/:slug',
    loadComponent: () => import('./features/portfolio/case-study-detail/case-study-detail.component').then(m => m.CaseStudyDetailComponent)
  },
  {
    path: 'testimonials',
    loadComponent: () => import('./features/testimonials/testimonials.component').then(m => m.TestimonialsComponent),
    title: 'Client Reviews & Endorsements — Moments Freeze'
  },
  {
    path: 'contact',
    loadComponent: () => import('./features/contact/contact.component').then(m => m.ContactComponent),
    title: 'Contact Moments Freeze — Free Growth Consultation'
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
