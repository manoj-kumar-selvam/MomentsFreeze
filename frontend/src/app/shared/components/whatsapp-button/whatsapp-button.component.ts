/**
 * Purpose: Builds the floating WhatsApp chat link using configurable phoneNumber and defaultMessage inputs.
 * Impact if changed: Changing phoneNumber or URL format updates the sitewide WhatsApp chat button in AppComponent.
 */
import { Component, input } from '@angular/core';

@Component({
  selector: 'app-whatsapp-button',
  standalone: true,
  templateUrl: './whatsapp-button.component.html',
  styleUrl: './whatsapp-button.component.scss'
})
export class WhatsAppButtonComponent {
  phoneNumber = input<string>('919962684482');
  defaultMessage = input<string>('Hi Moments Freeze team, I would like to inquire about your digital marketing and video production services.');

  get whatsappUrl(): string {
    const encoded = encodeURIComponent(this.defaultMessage());
    return `https://wa.me/${this.phoneNumber()}?text=${encoded}`;
  }
}
