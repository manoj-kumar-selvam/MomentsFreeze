import { Component, signal, inject } from '@angular/core';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { ConsultationService } from '../../../core/services/consultation.service';

@Component({
  selector: 'app-consultation-form',
  standalone: true,
  imports: [ReactiveFormsModule],
  templateUrl: './consultation-form.component.html',
  styleUrl: './consultation-form.component.scss'
})
export class ConsultationFormComponent {
  private fb = inject(FormBuilder);
  private consultationService = inject(ConsultationService);

  isSubmitting = signal(false);
  submitSuccess = signal(false);
  errorMessage = signal('');

  form: FormGroup = this.fb.group({
    name: ['', [Validators.required, Validators.minLength(2)]],
    phone: ['', [Validators.required, Validators.pattern(/^[0-9+\-\s()]{7,20}$/)]],
    email: ['', [Validators.required, Validators.email]],
    serviceInterested: ['Social Media Management', Validators.required],
    message: ['', [Validators.required, Validators.minLength(10)]]
  });

  get f() {
    return this.form.controls;
  }

  onSubmit(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    this.isSubmitting.set(true);
    this.errorMessage.set('');

    this.consultationService.submitInquiry(this.form.value).subscribe({
      next: (res) => {
        this.isSubmitting.set(false);
        this.submitSuccess.set(true);
        this.form.reset({
          serviceInterested: 'Social Media Management'
        });
      },
      error: () => {
        this.isSubmitting.set(false);
        this.errorMessage.set('Something went wrong submitting your request. Please try again or WhatsApp us directly.');
      }
    });
  }

  resetSuccess(): void {
    this.submitSuccess.set(false);
  }
}
