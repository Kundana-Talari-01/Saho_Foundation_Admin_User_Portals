import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, Router } from '@angular/router';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { StudentService } from '../../../services/student.service';
import { Student } from '../../../models/models';

@Component({
  selector: 'app-student-profile',
  standalone: true,
  imports: [
    CommonModule,
    MatButtonModule,
    MatIconModule,
    MatSnackBarModule,
    MatProgressSpinnerModule
  ],
  template: `
    <div class="profile-card" *ngIf="student && !loading">
      <div class="profile-header">
        <div class="profile-photo">
          <img *ngIf="student.photoUrl" [src]="student.photoUrl" alt="Student Photo">
          <mat-icon *ngIf="!student.photoUrl">person</mat-icon>
        </div>
        <h2>{{ student.name }}</h2>
        <p>{{ student.sahoId }} | {{ student.studentClass }}</p>
      </div>

      <div class="profile-body">
        <div class="profile-section">
          <h3>Personal Information</h3>
          <div class="profile-grid">
            <div class="profile-item">
              <label>Gender</label>
              <span>{{ student.gender }}</span>
            </div>
            <div class="profile-item">
              <label>Age</label>
              <span>{{ student.age }}</span>
            </div>
            <div class="profile-item">
              <label>Date of Birth</label>
              <span>{{ student.dateOfBirth | date:'mediumDate' }}</span>
            </div>
            <div class="profile-item">
              <label>Aadhaar</label>
              <span>{{ student.aadhaar || 'N/A' }}</span>
            </div>
            <div class="profile-item">
              <label>Phone Number</label>
              <span>{{ student.phoneNumber || 'N/A' }}</span>
            </div>
            <div class="profile-item">
              <label>Caste</label>
              <span>{{ student.caste || 'N/A' }}</span>
            </div>
          </div>
        </div>

        <div class="profile-section">
          <h3>Orphan Status</h3>
          <div class="profile-grid">
            <div class="profile-item">
              <label>Status</label>
              <span class="status-badge" [class.orange]="student.orphanStatus === 'SEMI_ORPHAN'" [class.red]="student.orphanStatus === 'ORPHAN'">
                {{ student.orphanStatus }}
              </span>
            </div>
            <div class="profile-item" *ngIf="student.orphanStatus !== 'NON_ORPHAN'">
              <label>Who Died</label>
              <span>{{ student.whoDied || 'N/A' }}</span>
            </div>
            <div class="profile-item">
              <label>Guardian Name</label>
              <span>{{ student.guardianName || 'N/A' }}</span>
            </div>
          </div>
        </div>

        <div class="profile-section">
          <h3>Location Information</h3>
          <div class="profile-grid">
            <div class="profile-item">
              <label>State</label>
              <span>{{ student.stateName || 'N/A' }}</span>
            </div>
            <div class="profile-item">
              <label>District</label>
              <span>{{ student.districtName || 'N/A' }}</span>
            </div>
            <div class="profile-item">
              <label>Mandal</label>
              <span>{{ student.mandalName || 'N/A' }}</span>
            </div>
            <div class="profile-item">
              <label>Village</label>
              <span>{{ student.villageName || 'N/A' }}</span>
            </div>
          </div>
        </div>

        <div class="profile-section" *ngIf="student.sponsorName">
          <h3>Sponsor Information</h3>
          <div class="profile-grid">
            <div class="profile-item">
              <label>Sponsored By</label>
              <span class="sponsor-link" (click)="viewSponsor()">{{ student.sponsorName }}</span>
            </div>
          </div>
        </div>

        <div class="profile-actions">
          <button mat-raised-button color="primary" (click)="editStudent()">
            <mat-icon>edit</mat-icon>
            Edit Student
          </button>
          <button mat-button (click)="goBack()">
            <mat-icon>arrow_back</mat-icon>
            Back
          </button>
        </div>
      </div>
    </div>

    <div *ngIf="loading" class="loading-spinner">
      <mat-spinner diameter="50"></mat-spinner>
    </div>
  `,
  styles: [`
    .profile-card {
      max-width: 900px;
      margin: 0 auto;
      background: white;
      border-radius: 8px;
      box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
      overflow: hidden;
    }
    .profile-header {
      background: linear-gradient(135deg, #1976d2, #1565c0);
      color: white;
      padding: 30px;
      text-align: center;
    }
    .profile-photo {
      width: 120px;
      height: 120px;
      border-radius: 50%;
      background-color: white;
      margin: 0 auto 15px;
      display: flex;
      align-items: center;
      justify-content: center;
      overflow: hidden;
    }
    .profile-photo img {
      width: 100%;
      height: 100%;
      object-fit: cover;
    }
    .profile-photo mat-icon {
      font-size: 60px;
      width: 60px;
      height: 60px;
      color: #ccc;
    }
    .profile-header h2 {
      margin: 0 0 5px;
      font-size: 1.5rem;
    }
    .profile-header p {
      margin: 0;
      opacity: 0.9;
    }
    .profile-body {
      padding: 30px;
    }
    .profile-section {
      margin-bottom: 25px;
    }
    .profile-section h3 {
      font-size: 1rem;
      font-weight: 500;
      color: #1976d2;
      margin: 0 0 15px;
      padding-bottom: 8px;
      border-bottom: 1px solid #eee;
    }
    .profile-grid {
      display: grid;
      grid-template-columns: repeat(2, 1fr);
      gap: 15px;
    }
    .profile-item {
      display: flex;
      flex-direction: column;
    }
    .profile-item label {
      font-size: 0.75rem;
      color: #999;
      margin-bottom: 4px;
    }
    .profile-item span {
      font-size: 0.95rem;
      color: #333;
    }
    .status-badge {
      padding: 4px 12px;
      border-radius: 12px;
      font-size: 0.75rem;
      font-weight: 500;
      text-transform: capitalize;
      display: inline-block;
      width: fit-content;
    }
    .status-badge.orange {
      background-color: #fff3e0;
      color: #ff9800;
    }
    .status-badge.red {
      background-color: #ffebee;
      color: #f44336;
    }
    .sponsor-link {
      color: #1976d2;
      cursor: pointer;
      text-decoration: underline;
    }
    .sponsor-link:hover {
      color: #1565c0;
    }
    .profile-actions {
      display: flex;
      gap: 10px;
      padding-top: 20px;
      border-top: 1px solid #eee;
    }
    .loading-spinner {
      display: flex;
      justify-content: center;
      padding: 60px;
    }
  `]
})
export class StudentProfileComponent implements OnInit {
  student: Student | null = null;
  loading = true;
  studentId: number | null = null;

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private studentService: StudentService,
    private snackBar: MatSnackBar
  ) {}

  ngOnInit(): void {
    this.studentId = this.route.snapshot.params['id'];
    if (this.studentId) {
      this.loadStudent();
    }
  }

  loadStudent(): void {
    this.loading = true;
    this.studentService.getStudentById(this.studentId!).subscribe({
      next: (res) => {
        this.loading = false;
        if (res.success) {
          this.student = res.data;
        }
      },
      error: () => {
        this.loading = false;
        this.showError('Failed to load student');
      }
    });
  }

  editStudent(): void {
    this.router.navigate(['/students/edit', this.studentId]);
  }

  goBack(): void {
    this.router.navigate(['/students']);
  }

  viewSponsor(): void {
    if (this.student?.sponsorId) {
      this.router.navigate(['/sponsors/edit', this.student.sponsorId]);
    }
  }

  showError(message: string): void {
    this.snackBar.open(message, 'Close', {
      duration: 3000,
      panelClass: ['snackbar-error']
    });
  }
}
