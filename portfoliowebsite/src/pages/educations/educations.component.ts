import { Component, inject, signal } from '@angular/core';

import { PortfolioService } from '../../app/services/portfolio.service';
import { Education } from '../../app/models/portfolio.models';

@Component({
  selector: 'app-educations',
  standalone: true,
  imports: [],
  templateUrl: './educations.component.html',
  styleUrl: './educations.component.scss',
})
export class EducationsComponent {
  private api = inject(PortfolioService);

  educations = signal<Education[]>([]);
  loading = signal(true);
  failed = signal(false);

  constructor() {
    this.api.getEducations().subscribe({
      next: (data) => {
        this.educations.set([...data].sort((a, b) => b.passingYear - a.passingYear));
        this.loading.set(false);
      },
      error: () => {
        this.loading.set(false);
        this.failed.set(true);
      },
    });
  }
}
