import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { MatNativeDateModule } from '@angular/material/core';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { ActivatedRoute, Router } from '@angular/router';
import { StudentService } from '../../../services/student.service';
import { LocationService } from '../../../services/location.service';
import { SponsorService } from '../../../services/sponsor.service';
import { State, District, Mandal, Village, SponsorVolunteer, OrphanStatus } from '../../../models/models';

@Component({
  selector: 'app-student-form',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    MatFormFieldModule,
    MatInputModule,
    MatSelectModule,
    MatButtonModule,
    MatIconModule,
    MatDatepickerModule,
    MatNativeDateModule,
    MatSnackBarModule,
    MatProgressSpinnerModule
  ],
  template: `
    <div class="form-container">
      <h2 class="form-title">{{ isEditMode ? 'Edit Student' : 'Add New Student' }}</h2>

      <form [formGroup]="studentForm" (ngSubmit)="onSubmit()">
        <div class="form-row">
          <mat-form-field class="form-field" appearance="outline">
            <mat-label>SAHO ID</mat-label>
            <input matInput formControlName="sahoId" placeholder="e.g., SAHO-001">
            <mat-error *ngIf="studentForm.get('sahoId')?.hasError('required')">SAHO ID is required</mat-error>
          </mat-form-field>

          <mat-form-field class="form-field" appearance="outline">
            <mat-label>Name</mat-label>
            <input matInput formControlName="name" placeholder="Student full name">
            <mat-error *ngIf="studentForm.get('name')?.hasError('required')">Name is required</mat-error>
            <mat-error *ngIf="studentForm.get('name')?.hasError('minlength')">Name must be at least 2 characters</mat-error>
          </mat-form-field>
        </div>

        <div class="form-row">
          <mat-form-field class="form-field" appearance="outline">
            <mat-label>Gender</mat-label>
            <mat-select formControlName="gender">
              <mat-option value="Male">Male</mat-option>
              <mat-option value="Female">Female</mat-option>
              <mat-option value="Other">Other</mat-option>
            </mat-select>
            <mat-error *ngIf="studentForm.get('gender')?.hasError('required')">Gender is required</mat-error>
          </mat-form-field>

          <mat-form-field class="form-field" appearance="outline">
            <mat-label>Age</mat-label>
            <input matInput type="number" formControlName="age" min="0" max="25">
            <mat-error *ngIf="studentForm.get('age')?.hasError('min')">Age must be 0 or greater</mat-error>
            <mat-error *ngIf="studentForm.get('age')?.hasError('max')">Age must be 25 or less</mat-error>
          </mat-form-field>
        </div>

        <div class="form-row">
          <mat-form-field class="form-field" appearance="outline">
            <mat-label>Date of Birth</mat-label>
            <input matInput [matDatepicker]="picker" formControlName="dateOfBirth">
            <mat-datepicker-toggle matSuffix [for]="picker"></mat-datepicker-toggle>
            <mat-datepicker #picker></mat-datepicker>
            <mat-error *ngIf="studentForm.get('dateOfBirth')?.hasError('required')">Date of birth is required</mat-error>
          </mat-form-field>

          <mat-form-field class="form-field" appearance="outline">
            <mat-label>Class</mat-label>
            <input matInput formControlName="studentClass" placeholder="e.g., 5th Class">
          </mat-form-field>
        </div>

        <div class="form-row">
          <mat-form-field class="form-field" appearance="outline">
            <mat-label>Aadhaar Number</mat-label>
            <input matInput formControlName="aadhaar" placeholder="12 digit aadhaar" maxlength="12">
            <mat-error *ngIf="studentForm.get('aadhaar')?.hasError('pattern')">Aadhaar must be 12 digits</mat-error>
          </mat-form-field>

          <mat-form-field class="form-field" appearance="outline">
            <mat-label>Phone Number</mat-label>
            <input matInput formControlName="phoneNumber" placeholder="10 digit phone" maxlength="10">
            <mat-error *ngIf="studentForm.get('phoneNumber')?.hasError('pattern')">Phone must be 10 digits</mat-error>
          </mat-form-field>
        </div>

        <div class="form-row">
          <mat-form-field class="form-field" appearance="outline">
            <mat-label>Orphan Status</mat-label>
            <mat-select formControlName="orphanStatus">
              <mat-option value="ORPHAN">Orphan</mat-option>
              <mat-option value="SEMI_ORPHAN">Semi-Orphan</mat-option>
              <mat-option value="NON_ORPHAN">Non-Orphan</mat-option>
            </mat-select>
            <mat-error *ngIf="studentForm.get('orphanStatus')?.hasError('required')">Orphan status is required</mat-error>
          </mat-form-field>

          <mat-form-field class="form-field" appearance="outline">
            <mat-label>Guardian Name</mat-label>
            <input matInput formControlName="guardianName" placeholder="Guardian's name">
          </mat-form-field>
        </div>

        <div class="form-row" *ngIf="studentForm.get('orphanStatus')?.value === 'ORPHAN' || studentForm.get('orphanStatus')?.value === 'SEMI_ORPHAN'">
          <mat-form-field class="form-field" appearance="outline">
            <mat-label>Who Died</mat-label>
            <input matInput formControlName="whoDied" placeholder="e.g., Father, Mother, Both Parents">
          </mat-form-field>
        </div>

        <div class="form-row">
          <mat-form-field class="form-field" appearance="outline">
            <mat-label>Caste</mat-label>
            <mat-select formControlName="caste">
              <mat-option value="OC">OC</mat-option>
              <mat-option value="BC">BC</mat-option>
              <mat-option value="SC">SC</mat-option>
              <mat-option value="ST">ST</mat-option>
            </mat-select>
          </mat-form-field>

          <mat-form-field class="form-field" appearance="outline">
            <mat-label>Sponsor</mat-label>
            <mat-select formControlName="sponsorId">
              <mat-option [value]="null">No Sponsor</mat-option>
              <mat-option *ngFor="let sponsor of sponsors" [value]="sponsor.id">
                {{ sponsor.name }}
              </mat-option>
            </mat-select>
          </mat-form-field>
        </div>

        <div class="location-section">
          <h3>Location Details</h3>
          <div class="form-row">
            <mat-form-field class="form-field" appearance="outline">
              <mat-label>State</mat-label>
              <mat-select formControlName="stateId" (selectionChange)="onStateChange()">
                <mat-option *ngFor="let state of states" [value]="state.id">
                  {{ state.name }}
                </mat-option>
              </mat-select>
              <mat-error *ngIf="studentForm.get('stateId')?.hasError('required')">State is required</mat-error>
            </mat-form-field>

            <mat-form-field class="form-field" appearance="outline">
              <mat-label>District</mat-label>
              <mat-select formControlName="districtId" (selectionChange)="onDistrictChange()">
                <mat-option *ngFor="let district of districts" [value]="district.id">
                  {{ district.name }}
                </mat-option>
              </mat-select>
              <mat-error *ngIf="studentForm.get('districtId')?.hasError('required')">District is required</mat-error>
            </mat-form-field>
          </div>

          <div class="form-row">
            <mat-form-field class="form-field" appearance="outline">
              <mat-label>Mandal</mat-label>
              <mat-select formControlName="mandalId" (selectionChange)="onMandalChange()">
                <mat-option *ngFor="let mandal of mandals" [value]="mandal.id">
                  {{ mandal.name }}
                </mat-option>
              </mat-select>
              <mat-error *ngIf="studentForm.get('mandalId')?.hasError('required')">Mandal is required</mat-error>
            </mat-form-field>

            <mat-form-field class="form-field" appearance="outline">
              <mat-label>Village</mat-label>
              <mat-select formControlName="villageId">
                <mat-option *ngFor="let village of villages" [value]="village.id">
                  {{ village.name }}
                </mat-option>
              </mat-select>
              <mat-error *ngIf="studentForm.get('villageId')?.hasError('required')">Village is required</mat-error>
            </mat-form-field>
          </div>
        </div>

        <div class="form-actions">
          <button mat-button type="button" (click)="onCancel()">Cancel</button>
          <button mat-raised-button color="primary" type="submit" [disabled]="studentForm.invalid || loading">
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
      max-width: 900px;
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
    .location-section {
      margin-top: 20px;
      padding-top: 20px;
      border-top: 1px solid #eee;
    }
    .location-section h3 {
      font-size: 1rem;
      font-weight: 500;
      color: #1976d2;
      margin: 0 0 15px;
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
export class StudentFormComponent implements OnInit {
  studentForm!: FormGroup;
  isEditMode = false;
  studentId: number | null = null;
  loading = false;

  states: State[] = [];
  districts: District[] = [];
  mandals: Mandal[] = [];
  villages: Village[] = [];
  sponsors: SponsorVolunteer[] = [];

  constructor(
    private fb: FormBuilder,
    private studentService: StudentService,
    private locationService: LocationService,
    private sponsorService: SponsorService,
    private route: ActivatedRoute,
    private router: Router,
    private snackBar: MatSnackBar
  ) {}

  ngOnInit(): void {
    this.initForm();
    this.loadStates();
    this.loadSponsors();

    this.studentId = this.route.snapshot.params['id'];
    if (this.studentId) {
      this.isEditMode = true;
      this.loadStudent(this.studentId);
    }
  }

  initForm(): void {
    this.studentForm = this.fb.group({
      sahoId: ['', Validators.required],
      name: ['', [Validators.required, Validators.minLength(2)]],
      gender: ['', Validators.required],
      age: [null, [Validators.min(0), Validators.max(25)]],
      dateOfBirth: [null, Validators.required],
      studentClass: [''],
      aadhaar: ['', Validators.pattern(/^\d{12}$/)],
      phoneNumber: ['', Validators.pattern(/^\d{10}$/)],
      orphanStatus: [null, Validators.required],
      guardianName: [''],
      whoDied: [''],
      caste: [''],
      sponsorId: [null],
      stateId: [null, Validators.required],
      districtId: [null, Validators.required],
      mandalId: [null, Validators.required],
      villageId: [null, Validators.required]
    });
  }

  loadStates(): void {
    this.locationService.getStates().subscribe({
      next: (res) => {
        if (res.success) {
          this.states = res.data;
        }
      }
    });
  }

  loadSponsors(): void {
    this.sponsorService.getAllSponsors().subscribe({
      next: (res) => {
        if (res.success) {
          this.sponsors = res.data;
        }
      }
    });
  }

  loadStudent(id: number): void {
    this.loading = true;
    this.studentService.getStudentById(id).subscribe({
      next: (res) => {
        this.loading = false;
        if (res.success) {
          const student = res.data;
          this.studentForm.patchValue({
            sahoId: student.sahoId,
            name: student.name,
            gender: student.gender,
            age: student.age,
            dateOfBirth: student.dateOfBirth ? new Date(student.dateOfBirth) : null,
            studentClass: student.studentClass,
            aadhaar: student.aadhaar,
            phoneNumber: student.phoneNumber,
            orphanStatus: student.orphanStatus,
            guardianName: student.guardianName,
            whoDied: student.whoDied,
            caste: student.caste,
            sponsorId: student.sponsorId,
            stateId: student.stateId,
            districtId: student.districtId,
            mandalId: student.mandalId,
            villageId: student.villageId
          });

          if (student.stateId) {
            this.locationService.getDistrictsByState(student.stateId).subscribe({
              next: (res) => {
                if (res.success) {
                  this.districts = res.data;
                }
              }
            });
          }
          if (student.districtId) {
            this.locationService.getMandalsByDistrict(student.districtId).subscribe({
              next: (res) => {
                if (res.success) {
                  this.mandals = res.data;
                }
              }
            });
          }
          if (student.mandalId) {
            this.locationService.getVillagesByMandal(student.mandalId).subscribe({
              next: (res) => {
                if (res.success) {
                  this.villages = res.data;
                }
              }
            });
          }
        }
      },
      error: () => {
        this.loading = false;
        this.showError('Failed to load student');
      }
    });
  }

  onStateChange(): void {
    const stateId = this.studentForm.get('stateId')?.value;
    if (stateId) {
      this.studentForm.get('districtId')?.setValue(null);
      this.studentForm.get('mandalId')?.setValue(null);
      this.studentForm.get('villageId')?.setValue(null);
      this.mandals = [];
      this.villages = [];
      this.locationService.getDistrictsByState(stateId).subscribe({
        next: (res) => {
          if (res.success) {
            this.districts = res.data;
          }
        }
      });
    }
  }

  onDistrictChange(): void {
    const districtId = this.studentForm.get('districtId')?.value;
    if (districtId) {
      this.studentForm.get('mandalId')?.setValue(null);
      this.studentForm.get('villageId')?.setValue(null);
      this.villages = [];
      this.locationService.getMandalsByDistrict(districtId).subscribe({
        next: (res) => {
          if (res.success) {
            this.mandals = res.data;
          }
        }
      });
    }
  }

  onMandalChange(): void {
    const mandalId = this.studentForm.get('mandalId')?.value;
    if (mandalId) {
      this.studentForm.get('villageId')?.setValue(null);
      this.locationService.getVillagesByMandal(mandalId).subscribe({
        next: (res) => {
          if (res.success) {
            this.villages = res.data;
          }
        }
      });
    }
  }

  onSubmit(): void {
    if (this.studentForm.invalid) {
      this.studentForm.markAllAsTouched();
      return;
    }

    this.loading = true;
    const formData = this.studentForm.value;

    if (this.isEditMode && this.studentId) {
      this.studentService.updateStudent(this.studentId, formData).subscribe({
        next: (res) => {
          this.loading = false;
          if (res.success) {
            this.showSuccess('Student updated successfully');
            this.router.navigate(['/students']);
          }
        },
        error: () => {
          this.loading = false;
          this.showError('Failed to update student');
        }
      });
    } else {
      this.studentService.createStudent(formData).subscribe({
        next: (res) => {
          this.loading = false;
          if (res.success) {
            this.showSuccess('Student created successfully');
            this.router.navigate(['/students']);
          }
        },
        error: () => {
          this.loading = false;
          this.showError('Failed to create student');
        }
      });
    }
  }

  onCancel(): void {
    this.router.navigate(['/students']);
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
