import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { ActivatedRoute, Router } from '@angular/router';
import { SponsorService } from '../../../services/sponsor.service';
import { RoleType, StatusType } from '../../../models/models';

@Component({
  selector: 'app-sponsor-form',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    MatFormFieldModule,
    MatInputModule,
    MatSelectModule,
    MatButtonModule,
    MatIconModule,
    MatSnackBarModule,
    MatProgressSpinnerModule
  ],
  template: `
    <div class="form-container">
      <h2 class="form-title">{{ isEditMode ? 'Edit Sponsor / Volunteer' : 'Add New Sponsor / Volunteer' }}</h2>

      <form [formGroup]="sponsorForm" (ngSubmit)="onSubmit()">
        <div class="form-row">
          <mat-form-field class="form-field" appearance="outline">
            <mat-label>Name</mat-label>
            <input matInput formControlName="name" placeholder="Full name">
            <mat-error *ngIf="sponsorForm.get('name')?.hasError('required')">Name is required</mat-error>
            <mat-error *ngIf="sponsorForm.get('name')?.hasError('minlength')">Name must be at least 2 characters</mat-error>
          </mat-form-field>

          <mat-form-field class="form-field" appearance="outline">
            <mat-label>Role</mat-label>
            <mat-select formControlName="role">
              <mat-option value="SPONSOR">Sponsor</mat-option>
              <mat-option value="VOLUNTEER">Volunteer</mat-option>
            </mat-select>
            <mat-error *ngIf="sponsorForm.get('role')?.hasError('required')">Role is required</mat-error>
          </mat-form-field>
        </div>

        <div class="form-row">
          <mat-form-field class="form-field" appearance="outline">
            <mat-label>Location</mat-label>
            <input matInput formControlName="location" placeholder="e.g., Hyderabad, Telangana">
          </mat-form-field>

          <mat-form-field class="form-field" appearance="outline">
            <mat-label>Status</mat-label>
            <mat-select formControlName="status">
              <mat-option value="ACTIVE">Active</mat-option>
              <mat-option value="INACTIVE">Inactive</mat-option>
            </mat-select>
          </mat-form-field>
        </div>

        <div class="form-row">
          <mat-form-field class="form-field" appearance="outline">
            <mat-label>Donated Amount (INR)</mat-label>
            <input matInput type="number" formControlName="donatedAmount" min="0">
            <mat-error *ngIf="sponsorForm.get('donatedAmount')?.hasError('min')">Amount must be 0 or greater</mat-error>
          </mat-form-field>

          <mat-form-field class="form-field" appearance="outline">
            <mat-label>Members Sponsored</mat-label>
            <input matInput type="number" formControlName="membersSponsored" min="0">
            <mat-error *ngIf="sponsorForm.get('membersSponsored')?.hasError('min')">Count must be 0 or greater</mat-error>
          </mat-form-field>
        </div>

        <div class="form-actions">
          <button mat-button type="button" (click)="onCancel()">Cancel</button>
          <button mat-raised-button color="primary" type="submit" [disabled]="sponsorForm.invalid || loading">
            {{ isEditMode ? 'Update' : 'Submit' }}
          </button>
        </div>
      </form>

      <div *ngIf="loading" class="loading-overlay">
        <mat-spinner diameter="40"></mat-spinner>
      </div>
    </div>
  `,
  styles: [`
    .form-container {
      max-width: 700px;
      margin: 0 auto;
      background: white;
      padding: 30px;
      border-radius: 8px;
      box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
      position: relative;
    }
    .form-title {
      font-size: 1.5rem;
      font-weight: 500;
      margin: 0 0 20px;
      padding-bottom: 15px;
      border-bottom: 1px solid #eee;
    }
    .form-row {
      display: flex;
      gap: 15px;
      margin-bottom: 5px;
    }
    .form-field {
      flex: 1;
    }
    .form-actions {
      display: flex;
      justify-content: flex-end;
      gap: 10px;
      margin-top: 25px;
      padding-top: 20px;
      border-top: 1px solid #eee;
    }
    .loading-overlay {
      position: absolute;
      top: 0;
      left: 0;
      right: 0;
      bottom: 0;
      background: rgba(255, 255, 255, 0.8);
      display: flex;
      align-items: center;
      justify-content: center;
      border-radius: 8px;
    }
    ::ng-deep .mat-mdc-form-field-subscript-wrapper {
      margin-bottom: 5px;
    }
  `]
})
export class SponsorFormComponent implements OnInit {
  sponsorForm!: FormGroup;
  isEditMode = false;
  sponsorId: number | null = null;
  loading = false;

  roleTypes = ['SPONSOR', 'VOLUNTEER'];
  statusTypes = ['ACTIVE', 'INACTIVE'];

  constructor(
    private fb: FormBuilder,
    private sponsorService: SponsorService,
    private route: ActivatedRoute,
    private router: Router,
    private snackBar: MatSnackBar
  ) {}

  ngOnInit(): void {
    this.initForm();
    this.sponsorId = this.route.snapshot.params['id'];
    if (this.sponsorId) {
      this.isEditMode = true;
      this.loadSponsor(this.sponsorId);
    }
  }

  initForm(): void {
    this.sponsorForm = this.fb.group({
      name: ['', [Validators.required, Validators.minLength(2)]],
      role: ['', Validators.required],
      location: [''],
      donatedAmount: [0, [Validators.min(0)]],
      membersSponsored: [0, [Validators.min(0)]],
      status: ['ACTIVE']
    });
  }

  loadSponsor(id: number): void {
    this.loading = true;
    this.sponsorService.getSponsorById(id).subscribe({
      next: (res) => {
        this.loading = false;
        if (res.success) {
          const sponsor = res.data;
          this.sponsorForm.patchValue({
            name: sponsor.name,
            role: sponsor.role,
            location: sponsor.location,
            donatedAmount: sponsor.donatedAmount,
            membersSponsored: sponsor.membersSponsored,
            status: sponsor.status
          });
        }
      },
      error: () => {
        this.loading = false;
        this.showError('Failed to load sponsor');
      }
    });
  }

  onSubmit(): void {
    if (this.sponsorForm.invalid) {
      this.sponsorForm.markAllAsTouched();
      return;
    }

    this.loading = true;
    const formData = this.sponsorForm.value;

    if (this.isEditMode && this.sponsorId) {
      this.sponsorService.updateSponsor(this.sponsorId, formData).subscribe({
        next: (res) => {
          this.loading = false;
          if (res.success) {
            this.showSuccess('Sponsor updated successfully');
            this.router.navigate(['/sponsors']);
          }
        },
        error: () => {
          this.loading = false;
          this.showError('Failed to update sponsor');
        }
      });
    } else {
      this.sponsorService.createSponsor(formData).subscribe({
        next: (res) => {
          this.loading = false;
          if (res.success) {
            this.showSuccess('Sponsor created successfully');
            this.router.navigate(['/sponsors']);
          }
        },
        error: () => {
          this.loading = false;
          this.showError('Failed to create sponsor');
        }
      });
    }
  }

  onCancel(): void {
    this.router.navigate(['/sponsors']);
  }

  showSuccess(message: string): void {
    this.snackBar.open(message, 'Close', {
      duration: 3000,
      panelClass: ['snackbar-success']
    });
  }

  showError(message: string): void {
    this.snackBar.open(message, 'Close', {
      duration: 3000,
      panelClass: ['snackbar-error']
    });
  }
}
