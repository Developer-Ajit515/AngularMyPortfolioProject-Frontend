import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

import { environment } from '../../environments/environment';
import {
  About,
  Skill,
  Project,
  Experience,
  Education,
  Certificate,
  ContactMessage,
  SocialLink,
} from '../models/portfolio.models';

/**
 * Single gateway to every portfolio endpoint on the PortfolioAPI backend.
 * Public reads (GET) are anonymous; writes are protected by the API's
 * [Authorize] attribute and carry the JWT via the auth interceptor.
 */
@Injectable({ providedIn: 'root' })
export class PortfolioService {
  private http = inject(HttpClient);
  private base = environment.apiUrl;

  // ---------- About ----------
  getAbout(): Observable<About[]> {
    return this.http.get<About[]>(`${this.base}/About`);
  }
  addAbout(body: About): Observable<About> {
    return this.http.post<About>(`${this.base}/About`, body);
  }
  updateAbout(id: number, body: About): Observable<unknown> {
    return this.http.put(`${this.base}/About/${id}`, body);
  }
  deleteAbout(id: number): Observable<unknown> {
    return this.http.delete(`${this.base}/About/${id}`);
  }

  // ---------- Skills ----------
  getSkills(): Observable<Skill[]> {
    return this.http.get<Skill[]>(`${this.base}/Skill`);
  }
  addSkill(body: Skill): Observable<Skill> {
    return this.http.post<Skill>(`${this.base}/Skill`, body);
  }
  updateSkill(id: number, body: Skill): Observable<unknown> {
    return this.http.put(`${this.base}/Skill/${id}`, body);
  }
  deleteSkill(id: number): Observable<unknown> {
    return this.http.delete(`${this.base}/Skill/${id}`);
  }

  // ---------- Projects ----------
  getProjects(): Observable<Project[]> {
    return this.http.get<Project[]>(`${this.base}/Project`);
  }
  addProject(body: Project): Observable<Project> {
    return this.http.post<Project>(`${this.base}/Project`, body);
  }
  updateProject(id: number, body: Project): Observable<unknown> {
    return this.http.put(`${this.base}/Project/${id}`, body);
  }
  deleteProject(id: number): Observable<unknown> {
    return this.http.delete(`${this.base}/Project/${id}`);
  }

  // ---------- Experience ----------
  getExperiences(): Observable<Experience[]> {
    return this.http.get<Experience[]>(`${this.base}/Experience`);
  }
  addExperience(body: Experience): Observable<Experience> {
    return this.http.post<Experience>(`${this.base}/Experience`, body);
  }
  updateExperience(id: number, body: Experience): Observable<unknown> {
    return this.http.put(`${this.base}/Experience/${id}`, body);
  }
  deleteExperience(id: number): Observable<unknown> {
    return this.http.delete(`${this.base}/Experience/${id}`);
  }

  // ---------- Education ----------
  getEducations(): Observable<Education[]> {
    return this.http.get<Education[]>(`${this.base}/Education`);
  }
  addEducation(body: Education): Observable<Education> {
    return this.http.post<Education>(`${this.base}/Education`, body);
  }
  updateEducation(id: number, body: Education): Observable<unknown> {
    return this.http.put(`${this.base}/Education/${id}`, body);
  }
  deleteEducation(id: number): Observable<unknown> {
    return this.http.delete(`${this.base}/Education/${id}`);
  }

  // ---------- Certificates ----------
  getCertificates(): Observable<Certificate[]> {
    return this.http.get<Certificate[]>(`${this.base}/Certificate`);
  }
  addCertificate(body: Certificate): Observable<Certificate> {
    return this.http.post<Certificate>(`${this.base}/Certificate`, body);
  }
  updateCertificate(id: number, body: Certificate): Observable<unknown> {
    return this.http.put(`${this.base}/Certificate/${id}`, body);
  }
  deleteCertificate(id: number): Observable<unknown> {
    return this.http.delete(`${this.base}/Certificate/${id}`);
  }

  // ---------- Social Links ----------
  getSocialLinks(): Observable<SocialLink[]> {
    return this.http.get<SocialLink[]>(`${this.base}/SocialLink`);
  }
  addSocialLink(body: SocialLink): Observable<SocialLink> {
    return this.http.post<SocialLink>(`${this.base}/SocialLink`, body);
  }
  updateSocialLink(id: number, body: SocialLink): Observable<unknown> {
    return this.http.put(`${this.base}/SocialLink/${id}`, body);
  }
  deleteSocialLink(id: number): Observable<unknown> {
    return this.http.delete(`${this.base}/SocialLink/${id}`);
  }

  // ---------- Contact messages ----------
  /** Public contact form submission (anonymous). */
  sendContactMessage(body: Partial<ContactMessage>): Observable<unknown> {
    return this.http.post(`${this.base}/Contact`, body);
  }
  /** Admin-only: read all inbound messages. */
  getContactMessages(): Observable<ContactMessage[]> {
    return this.http.get<ContactMessage[]>(`${this.base}/Contact`);
  }
  deleteContactMessage(id: number): Observable<unknown> {
    return this.http.delete(`${this.base}/Contact/${id}`);
  }
}
