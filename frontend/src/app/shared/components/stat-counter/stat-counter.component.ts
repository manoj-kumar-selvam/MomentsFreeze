import { Component } from '@angular/core';

interface StatItem {
  value: string;
  label: string;
  detail: string;
}

@Component({
  selector: 'app-stat-counter',
  standalone: true,
  templateUrl: './stat-counter.component.html',
  styleUrl: './stat-counter.component.scss'
})
export class StatCounterComponent {
  stats: StatItem[] = [
    { value: '250+', label: 'Campaigns Launched', detail: 'Across regional retail, food & real estate' },
    { value: '4.8x', label: 'Average Client ROAS', detail: 'Verified return on paid ad spend' },
    { value: '15M+', label: 'Local Impressions', detail: 'Cinematic video views & discovery reach' },
    { value: '98%', label: 'Client Retention', detail: 'Long-term boutique growth partners' }
  ];
}
