import { Component, inject, signal } from '@angular/core';
import { DatePipe } from '@angular/common';

import { PortfolioService } from '../../app/services/portfolio.service';
import { Certificate } from '../../app/models/portfolio.models';

@Component({
  selector: 'app-certifications',
  standalone: true,
  imports: [DatePipe],
  templateUrl: './certifications.component.html',
  styleUrl: './certifications.component.scss',
})
export class CertificationsComponent {
  private api = inject(PortfolioService);

  certificates = signal<Certificate[]>([]);
  loading = signal(true);
  failed = signal(false);

  constructor() {
    this.api.getCertificates().subscribe({
      next: (data) => {
        this.certificates.set(
          [...data].sort(
            (a, b) => new Date(b.issueDate).getTime() - new Date(a.issueDate).getTime()
          )
        );
        this.loading.set(false);
      },
      error: () => {
        this.loading.set(false);
        this.failed.set(true);
      },
    });
  }
}
