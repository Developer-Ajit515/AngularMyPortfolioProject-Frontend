import { Component, inject, signal } from '@angular/core';
import { DatePipe } from '@angular/common';

import { PortfolioService } from '../../app/services/portfolio.service';
import { Experience } from '../../app/models/portfolio.models';

@Component({
  selector: 'app-experience',
  standalone: true,
  imports: [DatePipe],
  templateUrl: './experience.component.html',
  styleUrl: './experience.component.scss',
})
export class ExperienceComponent {
  private api = inject(PortfolioService);

  experiences = signal<Experience[]>([]);
  loading = signal(true);
  failed = signal(false);

  constructor() {
    this.api.getExperiences().subscribe({
      next: (data) => {
        this.experiences.set(
          [...data].sort(
            (a, b) => new Date(b.startDate).getTime() - new Date(a.startDate).getTime()
          )
        );
        this.loading.set(false);
      },
      error: () => {
        this.loading.set(false);
        this.failed.set(true);
      },
    });
  }

  /** Treats a far-future / unset end date as "Present". */
  isPresent(endDate: string): boolean {
    if (!endDate) return true;
    return new Date(endDate).getTime() >= new Date().getTime();
  }
}
