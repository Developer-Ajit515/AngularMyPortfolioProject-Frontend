import { Component, inject, signal } from '@angular/core';
import { FormsModule, NgForm } from '@angular/forms';

import { PortfolioService } from '../../app/services/portfolio.service';
import { Skill } from '../../app/models/portfolio.models';

@Component({
  selector: 'app-manage-skills',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './manage-skills.component.html',
})
export class ManageSkillsComponent {
  private api = inject(PortfolioService);

  items = signal<Skill[]>([]);
  loading = signal(true);
  saving = signal(false);
  error = signal<string | null>(null);

  editingId = signal<number | null>(null);
  model: Skill = this.empty();

  constructor() {
    this.load();
  }

  private empty(): Skill {
    return { id: 0, skillName: '', percentage: 0 };
  }

  load(): void {
    this.loading.set(true);
    this.api.getSkills().subscribe({
      next: (data) => {
        this.items.set([...data].sort((a, b) => b.percentage - a.percentage));
        this.loading.set(false);
      },
      error: () => {
        this.error.set('Failed to load skills.');
        this.loading.set(false);
      },
    });
  }

  edit(item: Skill): void {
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
      this.api.updateSkill(this.editingId()!, this.model).subscribe({ next: done, error: fail });
    } else {
      this.api.addSkill(this.model).subscribe({ next: done, error: fail });
    }
  }

  remove(item: Skill): void {
    if (!confirm(`Delete skill "${item.skillName}"?`)) return;
    this.api.deleteSkill(item.id).subscribe({
      next: () => this.load(),
      error: () => this.error.set('Delete failed.'),
    });
  }
}
