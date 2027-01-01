/**
 * Purpose: Site footer component providing quick pillar links, section scrolling, and studio contact links.
 * Impact if changed: Changing scrollToSection or routes affects footer navigation across all public pages.
 */
import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { NavigationScrollService } from '../../services/navigation-scroll.service';

@Component({
  selector: 'app-footer',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './footer.component.html',
  styleUrl: './footer.component.scss'
})
export class FooterComponent {
  private navScroll = inject(NavigationScrollService);

  currentYear = new Date().getFullYear();

  scrollToSection(sectionId: string, event?: Event): void {
    this.navScroll.scrollToSection(sectionId, event);
  }
}
