import { Injectable, signal } from '@angular/core';
import { Router } from '@angular/router';

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private readonly tokenKey = 'mf_admin_auth_token';
  private loggedInSignal = signal<boolean>(this.checkInitialAuth());

  readonly isAuthenticated = this.loggedInSignal.asReadonly();

  constructor(private router: Router) {}

  private checkInitialAuth(): boolean {
    return !!localStorage.getItem(this.tokenKey);
  }

  login(password: string): boolean {
    // Simple demo passkey for Phase 1 frontend
    if (password === 'admin123' || password === 'freeze2026') {
      localStorage.setItem(this.tokenKey, 'demo_token_' + Date.now());
      this.loggedInSignal.set(true);
      return true;
    }
    return false;
  }

  logout(): void {
    localStorage.removeItem(this.tokenKey);
    this.loggedInSignal.set(false);
    this.router.navigate(['/admin/login']);
  }
}
