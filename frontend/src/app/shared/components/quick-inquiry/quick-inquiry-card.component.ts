/**
 * Purpose: Reusable 4-field Contact form (Name, Email, Phone, Service dropdown) submitting silently via Web3Forms JSON fetch with a 12s timeout guard plus a direct WhatsApp shortcut.
 * Impact if changed: Updating web3formsAccessKey, serviceOptions, validation rules, or payload fields affects client lead delivery and WhatsApp fallback links.
 */
import {
  Component,
  computed,
  effect,
  input,
  signal
} from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-quick-inquiry-card',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './quick-inquiry-card.component.html',
  styleUrl: './quick-inquiry-card.component.scss'
})
export class QuickInquiryCardComponent {
  private readonly whatsappNumber = '919962684482';
  private readonly web3formsEndpoint = 'https://api.web3forms.com/submit';
  private readonly web3formsAccessKey = '186b1511-35a1-415d-9ce8-d9b09a811689';

  inModal = input<boolean>(false);
  prefillNeed = input<string | null>(null);

  readonly serviceOptions: string[] = [
    'Digital Marketing & Ads',
    'Reels & Brand Videos',
    'Commercial Photoshoot',
    'SEO & Google Maps',
    'Social Media Management',
    'Web Design & Web Applications'
  ];

  readonly visitorName = signal<string>('');
  readonly visitorEmail = signal<string>('');
  readonly visitorPhone = signal<string>('');
  readonly selectedService = signal<string>('');

  readonly isSubmitting = signal<boolean>(false);
  readonly isSubmitted = signal<boolean>(false);
  readonly validationError = signal<string>('');
  readonly submitError = signal<string>('');

  /** Encoded WhatsApp deep link containing the visitor's selected service and contact details. */
  readonly whatsappHref = computed<string>(() => {
    const lines = [
      'Hi Moments Freeze!',
      `Service: ${this.selectedService() || 'Not specified'}`
    ];

    const name = this.visitorName().trim();
    if (name) {
      lines.push(`Name: ${name}`);
    }

    const phone = this.visitorPhone().trim();
    if (phone) {
      lines.push(`Phone: ${phone}`);
    }

    const email = this.visitorEmail().trim();
    if (email) {
      lines.push(`Email: ${email}`);
    }

    return `https://wa.me/${this.whatsappNumber}?text=${encodeURIComponent(lines.join('\n'))}`;
  });

  constructor() {
    effect(() => {
      const prefill = this.prefillNeed();
      if (prefill) {
        const matched = this.serviceOptions.find(opt =>
          opt.toLowerCase().includes(prefill.toLowerCase()) ||
          prefill.toLowerCase().includes(opt.toLowerCase())
        );
        this.selectedService.set(matched || prefill);
        this.isSubmitted.set(false);
        this.validationError.set('');
        this.submitError.set('');
      }
    });
  }

  /** Validates Name, Email, Phone, and Service and submits via Web3Forms with a 12s timeout guard. */
  async submitContactForm(event: Event): Promise<void> {
    event.preventDefault();
    if (this.isSubmitting()) return;

    const name = this.visitorName().trim();
    const email = this.visitorEmail().trim();
    const phone = this.visitorPhone().trim();
    const service = this.selectedService().trim();

    this.validationError.set('');
    this.submitError.set('');

    if (name.length < 2) {
      this.validationError.set('Please enter your name.');
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      this.validationError.set('Please enter a valid email address.');
      return;
    }

    const phoneDigits = phone.replace(/\D/g, '');
    if (phoneDigits.length < 7) {
      this.validationError.set('Please enter a valid phone number.');
      return;
    }

    if (!service) {
      this.validationError.set('Please select a service from the dropdown.');
      return;
    }

    this.isSubmitting.set(true);

    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 12000);

    try {
      const response = await fetch(this.web3formsEndpoint, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json'
        },
        signal: controller.signal,
        body: JSON.stringify({
          access_key: this.web3formsAccessKey,
          subject: `New Contact Inquiry: ${service}`,
          from_name: 'Moments Freeze Website',
          name,
          email,
          phone,
          service,
          botcheck: false
        })
      });

      const result = await response.json().catch(() => ({}));

      if (!response.ok || !result.success) {
        throw new Error(result.message || 'Unable to send inquiry right now.');
      }

      this.isSubmitted.set(true);
    } catch (err) {
      const isAbort = err instanceof DOMException && err.name === 'AbortError';
      this.submitError.set(
        isAbort
          ? 'The request timed out. Please try again or tap "Chat on WhatsApp Instead" below.'
          : 'Could not send message right now. Please try again or tap "Chat on WhatsApp Instead" below.'
      );
    } finally {
      clearTimeout(timeoutId);
      this.isSubmitting.set(false);
    }
  }

  /** Clears any inline validation error as soon as the user edits a field. */
  onFieldChange(
    field: 'name' | 'email' | 'phone' | 'service',
    value: string
  ): void {
    this.validationError.set('');
    this.submitError.set('');
    if (field === 'name') this.visitorName.set(value);
    else if (field === 'email') this.visitorEmail.set(value);
    else if (field === 'phone') this.visitorPhone.set(value);
    else this.selectedService.set(value);
  }

  /** Resets all four fields for another inquiry. */
  reset(): void {
    this.visitorName.set('');
    this.visitorEmail.set('');
    this.visitorPhone.set('');
    this.selectedService.set('');
    this.validationError.set('');
    this.submitError.set('');
    this.isSubmitting.set(false);
    this.isSubmitted.set(false);
  }
}
