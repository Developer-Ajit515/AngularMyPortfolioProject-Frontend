import { Component, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';

import { PortfolioService } from '../../app/services/portfolio.service';
import { SocialLink } from '../../app/models/portfolio.models';

@Component({
  selector: 'app-footer',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './footer.component.html',
  styleUrl: './footer.component.scss',
})
export class FooterComponent {
  private api = inject(PortfolioService);

  socials = signal<SocialLink[]>([]);
  year = new Date().getFullYear();

  constructor() {
    this.api.getSocialLinks().subscribe({
      next: (data) => this.socials.set(data),
      error: () => this.socials.set([]),
    });
  }

  iconFor(platform: string): string {
    const key = (platform || '').toLowerCase();
    if (key.includes('git')) return 'fab fa-github';
    if (key.includes('linked')) return 'fab fa-linkedin-in';
    if (key.includes('twitter') || key.includes('x')) return 'fab fa-twitter';
    if (key.includes('insta')) return 'fab fa-instagram';
    if (key.includes('face')) return 'fab fa-facebook-f';
    if (key.includes('you')) return 'fab fa-youtube';
    return 'fas fa-link';
  }
}
