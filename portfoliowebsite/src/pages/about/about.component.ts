import { Component, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';

import { PortfolioService } from '../../app/services/portfolio.service';
import { About } from '../../app/models/portfolio.models';

@Component({
  selector: 'app-about',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './about.component.html',
  styleUrl: './about.component.scss',
})
export class AboutComponent {
  private api = inject(PortfolioService);

  about = signal<About | null>(null);

  constructor() {
    this.api.getAbout().subscribe({
      next: (data) => this.about.set(data[0] ?? null),
      error: () => this.about.set(null),
    });
  }

  getImageUrl(path: string | null | undefined): string {
    if (!path) return '/assets/Profile.jpg';

    if (path.startsWith('http')) return path;

    return `/${path.replace(/^\/+/, '')}`;
  }
}