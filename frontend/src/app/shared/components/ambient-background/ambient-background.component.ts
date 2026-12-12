/**
 * Purpose: Decorative fixed background layer displaying floating soft-gold orbs and dust particles across public pages.
 * Impact if changed: Changing template or styles affects visual backdrop depth on all routes via AppComponent.
 */
import { Component, ChangeDetectionStrategy } from '@angular/core';

/**
 * AmbientBackgroundComponent
 * Subtle ambient gold gradient elements and gentle floating particles.
 * Fulfills GEMINI.md Section 8:
 * - "Add subtle animated gold gradient elements"
 * - "Use gentle floating shapes or particles where appropriate"
 * - "Keep the dark base clean and uncluttered"
 */
@Component({
  selector: 'app-ambient-background',
  standalone: true,
  templateUrl: './ambient-background.component.html',
  styleUrl: './ambient-background.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class AmbientBackgroundComponent {}
