import { Component, computed, inject, signal } from '@angular/core';
import { RouterModule } from '@angular/router';

import { PortfolioService } from '../../app/services/portfolio.service';
import { About, Project, Skill } from '../../app/models/portfolio.models';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [RouterModule],
  templateUrl: './home.component.html',
  styleUrl: './home.component.scss',
})
export class HomeComponent {
  private api = inject(PortfolioService);

  about = signal<About | null>(null);
  skills = signal<Skill[]>([]);
  projects = signal<Project[]>([]);

  /** Top 4 skills by proficiency, for the home highlights strip. */
  topSkills = computed(() =>
    [...this.skills()].sort((a, b) => b.percentage - a.percentage).slice(0, 4)
  );
  /** First 3 projects as "featured". */
  featuredProjects = computed(() => this.projects().slice(0, 3));

  constructor() {
    this.api.getAbout().subscribe({ next: (d) => this.about.set(d[0] ?? null), error: () => {} });
    this.api.getSkills().subscribe({ next: (d) => this.skills.set(d), error: () => {} });
    this.api.getProjects().subscribe({ next: (d) => this.projects.set(d), error: () => {} });
  }

  onImageError(event: Event): void {
  const img = event.target as HTMLImageElement;

  if (!img.src.endsWith('/assets/AboutMe.png')) {
    img.src = 'assets/AboutMe.png';
  }
}
}
