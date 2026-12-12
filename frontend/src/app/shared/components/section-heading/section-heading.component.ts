/**
 * Purpose: Reusable section title component accepting badge, title, subtitle, and left/center alignment inputs.
 * Impact if changed: Changing required/optional inputs affects headings across HomeComponent, AboutComponent, and ServiceDetailComponent.
 */
import { Component, input } from '@angular/core';

@Component({
  selector: 'app-section-heading',
  standalone: true,
  templateUrl: './section-heading.component.html',
  styleUrl: './section-heading.component.scss'
})
export class SectionHeadingComponent {
  badge = input<string>('');
  title = input.required<string>();
  subtitle = input<string>('');
  align = input<'left' | 'center'>('center');
}
