import { Component, inject, signal } from '@angular/core';
import { FormsModule, NgForm } from '@angular/forms';

import { PortfolioService } from '../../app/services/portfolio.service';
import { Education } from '../../app/models/portfolio.models';

@Component({
  selector: 'app-manage-education',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './manage-education.component.html',
})
export class ManageEducationComponent {
  private api = inject(PortfolioService);

  items = signal<Education[]>([]);
  loading = signal(true);
  saving = signal(false);
  error = signal<string | null>(null);

  editingId = signal<number | null>(null);
  model: Education = this.empty();

  constructor() {
    this.load();
  }

  private empty(): Education {
    return { id: 0, college: '', degree: '', branch: '', passingYear: new Date().getFullYear() };
  }

  load(): void {
    this.loading.set(true);
    this.api.getEducations().subscribe({
      next: (data) => {
        this.items.set([...data]);
        this.loading.set(false);
      },
      error: () => {
        this.error.set('Failed to load education.');
        this.loading.set(false);
      },
    });
  }

  edit(item: Education): void {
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
      this.api.updateEducation(this.editingId()!, this.model).subscribe({ next: done, error: fail });
    } else {
      this.api.addEducation(this.model).subscribe({ next: done, error: fail });
    }
  }

  remove(item: Education): void {
    if (!confirm(`Delete education "${item.degree}"?`)) return;
    this.api.deleteEducation(item.id).subscribe({
      next: () => this.load(),
      error: () => this.error.set('Delete failed.'),
    });
  }
}
