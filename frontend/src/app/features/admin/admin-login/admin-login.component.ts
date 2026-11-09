import { Component, signal, inject } from '@angular/core';
import { Router, ActivatedRoute, RouterLink } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { AuthService } from '../../../core/services/auth.service';
import { SeoService } from '../../../core/services/seo.service';

@Component({
  selector: 'app-admin-login',
  standalone: true,
  imports: [FormsModule, RouterLink],
  templateUrl: './admin-login.component.html',
  styleUrl: './admin-login.component.scss'
})
export class AdminLoginComponent {
  private authService = inject(AuthService);
  private router = inject(Router);
  private route = inject(ActivatedRoute);
  private seo = inject(SeoService);

  email = 'admin@momentsfreeze.com';
  password = '';
  errorMessage = signal('');
  isLoading = signal(false);

  constructor() {
    this.seo.updateMeta('Staff Login — Moments Freeze Admin');
  }

  onSubmit(): void {
    if (!this.password) {
      this.errorMessage.set('Please enter your staff password.');
      return;
    }

    this.isLoading.set(true);
    this.errorMessage.set('');

    this.authService.login(this.password, this.email).subscribe({
      next: (success) => {
        this.isLoading.set(false);
        if (success) {
          const returnUrl = this.route.snapshot.queryParams['returnUrl'] || '/admin';
          this.router.navigateByUrl(returnUrl);
        } else {
          this.errorMessage.set('Invalid credentials. (Hint: Use password "freeze2026" or "admin123").');
        }
      },
      error: () => {
        this.isLoading.set(false);
        this.errorMessage.set('An error occurred during authentication. Please try again.');
      }
    });
  }
}
