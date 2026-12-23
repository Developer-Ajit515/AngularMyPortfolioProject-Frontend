import { Component, inject, signal } from '@angular/core';

import { PortfolioService } from '../../app/services/portfolio.service';
import { Project } from '../../app/models/portfolio.models';

@Component({
  selector: 'app-projects',
  standalone: true,
  imports: [],
  templateUrl: './projects.component.html',
  styleUrl: './projects.component.scss',
})
export class ProjectsComponent {
  private api = inject(PortfolioService);

  projects = signal<Project[]>([]);
  loading = signal(true);
  failed = signal(false);

  constructor() {
    this.api.getProjects().subscribe({
      next: (data) => {
        this.projects.set(data);
        this.loading.set(false);
      },
      error: () => {
        this.loading.set(false);
        this.failed.set(true);
      },
    });
  }

  hasLink(url: string | null | undefined): boolean {
    return !!url && url.trim() !== '' && url.trim() !== '#';
  }
  getImageUrl(path: string | null | undefined): string {
  if (!path) return '/assets/project.svg';

  if (path.startsWith('http')) return path;

  return `/${path.replace(/^\/+/, '')}`;
}
}
