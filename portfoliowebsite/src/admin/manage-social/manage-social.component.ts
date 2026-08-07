import { Component, inject, signal } from '@angular/core';
import { FormsModule, NgForm } from '@angular/forms';

import { PortfolioService } from '../../app/services/portfolio.service';
import { SocialLink } from '../../app/models/portfolio.models';

@Component({
  selector: 'app-manage-social',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './manage-social.component.html',
})
export class ManageSocialComponent {
  private api = inject(PortfolioService);

  items = signal<SocialLink[]>([]);
  loading = signal(true);
  saving = signal(false);
  error = signal<string | null>(null);

  editingId = signal<number | null>(null);
  model: SocialLink = this.empty();

  constructor() {
    this.load();
  }

  private empty(): SocialLink {
    return { id: 0, platform: '', url: '' };
  }

  load(): void {
    this.loading.set(true);
    this.api.getSocialLinks().subscribe({
      next: (data) => {
        this.items.set([...data]);
        this.loading.set(false);
      },
      error: () => {
        this.error.set('Failed to load social links.');
        this.loading.set(false);
      },
    });
  }

  edit(item: SocialLink): void {
    this.editingId.set(item.id);
    this.model = { ...item };
    this.error.set(null);
  }

  cancel(): void {
    this.editingId.set(null);
    this.model = this.empty();
  }

  save(form: NgForm): void {
    if (form.invalid) {
      form.control.markAllAsTouched();
      return;
    }
    this.saving.set(true);
    this.error.set(null);

    const done = () => {
      this.saving.set(false);
      this.cancel();
      this.load();
    };
    const fail = () => {
      this.saving.set(false);
      this.error.set('Save failed. Please try again.');
    };

    if (this.editingId()) {
      this.api.updateSocialLink(this.editingId()!, this.model).subscribe({ next: done, error: fail });
    } else {
      this.api.addSocialLink(this.model).subscribe({ next: done, error: fail });
    }
  }

  remove(item: SocialLink): void {
    if (!confirm(`Delete social link "${item.platform}"?`)) return;
    this.api.deleteSocialLink(item.id).subscribe({
      next: () => this.load(),
      error: () => this.error.set('Delete failed.'),
    });
  }
}
