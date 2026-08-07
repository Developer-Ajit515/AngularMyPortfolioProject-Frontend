import { Component, inject, signal } from '@angular/core';
import { FormsModule, NgForm } from '@angular/forms';
import { DatePipe } from '@angular/common';

import { PortfolioService } from '../../app/services/portfolio.service';
import { Experience } from '../../app/models/portfolio.models';

@Component({
  selector: 'app-manage-experience',
  standalone: true,
  imports: [FormsModule, DatePipe],
  templateUrl: './manage-experience.component.html',
})
export class ManageExperienceComponent {
  private api = inject(PortfolioService);

  items = signal<Experience[]>([]);
  loading = signal(true);
  saving = signal(false);
  error = signal<string | null>(null);

  editingId = signal<number | null>(null);
  model: Experience = this.empty();

  constructor() {
    this.load();
  }

  private empty(): Experience {
    return {
      id: 0,
      companyName: '',
      designation: '',
      startDate: '',
      endDate: '',
      description: '',
    };
  }

  load(): void {
    this.loading.set(true);
    this.api.getExperiences().subscribe({
      next: (data) => {
        this.items.set([...data]);
        this.loading.set(false);
      },
      error: () => {
        this.error.set('Failed to load experiences.');
        this.loading.set(false);
      },
    });
  }

  edit(item: Experience): void {
    this.editingId.set(item.id);
    this.model = {
      ...item,
      startDate: (item.startDate ?? '').substring(0, 10),
      endDate: (item.endDate ?? '').substring(0, 10),
    };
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
      this.api.updateExperience(this.editingId()!, this.model).subscribe({ next: done, error: fail });
    } else {
      this.api.addExperience(this.model).subscribe({ next: done, error: fail });
    }
  }

  remove(item: Experience): void {
    if (!confirm(`Delete experience at "${item.companyName}"?`)) return;
    this.api.deleteExperience(item.id).subscribe({
      next: () => this.load(),
      error: () => this.error.set('Delete failed.'),
    });
  }
}
