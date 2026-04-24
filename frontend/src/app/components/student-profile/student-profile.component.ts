import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { MatCardModule } from '@angular/material/card';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { Router } from '@angular/router';
import { StudentAuthService } from '../../services/student-auth.service';
import { StudentProfile, SponsorBasic } from '../../models/student.models';

@Component({
  selector: 'app-student-profile',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    MatCardModule,
    MatIconModule,
    MatButtonModule,
    MatFormFieldModule,
    MatInputModule,
    MatSnackBarModule,
    MatProgressSpinnerModule
  ],
  template: `
    <div class="profile-container">
      <div class="profile-header">
        <div class="header-content">
          <h1>Student Profile</h1>
          <p>Welcome, {{ profile?.name }}</p>
        </div>
        <button mat-raised-button color="warn" (click)="logout()">
          <mat-icon>logout</mat-icon>
          Logout
        </button>
      </div>

      <div *ngIf="loading" class="loading-spinner">
        <mat-spinner diameter="50"></mat-spinner>
      </div>

      <div *ngIf="!loading && profile" class="profile-content">
        <div class="card-grid">
          <mat-card class="profile-card basic-info-card">
            <mat-card-header>
              <div class="avatar-circle">
                <mat-icon>person</mat-icon>
              </div>
            </mat-card-header>
            <mat-card-content>
              <h2 class="student-name">{{ profile.name }}</h2>
              <p class="saho-id">SAHO ID: {{ profile.sahoId }}</p>
              <div class="status-badge" [class.orphan]="profile.orphanStatus === 'ORPHAN'" [class.semi]="profile.orphanStatus === 'SEMI_ORPHAN'">
                {{ profile.orphanStatus.replace('_', ' ') }}
              </div>
            </mat-card-content>
          </mat-card>

          <mat-card class="profile-card">
            <mat-card-header>
              <mat-icon class="card-icon">person_pin</mat-icon>
              <mat-card-title>Personal Details</mat-card-title>
            </mat-card-header>
            <mat-card-content>
              <div class="info-grid">
                <div class="info-item">
                  <span class="label">Gender</span>
                  <span class="value">{{ profile.gender }}</span>
                </div>
                <div class="info-item">
                  <span class="label">Age</span>
                  <span class="value">{{ profile.age }}</span>
                </div>
                <div class="info-item">
                  <span class="label">Date of Birth</span>
                  <span class="value">{{ profile.dateOfBirth | date:'mediumDate' }}</span>
                </div>
                <div class="info-item">
                  <span class="label">Class</span>
                  <span class="value">{{ profile.studentClass }}</span>
                </div>
                <div class="info-item">
                  <span class="label">Aadhaar</span>
                  <span class="value">{{ profile.aadhaar }}</span>
                </div>
                <div class="info-item">
                  <span class="label">Phone</span>
                  <span class="value">{{ profile.phoneNumber || 'N/A' }}</span>
                </div>
              </div>
            </mat-card-content>
          </mat-card>
        </div>

        <mat-card class="profile-card full-width">
          <mat-card-header>
            <mat-icon class="card-icon">family_restroom</mat-icon>
            <mat-card-title>Guardian & Orphan Details</mat-card-title>
          </mat-card-header>
          <mat-card-content>
            <div class="info-grid">
              <div class="info-item">
                <span class="label">Guardian Name</span>
                <span class="value">{{ profile.guardianName }}</span>
              </div>
              <div class="info-item">
                <span class="label">Who Died</span>
                <span class="value">{{ profile.whoDied || 'N/A' }}</span>
              </div>
              <div class="info-item">
                <span class="label">Caste</span>
                <span class="value">{{ profile.caste || 'N/A' }}</span>
              </div>
            </div>
          </mat-card-content>
        </mat-card>

        <mat-card class="profile-card full-width">
          <mat-card-header>
            <mat-icon class="card-icon">location_on</mat-icon>
            <mat-card-title>Location Details</mat-card-title>
          </mat-card-header>
          <mat-card-content>
            <div class="info-grid">
              <div class="info-item">
                <span class="label">Village</span>
                <span class="value">{{ profile.villageName || 'N/A' }}</span>
              </div>
              <div class="info-item">
                <span class="label">Mandal</span>
                <span class="value">{{ profile.mandalName || 'N/A' }}</span>
              </div>
              <div class="info-item">
                <span class="label">District</span>
                <span class="value">{{ profile.districtName || 'N/A' }}</span>
              </div>
              <div class="info-item">
                <span class="label">State</span>
                <span class="value">{{ profile.stateName || 'N/A' }}</span>
              </div>
            </div>
          </mat-card-content>
        </mat-card>

        <mat-card class="profile-card full-width" *ngIf="sponsor">
          <mat-card-header>
            <mat-icon class="card-icon">favorite</mat-icon>
            <mat-card-title>Sponsor Details</mat-card-title>
          </mat-card-header>
          <mat-card-content>
            <div class="info-grid">
              <div class="info-item">
                <span class="label">Sponsor Name</span>
                <span class="value">{{ sponsor.name }}</span>
              </div>
              <div class="info-item">
                <span class="label">Role</span>
                <span class="value">{{ sponsor.role }}</span>
              </div>
              <div class="info-item">
                <span class="label">Location</span>
                <span class="value">{{ sponsor.location || 'N/A' }}</span>
              </div>
              <div class="info-item">
                <span class="label">Status</span>
                <span class="value">
                  <span class="status-pill" [class.active]="sponsor.status === 'ACTIVE'">{{ sponsor.status }}</span>
                </span>
              </div>
              <div class="info-item">
                <span class="label">Members Sponsored</span>
                <span class="value">{{ sponsor.membersSponsored }}</span>
              </div>
              <div class="info-item" *ngIf="sponsor.email">
                <span class="label">Email</span>
                <span class="value">{{ sponsor.email }}</span>
              </div>
            </div>
          </mat-card-content>
        </mat-card>

        <mat-card class="profile-card full-width" *ngIf="!sponsor">
          <mat-card-content class="no-sponsor">
            <mat-icon>info</mat-icon>
            <p>No sponsor assigned to your profile yet.</p>
          </mat-card-content>
        </mat-card>

        <mat-card class="profile-card full-width message-card" *ngIf="sponsor">
          <mat-card-header>
            <mat-icon class="card-icon">mail</mat-icon>
            <mat-card-title>Message to Sponsor</mat-card-title>
          </mat-card-header>
          <mat-card-content>
            <form [formGroup]="messageForm" (ngSubmit)="sendMessage()">
              <mat-form-field appearance="outline" class="full-width">
                <mat-label>Subject</mat-label>
                <input matInput formControlName="subject" placeholder="Enter subject...">
                <mat-error *ngIf="messageForm.get('subject')?.hasError('required')">Subject is required</mat-error>
              </mat-form-field>
              <mat-form-field appearance="outline" class="full-width">
                <mat-label>Your Message</mat-label>
                <textarea matInput formControlName="message" rows="4" placeholder="Type your message here..."></textarea>
                <mat-error *ngIf="messageForm.get('message')?.hasError('required')">Message is required</mat-error>
              </mat-form-field>
              <div class="message-actions">
                <button mat-raised-button color="primary" type="submit" [disabled]="sending">
                  <mat-spinner *ngIf="sending" diameter="20"></mat-spinner>
                  <mat-icon *ngIf="!sending">send</mat-icon>
                  <span *ngIf="!sending">Send Message</span>
                </button>
              </div>
            </form>
          </mat-card-content>
        </mat-card>
      </div>
    </div>
  `,
  styles: [`
    .profile-container { max-width: 1000px; margin: 0 auto; padding: 20px; }
    .profile-header {
      display: flex; justify-content: space-between; align-items: center;
      margin-bottom: 30px; padding: 20px;
      background: linear-gradient(135deg, #1976d2, #1565c0);
      border-radius: 12px; color: white;
    }
    .header-content h1 { font-size: 1.5rem; margin: 0; }
    .header-content p { margin: 5px 0 0; opacity: 0.9; }
    .loading-spinner { display: flex; justify-content: center; padding: 60px; }
    .card-grid { display: grid; grid-template-columns: 280px 1fr; gap: 20px; margin-bottom: 20px; }
    .profile-card { padding: 5px; }
    .full-width { margin-bottom: 20px; width: 100%; }
    mat-card-header { padding: 16px 16px 0; display: flex; align-items: center; }
    mat-card-title { font-size: 1.1rem; color: #333; }
    .card-icon { color: #1976d2; margin-right: 10px; }
    mat-card-content { padding: 16px; }
    .avatar-circle {
      width: 80px; height: 80px; border-radius: 50%;
      background: #e3f2fd; display: flex; align-items: center;
      justify-content: center; margin: 0 auto 15px;
    }
    .avatar-circle mat-icon { font-size: 40px; color: #1976d2; }
    .basic-info-card { text-align: center; }
    .student-name { font-size: 1.3rem; color: #333; margin: 0; }
    .saho-id { color: #666; margin: 5px 0; }
    .status-badge {
      display: inline-block; padding: 5px 15px; border-radius: 20px;
      font-size: 0.8rem; font-weight: 500;
      background: #e0e0e0; color: #666; margin-top: 10px;
    }
    .status-badge.orphan { background: #ffebee; color: #c62828; }
    .status-badge.semi { background: #fff3e0; color: #e65100; }
    .info-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(200px, 1fr)); gap: 15px; }
    .info-item { display: flex; flex-direction: column; }
    .info-item .label { font-size: 0.75rem; color: #999; text-transform: uppercase; margin-bottom: 3px; }
    .info-item .value { font-size: 0.95rem; color: #333; font-weight: 500; }
    .status-pill { padding: 3px 10px; border-radius: 12px; font-size: 0.75rem; background: #ffebee; color: #c62828; }
    .status-pill.active { background: #e8f5e9; color: #2e7d32; }
    .no-sponsor { display: flex; flex-direction: column; align-items: center; padding: 30px; color: #999; }
    .no-sponsor mat-icon { font-size: 48px; width: 48px; height: 48px; margin-bottom: 10px; }
    .message-actions { display: flex; justify-content: flex-end; gap: 10px; margin-top: 10px; }
    .message-actions button { display: flex; align-items: center; gap: 5px; }
    ::ng-deep .mat-mdc-form-field-subscript-wrapper { display: none; }
    @media (max-width: 768px) { .card-grid { grid-template-columns: 1fr; } }
  `]
})
export class StudentProfileComponent implements OnInit {
  profile: StudentProfile | null = null;
  sponsor: SponsorBasic | null = null;
  loading = true;
  sending = false;
  messageForm!: FormGroup;

