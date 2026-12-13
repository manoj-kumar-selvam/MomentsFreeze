/**
 * Purpose: Builds the floating direct Call link using configurable phoneNumber input.
 * Impact if changed: Changing phoneNumber or URL format updates the sitewide floating Call button in AppComponent.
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

  get callUrl(): string {
    return `tel:+${this.phoneNumber()}`;
  }
}
