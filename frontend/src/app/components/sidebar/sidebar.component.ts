import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink, RouterLinkActive, Router } from '@angular/router';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-sidebar',
  standalone: true,
  imports: [CommonModule, RouterLink, RouterLinkActive, MatIconModule, MatButtonModule],
  template: `
    <aside class="sidebar">
      <div class="sidebar-header">
        <h1>SAHO Foundation</h1>
      </div>
      <nav class="sidebar-nav">
        <a routerLink="/dashboard" routerLinkActive="active" class="nav-item">
          <mat-icon>dashboard</mat-icon>
          <span>Dashboard</span>
        </a>
        <a routerLink="/students" routerLinkActive="active" class="nav-item">
          <mat-icon>school</mat-icon>
          <span>Students Management</span>
        </a>
        <a routerLink="/sponsors" routerLinkActive="active" class="nav-item">
          <mat-icon>people</mat-icon>
          <span>Sponsors / Volunteers</span>
        </a>
      </nav>
      <div class="sidebar-footer">
        <div class="user-info" *ngIf="currentUser">
          <mat-icon>account_circle</mat-icon>
          <span>{{ currentUser.username }}</span>
        </div>
        <button mat-button class="logout-btn" (click)="logout()">
          <mat-icon>logout</mat-icon>
          <span>Logout</span>
        </button>
      </div>
    </aside>
  `,
  styles: [`
    .sidebar {
      width: 250px;
      background-color: #1976d2;
      color: white;
      display: flex;
      flex-direction: column;
      height: 100vh;
    }
    .sidebar-header {
      padding: 20px;
      background-color: #1565c0;
      border-bottom: 1px solid rgba(255, 255, 255, 0.1);
    }
    .sidebar-header h1 {
      font-size: 1.2rem;
      font-weight: 500;
      margin: 0;
    }
    .sidebar-nav {
      flex: 1;
      padding: 10px 0;
    }
    .nav-item {
      display: flex;
      align-items: center;
      padding: 12px 20px;
      color: rgba(255, 255, 255, 0.9);
      text-decoration: none;
      transition: background-color 0.3s;
      cursor: pointer;
    }
    .nav-item:hover {
      background-color: rgba(255, 255, 255, 0.1);
    }
    .nav-item.active {
      background-color: rgba(255, 255, 255, 0.2);
      border-left: 3px solid #ff4081;
    }
    .nav-item mat-icon {
      margin-right: 12px;
    }
    .sidebar-footer {
      padding: 15px 20px;
      border-top: 1px solid rgba(255, 255, 255, 0.1);
    }
    .user-info {
      display: flex;
      align-items: center;
      gap: 8px;
      margin-bottom: 10px;
      font-size: 0.9rem;
      opacity: 0.9;
    }
    .logout-btn {
      width: 100%;
      color: rgba(255, 255, 255, 0.9) !important;
      display: flex;
      align-items: center;
      gap: 8px;
    }
    .logout-btn:hover {
      background-color: rgba(255, 255, 255, 0.1) !important;
    }
  `]
})
export class SidebarComponent implements OnInit {
  currentUser: { username: string; role: string } | null = null;

  constructor(private authService: AuthService, private router: Router) {}

  ngOnInit(): void {
    const user = this.authService.getUser();
    if (user) {
      this.currentUser = { username: user.username, role: user.role };
    }
  }

  logout(): void {
    this.authService.logout();
    this.router.navigate(['/login']);
  }
}
