import { Routes } from '@angular/router';

import { HomeComponent } from '../pages/home/home.component';
import { AboutComponent } from '../pages/about/about.component';
import { SkillsComponent } from '../pages/skills/skills.component';
import { ProjectsComponent } from '../pages/projects/projects.component';
import { ExperienceComponent } from '../pages/experience/experience.component';
import { EducationsComponent } from '../pages/educations/educations.component';
import { CertificationsComponent } from '../pages/certifications/certifications.component';
import { ServicesComponent } from '../pages/services/services.component';
import { ContactComponent } from '../pages/contact/contact.component';

import { authGuard } from './guards/auth.guard';

export const routes: Routes = [
  // -------- Public site --------
  { path: '', component: HomeComponent },
  { path: 'about', component: AboutComponent },
  { path: 'skills', component: SkillsComponent },
  { path: 'projects', component: ProjectsComponent },
  { path: 'experience', component: ExperienceComponent },
  { path: 'educations', component: EducationsComponent },
  { path: 'certifications', component: CertificationsComponent },
  { path: 'services', component: ServicesComponent },
  { path: 'contact', component: ContactComponent },

  // -------- Admin (JWT protected, lazy loaded) --------
  {
    path: 'admin/login',
    loadComponent: () =>
      import('../admin/login/login.component').then((m) => m.LoginComponent),
  },
  {
    path: 'admin',
    canActivate: [authGuard],
    loadComponent: () =>
      import('../admin/admin-layout/admin-layout.component').then(
        (m) => m.AdminLayoutComponent
      ),
    children: [
      { path: '', redirectTo: 'dashboard', pathMatch: 'full' },
      {
        path: 'dashboard',
        loadComponent: () =>
          import('../admin/dashboard/dashboard.component').then((m) => m.DashboardComponent),
      },
      {
        path: 'about',
        loadComponent: () =>
          import('../admin/manage-about/manage-about.component').then((m) => m.ManageAboutComponent),
      },
      {
        path: 'skills',
        loadComponent: () =>
          import('../admin/manage-skills/manage-skills.component').then((m) => m.ManageSkillsComponent),
      },
      {
        path: 'projects',
        loadComponent: () =>
          import('../admin/manage-projects/manage-projects.component').then((m) => m.ManageProjectsComponent),
      },
      {
        path: 'experience',
        loadComponent: () =>
          import('../admin/manage-experience/manage-experience.component').then((m) => m.ManageExperienceComponent),
      },
      {
        path: 'education',
        loadComponent: () =>
          import('../admin/manage-education/manage-education.component').then((m) => m.ManageEducationComponent),
      },
      {
        path: 'certificates',
        loadComponent: () =>
          import('../admin/manage-certificates/manage-certificates.component').then((m) => m.ManageCertificatesComponent),
      },
      {
        path: 'social-links',
        loadComponent: () =>
          import('../admin/manage-social/manage-social.component').then((m) => m.ManageSocialComponent),
      },
      {
        path: 'messages',
        loadComponent: () =>
          import('../admin/manage-messages/manage-messages.component').then((m) => m.ManageMessagesComponent),
      },
    ],
  },

  // Redirect invalid URLs to Home
  { path: '**', redirectTo: '' },
];