  constructor(
    private studentAuthService: StudentAuthService,
    private router: Router,
    private snackBar: MatSnackBar
  ) {}

  ngOnInit(): void {
    this.messageForm = new FormBuilder().group({
      subject: ['', Validators.required],
      message: ['', Validators.required]
    });
    this.loadProfile();
    this.loadSponsor();
  }

  loadProfile(): void {
    this.studentAuthService.getProfile().subscribe({
      next: (res) => { this.loading = false; if (res.success) { this.profile = res.data; } },
      error: () => { this.loading = false; this.showError('Failed to load profile'); }
    });
  }

  loadSponsor(): void {
    this.studentAuthService.getSponsor().subscribe({
      next: (res) => { if (res.success) { this.sponsor = res.data; } },
      error: () => {}
    });
  }

  sendMessage(): void {
    if (this.messageForm.invalid) return;
    this.sending = true;
    const { subject, message } = this.messageForm.value;
    this.studentAuthService.sendMessage({ subject, message }).subscribe({
      next: (res) => {
        this.sending = false;
        if (res.success) { this.showSuccess('Message sent successfully!'); this.messageForm.reset(); }
      },
      error: () => { this.sending = false; this.showError('Failed to send message'); }
    });
  }

  logout(): void {
    this.studentAuthService.logout();
    this.router.navigate(['/student-login']);
  }

  showSuccess(message: string): void {
    this.snackBar.open(message, 'Close', { duration: 3000, panelClass: ['snackbar-success'] });
  }

  showError(message: string): void {
    this.snackBar.open(message, 'Close', { duration: 3000, panelClass: ['snackbar-error'] });
  }
}
