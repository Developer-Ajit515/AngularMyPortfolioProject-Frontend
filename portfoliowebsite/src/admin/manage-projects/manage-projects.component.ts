import { Component, inject, signal } from '@angular/core';
import { FormsModule, NgForm } from '@angular/forms';

import { PortfolioService } from '../../app/services/portfolio.service';
import { Project } from '../../app/models/portfolio.models';

@Component({
  selector: 'app-manage-projects',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './manage-projects.component.html',
})
export class ManageProjectsComponent {
  private api = inject(PortfolioService);

  items = signal<Project[]>([]);
  loading = signal(true);
  saving = signal(false);
  error = signal<string | null>(null);

  editingId = signal<number | null>(null);
  model: Project = this.empty();

  constructor() {
    this.load();
  }

  private empty(): Project {
    return { id: 0, title: '', description: '', gitHubUrl: '', liveUrl: '', imageUrl: '' };
  }

  load(): void {
    this.loading.set(true);
    this.api.getProjects().subscribe({
      next: (data) => {
        this.items.set([...data]);
        this.loading.set(false);
      },
      error: () => {
        this.error.set('Failed to load projects.');
        this.loading.set(false);
      },
    });
  }

  edit(item: Project): void {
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
      this.api.updateProject(this.editingId()!, this.model).subscribe({ next: done, error: fail });
    } else {
      this.api.addProject(this.model).subscribe({ next: done, error: fail });
    }
  }

  remove(item: Project): void {
    if (!confirm(`Delete project "${item.title}"?`)) return;
    this.api.deleteProject(item.id).subscribe({
      next: () => this.load(),
      error: () => this.error.set('Delete failed.'),
    });
  }
}
