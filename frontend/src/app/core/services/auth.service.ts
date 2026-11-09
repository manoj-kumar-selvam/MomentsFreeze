import { Injectable, signal, inject } from '@angular/core';
import { Router } from '@angular/router';
import { Observable, of } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private router = inject(Router);

  private readonly tokenKey = 'mf_admin_auth_token';
  private readonly userKey = 'mf_admin_user_profile';

  private loggedInSignal = signal<boolean>(this.checkInitialAuth());
  readonly isAuthenticated = this.loggedInSignal.asReadonly();

  private checkInitialAuth(): boolean {
    return !!localStorage.getItem(this.tokenKey);
  }

  /**
   * Logs staff into the Admin Portal locally.
   * Works seamlessly on static hosting (Netlify/Vercel) without needing a backend server.
   */
  login(password: string, email: string = 'admin@momentsfreeze.com'): Observable<boolean> {
    if (password === 'freeze2026' || password === 'admin123') {
      const demoToken = 'mf_staff_token_' + Date.now();
      localStorage.setItem(this.tokenKey, demoToken);
      localStorage.setItem(this.userKey, JSON.stringify({ email, fullName: 'Moments Freeze Staff', role: 'Admin' }));
      this.loggedInSignal.set(true);
      return of(true);
    }
    return of(false);
  }

  logout(): void {
    localStorage.removeItem(this.tokenKey);
    localStorage.removeItem(this.userKey);
    this.loggedInSignal.set(false);
    this.router.navigate(['/admin/login']);
  }
}
