import { Component, inject } from '@angular/core';
import { RouterLink, RouterLinkActive, RouterOutlet, Router } from '@angular/router';

import { AuthService } from '../../app/services/auth.service';

interface NavItem {
  path: string;
  label: string;
  icon: string;
}

@Component({
  selector: 'app-admin-layout',
  standalone: true,
  imports: [RouterOutlet, RouterLink, RouterLinkActive],
  templateUrl: './admin-layout.component.html',
})
export class AdminLayoutComponent {
  private auth = inject(AuthService);
  private router = inject(Router);

  username = this.auth.username;

  nav: NavItem[] = [
    { path: 'dashboard', label: 'Dashboard', icon: 'fas fa-gauge-high' },
    { path: 'about', label: 'About', icon: 'fas fa-user' },
    { path: 'skills', label: 'Skills', icon: 'fas fa-bars-progress' },
    { path: 'projects', label: 'Projects', icon: 'fas fa-diagram-project' },
    { path: 'experience', label: 'Experience', icon: 'fas fa-briefcase' },
    { path: 'education', label: 'Education', icon: 'fas fa-graduation-cap' },
    { path: 'certificates', label: 'Certificates', icon: 'fas fa-certificate' },
    { path: 'social-links', label: 'Social Links', icon: 'fas fa-share-nodes' },
    { path: 'messages', label: 'Messages', icon: 'fas fa-envelope' },
  ];

  logout(): void {
    this.auth.logout();
    this.router.navigate(['/admin/login']);
  }
}
