import { Component, inject, signal } from '@angular/core';
import { NavigationEnd, Router, RouterOutlet } from '@angular/router';
import { filter } from 'rxjs';

import { NavbarComponent } from '../components/navbar/navbar.component';
import { FooterComponent } from '../components/footer/footer.component';

declare const AOS: { init: (opts?: unknown) => void; refresh: () => void };

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, NavbarComponent, FooterComponent],
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss',
})
export class AppComponent {
  private router = inject(Router);

  /** The public navbar/footer are hidden on the /admin area (it has its own shell). */
  isAdminArea = signal(false);

  constructor() {
    // Init scroll animations once the library (loaded via angular.json scripts) is ready.
    if (typeof AOS !== 'undefined') {
      AOS.init({ duration: 800, once: true });
    }

    this.router.events
      .pipe(filter((e): e is NavigationEnd => e instanceof NavigationEnd))
      .subscribe((e) => {
        this.isAdminArea.set(e.urlAfterRedirects.startsWith('/admin'));
        if (typeof AOS !== 'undefined') {
          AOS.refresh();
        }
      });
  }
}
