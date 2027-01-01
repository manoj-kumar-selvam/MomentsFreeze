/**
 * Purpose: Root layout shell that renders the loader, ambient background, header, footer, WhatsApp button, and router outlet.
 * Impact if changed: Changing layout imports breaks root rendering or shared navigation chrome.
 */
import { Component, OnInit, inject } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { HeaderComponent } from './shared/components/header/header.component';
import { FooterComponent } from './shared/components/footer/footer.component';
import { WhatsAppButtonComponent } from './shared/components/whatsapp-button/whatsapp-button.component';
import { PageLoaderComponent } from './shared/components/page-loader/page-loader.component';
import { AmbientBackgroundComponent } from './shared/components/ambient-background/ambient-background.component';
import { SmoothScrollService } from './shared/services/smooth-scroll.service';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [
    RouterOutlet,
    HeaderComponent,
    FooterComponent,
    WhatsAppButtonComponent,
    PageLoaderComponent,
    AmbientBackgroundComponent
  ],
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss'
})
export class AppComponent implements OnInit {
  private smoothScroll = inject(SmoothScrollService);

  ngOnInit(): void {
    this.smoothScroll.init();
  }
}
