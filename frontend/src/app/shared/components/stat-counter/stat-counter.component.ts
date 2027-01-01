/**
 * Purpose: Holds highlight KPI cards displayed by StatCounterComponent.
 * Impact if changed: Updating stats array changes metric counters wherever <app-stat-counter> is used (HomeComponent #about and AboutComponent).
 */
import { Component } from '@angular/core';

interface StatItem {
  value: string;
  label: string;
  detail: string;
}

@Component({
  selector: 'app-stat-counter',
  standalone: true,
  imports: [],
  templateUrl: './stat-counter.component.html',
  styleUrl: './stat-counter.component.scss'
})
export class StatCounterComponent {
  stats: StatItem[] = [
    { value: '25+', label: 'Clients Served', detail: 'Cafes, colleges, salons & local brands' },
    { value: '50+', label: 'Reels & Films Delivered', detail: 'Filmed on location in 4K and HD' },
    { value: '5', label: 'Industries Covered', detail: 'Cafe, College, Model, Photoshoot, Lifestyle' },
    { value: '100%', label: 'Original Shoots', detail: 'Filmed and edited by our own crew' }
  ];
}
