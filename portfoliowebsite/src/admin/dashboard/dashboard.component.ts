import { Component, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { forkJoin } from 'rxjs';

import { PortfolioService } from '../../app/services/portfolio.service';

interface Tile {
  label: string;
  value: number;
  icon: string;
  link: string;
}

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './dashboard.component.html',
})
export class DashboardComponent {
  private api = inject(PortfolioService);

  tiles = signal<Tile[]>([]);
  loading = signal(true);

  constructor() {
    forkJoin({
      skills: this.api.getSkills(),
      projects: this.api.getProjects(),
      experiences: this.api.getExperiences(),
      educations: this.api.getEducations(),
      certificates: this.api.getCertificates(),
      socials: this.api.getSocialLinks(),
      messages: this.api.getContactMessages(),
    }).subscribe({
      next: (r) => {
        this.tiles.set([
          { label: 'Skills', value: r.skills.length, icon: 'fas fa-bars-progress', link: '/admin/skills' },
          { label: 'Projects', value: r.projects.length, icon: 'fas fa-diagram-project', link: '/admin/projects' },
          { label: 'Experience', value: r.experiences.length, icon: 'fas fa-briefcase', link: '/admin/experience' },
          { label: 'Education', value: r.educations.length, icon: 'fas fa-graduation-cap', link: '/admin/education' },
          { label: 'Certificates', value: r.certificates.length, icon: 'fas fa-certificate', link: '/admin/certificates' },
          { label: 'Social Links', value: r.socials.length, icon: 'fas fa-share-nodes', link: '/admin/social-links' },
          { label: 'Messages', value: r.messages.length, icon: 'fas fa-envelope', link: '/admin/messages' },
        ]);
        this.loading.set(false);
      },
      error: () => this.loading.set(false),
    });
  }
}
