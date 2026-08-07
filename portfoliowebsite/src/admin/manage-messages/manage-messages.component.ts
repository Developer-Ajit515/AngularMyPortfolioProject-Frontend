import { Component, inject, signal } from '@angular/core';
import { DatePipe } from '@angular/common';

import { PortfolioService } from '../../app/services/portfolio.service';
import { ContactMessage } from '../../app/models/portfolio.models';

@Component({
  selector: 'app-manage-messages',
  standalone: true,
  imports: [DatePipe],
  templateUrl: './manage-messages.component.html',
})
export class ManageMessagesComponent {
  private api = inject(PortfolioService);

  items = signal<ContactMessage[]>([]);
  loading = signal(true);
  error = signal<string | null>(null);

  constructor() {
    this.load();
  }

  load(): void {
    this.loading.set(true);
    this.api.getContactMessages().subscribe({
      next: (data) => {
        this.items.set([...data]);
        this.loading.set(false);
      },
      error: () => {
        this.error.set('Failed to load messages.');
        this.loading.set(false);
      },
    });
  }

  remove(item: ContactMessage): void {
    if (!confirm(`Delete message from "${item.name}"?`)) return;
    this.api.deleteContactMessage(item.id).subscribe({
      next: () => this.load(),
      error: () => this.error.set('Delete failed.'),
    });
  }
}
