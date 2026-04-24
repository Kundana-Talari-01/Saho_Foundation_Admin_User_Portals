import { Component, OnInit } from '@angular/core';
import { RouterOutlet, Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { SidebarComponent } from './components/sidebar/sidebar.component';
import { AuthService } from './services/auth.service';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, RouterOutlet, SidebarComponent],
  template: `
    <div class="page-container" *ngIf="showLayout">
      <app-sidebar></app-sidebar>
      <main class="main-content">
        <router-outlet></router-outlet>
      </main>
    </div>
    <router-outlet *ngIf="!showLayout"></router-outlet>
  `,
  styles: []
})
export class AppComponent implements OnInit {
  showLayout = false;

  constructor(private router: Router, private authService: AuthService) {
    this.router.events.subscribe(() => {
      this.updateLayoutVisibility();
    });
  }

  ngOnInit(): void {
    this.updateLayoutVisibility();
  }

  private updateLayoutVisibility(): void {
    this.showLayout = this.authService.isAuthenticated() && this.isAdminRoute();
  }

  private isAdminRoute(): boolean {
    const url = this.router.url;

    return url.startsWith('/dashboard')
      || url.startsWith('/students')
      || url.startsWith('/sponsors');
  }
}
