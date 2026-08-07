import { Component, inject, signal } from '@angular/core';
import { FormsModule, NgForm } from '@angular/forms';

import { PortfolioService } from '../../app/services/portfolio.service';
import { SocialLink } from '../../app/models/portfolio.models';

@Component({
  selector: 'app-contact',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './contact.component.html',
  styleUrl: './contact.component.scss',
})
export class ContactComponent {
  private api = inject(PortfolioService);

  model = { name: '', email: '', subject: '', message: '' };
  submitting = signal(false);
  success = signal(false);
  error = signal<string | null>(null);
  socials = signal<SocialLink[]>([]);

  constructor() {
    this.api.getSocialLinks().subscribe({
      next: (data) => this.socials.set(data),
      error: () => this.socials.set([]),
    });
  }

  submit(form: NgForm): void {
    if (form.invalid) {
      form.control.markAllAsTouched();
      return;
    }

    this.submitting.set(true);
    this.success.set(false);
    this.error.set(null);

    this.api.sendContactMessage(this.model).subscribe({
      next: () => {
        this.submitting.set(false);
        this.success.set(true);
        form.resetForm();
        this.model = { name: '', email: '', subject: '', message: '' };
      },
      error: () => {
        this.submitting.set(false);
        this.error.set('Something went wrong. Please try again later.');
      },
    });
  }

  iconFor(platform: string): string {
    const key = (platform || '').toLowerCase();
    if (key.includes('git')) return 'fab fa-github';
    if (key.includes('linked')) return 'fab fa-linkedin';
    if (key.includes('twitter') || key.includes('x')) return 'fab fa-twitter';
    if (key.includes('insta')) return 'fab fa-instagram';
    if (key.includes('face')) return 'fab fa-facebook';
    if (key.includes('you')) return 'fab fa-youtube';
    return 'fas fa-link';
  }
}
