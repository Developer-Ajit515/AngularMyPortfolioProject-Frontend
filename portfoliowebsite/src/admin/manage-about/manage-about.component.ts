import { Component, inject, signal } from '@angular/core';
import { FormsModule, NgForm } from '@angular/forms';

import { PortfolioService } from '../../app/services/portfolio.service';
import { About } from '../../app/models/portfolio.models';

@Component({
  selector: 'app-manage-about',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './manage-about.component.html',
})
export class ManageAboutComponent {
  private api = inject(PortfolioService);

  items = signal<About[]>([]);
  loading = signal(true);
  saving = signal(false);
  error = signal<string | null>(null);

  editingId = signal<number | null>(null);
  model: About = this.empty();

  constructor() {
    this.load();
  }

  private empty(): About {
    return { id: 0, fullName: '', designation: '', description: '', imageUrl: '' };
  }

  load(): void {
    this.loading.set(true);
    this.api.getAbout().subscribe({
      next: (data) => {
        this.items.set([...data]);
        this.loading.set(false);
      },
      error: () => {
        this.error.set('Failed to load about.');
        this.loading.set(false);
      },
    });
  }

  edit(item: About): void {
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
      this.api.updateAbout(this.editingId()!, this.model).subscribe({ next: done, error: fail });
    } else {
      this.api.addAbout(this.model).subscribe({ next: done, error: fail });
    }
  }

  remove(item: About): void {
    if (!confirm(`Delete about "${item.fullName}"?`)) return;
    this.api.deleteAbout(item.id).subscribe({
      next: () => this.load(),
      error: () => this.error.set('Delete failed.'),
    });
  }
}
