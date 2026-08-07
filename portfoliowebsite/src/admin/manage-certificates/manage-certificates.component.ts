import { Component, inject, signal } from '@angular/core';
import { FormsModule, NgForm } from '@angular/forms';
import { DatePipe } from '@angular/common';

import { PortfolioService } from '../../app/services/portfolio.service';
import { Certificate } from '../../app/models/portfolio.models';

@Component({
  selector: 'app-manage-certificates',
  standalone: true,
  imports: [FormsModule, DatePipe],
  templateUrl: './manage-certificates.component.html',
})
export class ManageCertificatesComponent {
  private api = inject(PortfolioService);

  items = signal<Certificate[]>([]);
  loading = signal(true);
  saving = signal(false);
  error = signal<string | null>(null);

  editingId = signal<number | null>(null);
  model: Certificate = this.empty();

  constructor() {
    this.load();
  }

  private empty(): Certificate {
    return { id: 0, certificateName: '', organization: '', issueDate: '' };
  }

  load(): void {
    this.loading.set(true);
    this.api.getCertificates().subscribe({
      next: (data) => {
        this.items.set([...data]);
        this.loading.set(false);
      },
      error: () => {
        this.error.set('Failed to load certificates.');
        this.loading.set(false);
      },
    });
  }

  edit(item: Certificate): void {
    this.editingId.set(item.id);
    this.model = {
      ...item,
      issueDate: (item.issueDate ?? '').substring(0, 10),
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
      this.api.updateCertificate(this.editingId()!, this.model).subscribe({ next: done, error: fail });
    } else {
      this.api.addCertificate(this.model).subscribe({ next: done, error: fail });
    }
  }

  remove(item: Certificate): void {
    if (!confirm(`Delete certificate "${item.certificateName}"?`)) return;
    this.api.deleteCertificate(item.id).subscribe({
      next: () => this.load(),
      error: () => this.error.set('Delete failed.'),
    });
  }
}
