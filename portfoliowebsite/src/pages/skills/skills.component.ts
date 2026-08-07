import { Component, inject, signal } from '@angular/core';

import { PortfolioService } from '../../app/services/portfolio.service';
import { Skill } from '../../app/models/portfolio.models';

@Component({
  selector: 'app-skills',
  standalone: true,
  imports: [],
  templateUrl: './skills.component.html',
  styleUrl: './skills.component.scss',
})
export class SkillsComponent {
  private api = inject(PortfolioService);

  skills = signal<Skill[]>([]);
  loading = signal(true);
  failed = signal(false);

  constructor() {
    this.api.getSkills().subscribe({
      next: (data) => {
        this.skills.set([...data].sort((a, b) => b.percentage - a.percentage));
        this.loading.set(false);
      },
      error: () => {
        this.loading.set(false);
        this.failed.set(true);
      },
    });
  }
}
