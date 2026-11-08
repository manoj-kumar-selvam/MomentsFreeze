import { Component, inject, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { TestimonialService } from '../../../core/services/testimonial.service';

/**
 * FeedbackFormComponent
 * Allows clients and visitors to submit their reviews, rating (1-5 stars),
 * and suggestions for Moments Freeze.
 */
@Component({
  selector: 'app-feedback-form',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './feedback-form.component.html',
  styleUrl: './feedback-form.component.scss'
})
export class FeedbackFormComponent {
  private fb = inject(FormBuilder);
  private testimonialService = inject(TestimonialService);

  // Star Rating interactive state
  selectedRating = signal<number>(5);
  hoverRating = signal<number>(0);

  // Submission state
  isSubmitting = signal<boolean>(false);
  isSubmitted = signal<boolean>(false);

  feedbackForm = this.fb.group({
    clientName: ['', [Validators.required, Validators.minLength(2)]],
    role: [''],
    company: ['', [Validators.required, Validators.minLength(2)]],
    serviceCategory: ['Digital Marketing', [Validators.required]],
    quote: ['', [Validators.required, Validators.minLength(10), Validators.maxLength(1000)]],
    recommendation: [true]
  });

  serviceCategories = [
    'Digital Marketing (SEO, PPC, Social)',
    'Short Films & Cinema Commercials',
    'Commercial Photoshoot',
    'Comprehensive Full-Funnel Suite'
  ];

  setHoverRating(star: number): void {
    this.hoverRating.set(star);
  }

  clearHoverRating(): void {
    this.hoverRating.set(0);
  }

  setRating(star: number): void {
    this.selectedRating.set(star);
  }

  onSubmit(): void {
    if (this.feedbackForm.invalid) {
      this.feedbackForm.markAllAsTouched();
      return;
    }

    this.isSubmitting.set(true);

    const val = this.feedbackForm.value;

    setTimeout(() => {
      this.testimonialService.addTestimonial({
        clientName: val.clientName ?? 'Anonymous',
        role: val.role || 'Client Partner',
        company: val.company ?? 'Partner Brand',
        industry: val.serviceCategory ?? 'Creative & Marketing',
        quote: val.quote ?? '',
        rating: this.selectedRating(),
        featured: true,
        serviceCategory: val.serviceCategory ?? 'Digital Marketing',
        recommendation: val.recommendation ?? true
      });

      this.isSubmitting.set(false);
      this.isSubmitted.set(true);
      this.feedbackForm.reset({
        clientName: '',
        role: '',
        company: '',
        serviceCategory: 'Digital Marketing',
        quote: '',
        recommendation: true
      });
      this.selectedRating.set(5);
    }, 600);
  }

  resetForm(): void {
    this.isSubmitted.set(false);
  }
}
