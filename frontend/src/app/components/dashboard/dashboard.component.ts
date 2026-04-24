import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatTableModule } from '@angular/material/table';
import { MatPaginatorModule, PageEvent } from '@angular/material/paginator';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { Router } from '@angular/router';
import { LocationService } from '../../services/location.service';
import { StudentService } from '../../services/student.service';
import { State, District, Mandal, Village, Student } from '../../models/models';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    MatFormFieldModule,
    MatInputModule,
    MatSelectModule,
    MatButtonModule,
    MatIconModule,
    MatTableModule,
    MatPaginatorModule,
    MatSnackBarModule,
    MatProgressSpinnerModule
  ],
  template: `
    <div class="page-header">
      <h2>Dashboard</h2>
    </div>

    <div class="filter-section">
      <form [formGroup]="filterForm">
        <div class="filter-row">
          <mat-form-field class="filter-field" appearance="outline">
            <mat-label>State</mat-label>
            <mat-select formControlName="stateId" (selectionChange)="onStateChange()">
              <mat-option *ngFor="let state of states" [value]="state.id">
                {{ state.name }}
              </mat-option>
            </mat-select>
          </mat-form-field>

          <mat-form-field class="filter-field" appearance="outline">
            <mat-label>District</mat-label>
            <mat-select formControlName="districtId" (selectionChange)="onDistrictChange()">
              <mat-option *ngFor="let district of districts" [value]="district.id">
                {{ district.name }}
              </mat-option>
            </mat-select>
          </mat-form-field>

          <mat-form-field class="filter-field" appearance="outline">
            <mat-label>Mandal</mat-label>
            <mat-select formControlName="mandalId" (selectionChange)="onMandalChange()">
              <mat-option *ngFor="let mandal of mandals" [value]="mandal.id">
                {{ mandal.name }}
              </mat-option>
            </mat-select>
          </mat-form-field>

          <mat-form-field class="filter-field" appearance="outline">
            <mat-label>Village</mat-label>
            <mat-select formControlName="villageId" (selectionChange)="onVillageChange()">
              <mat-option *ngFor="let village of villages" [value]="village.id">
                {{ village.name }}
              </mat-option>
            </mat-select>
          </mat-form-field>
        </div>
      </form>
    </div>

    <div class="data-table" *ngIf="selectedVillageId">
      <div class="table-container">
        <table mat-table [dataSource]="students">
          <ng-container matColumnDef="sno">
            <th mat-header-cell *matHeaderCellDef>S.No</th>
            <td mat-cell *matCellDef="let i = index">{{ i + 1 }}</td>
          </ng-container>

          <ng-container matColumnDef="sahoId">
            <th mat-header-cell *matHeaderCellDef>SAHO ID</th>
            <td mat-cell *matCellDef="let student">{{ student.sahoId }}</td>
          </ng-container>

          <ng-container matColumnDef="name">
            <th mat-header-cell *matHeaderCellDef>Name</th>
            <td mat-cell *matCellDef="let student">{{ student.name }}</td>
          </ng-container>

          <ng-container matColumnDef="gender">
            <th mat-header-cell *matHeaderCellDef>Gender</th>
            <td mat-cell *matCellDef="let student">{{ student.gender }}</td>
          </ng-container>

          <ng-container matColumnDef="class">
            <th mat-header-cell *matHeaderCellDef>Class</th>
            <td mat-cell *matCellDef="let student">{{ student.studentClass }}</td>
          </ng-container>

          <ng-container matColumnDef="orphanStatus">
            <th mat-header-cell *matHeaderCellDef>Orphan Status</th>
            <td mat-cell *matCellDef="let student">
              <span class="status-badge" [class.orange]="student.orphanStatus === 'SEMI_ORPHAN'" [class.red]="student.orphanStatus === 'ORPHAN'">
                {{ student.orphanStatus }}
              </span>
            </td>
          </ng-container>

          <ng-container matColumnDef="guardian">
            <th mat-header-cell *matHeaderCellDef>Guardian</th>
            <td mat-cell *matCellDef="let student">{{ student.guardianName }}</td>
          </ng-container>

          <ng-container matColumnDef="actions">
            <th mat-header-cell *matHeaderCellDef>Actions</th>
            <td mat-cell *matCellDef="let student">
              <button mat-icon-button class="btn-view" (click)="viewStudent(student.id)">
                <mat-icon>visibility</mat-icon>
              </button>
              <button mat-icon-button class="btn-edit" (click)="editStudent(student.id)">
                <mat-icon>edit</mat-icon>
              </button>
              <button mat-icon-button class="btn-delete" (click)="deleteStudent(student)">
                <mat-icon>delete</mat-icon>
              </button>
            </td>
          </ng-container>

          <tr mat-header-row *matHeaderRowDef="displayedColumns"></tr>
          <tr mat-row *matRowDef="let row; columns: displayedColumns;"></tr>
        </table>
      </div>

      <mat-paginator
        [length]="totalStudents"
        [pageSize]="pageSize"
        [pageSizeOptions]="[5, 10, 25]"
        (page)="onPageChange($event)">
      </mat-paginator>
    </div>

    <div class="no-data" *ngIf="!selectedVillageId">
      <mat-icon>filter_alt</mat-icon>
      <p>Select a village to view students</p>
    </div>

    <div *ngIf="loading" class="loading-spinner">
      <mat-spinner diameter="50"></mat-spinner>
    </div>
  `,
  styles: [`
    .page-header {
      display: flex;
      justify-content: space-between;
      align-items: center;
      margin-bottom: 20px;
      padding-bottom: 15px;
      border-bottom: 1px solid #e0e0e0;
    }
    .page-header h2 {
      font-size: 1.5rem;
      font-weight: 500;
      color: #333;
      margin: 0;
    }
    .filter-section {
      background: white;
      padding: 20px;
      border-radius: 8px;
      box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
      margin-bottom: 20px;
    }
    .filter-row {
      display: flex;
      gap: 15px;
      flex-wrap: wrap;
    }
    .filter-field {
      flex: 1;
      min-width: 200px;
    }
    .data-table {
      background: white;
      border-radius: 8px;
      box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
      overflow: hidden;
    }
    .table-container {
      overflow-x: auto;
    }
    table {
      width: 100%;
      border-collapse: collapse;
    }
    th {
      background-color: #f5f5f5;
      color: #666;
      font-weight: 500;
      text-align: left;
      padding: 15px;
      font-size: 0.875rem;
    }
    td {
      padding: 12px 15px;
      border-bottom: 1px solid #eee;
    }
    tr:hover {
      background-color: #fafafa;
    }
    .status-badge {
      padding: 4px 12px;
      border-radius: 12px;
      font-size: 0.75rem;
      font-weight: 500;
    }
    .status-badge.orange {
      background-color: #fff3e0;
      color: #ff9800;
    }
    .status-badge.red {
      background-color: #ffebee;
      color: #f44336;
    }
    .action-buttons {
      display: flex;
      gap: 8px;
    }
    .btn-view {
      color: #7b1fa2 !important;
    }
    .btn-edit {
      color: #1976d2 !important;
    }
    .btn-delete {
      color: #f44336 !important;
    }
    .no-data {
      text-align: center;
      padding: 60px 40px;
      background: white;
      border-radius: 8px;
      box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
    }
    .no-data mat-icon {
      font-size: 64px;
      width: 64px;
      height: 64px;
      color: #ccc;
      margin-bottom: 15px;
    }
    .no-data p {
      color: #999;
      font-size: 1rem;
    }
    .loading-spinner {
      display: flex;
      justify-content: center;
      padding: 40px;
    }
    ::ng-deep .mat-mdc-form-field-subscript-wrapper {
      display: none;
    }
  `]
})
export class DashboardComponent implements OnInit {
  filterForm!: FormGroup;
  states: State[] = [];
  districts: District[] = [];
  mandals: Mandal[] = [];
  villages: Village[] = [];
  students: Student[] = [];
  displayedColumns: string[] = ['sno', 'sahoId', 'name', 'gender', 'class', 'orphanStatus', 'guardian', 'actions'];
  selectedVillageId: number | null = null;
  loading = false;
  totalStudents = 0;
  pageSize = 10;
  pageIndex = 0;

  constructor(
    private fb: FormBuilder,
    private locationService: LocationService,
    private studentService: StudentService,
    private router: Router,
    private snackBar: MatSnackBar
  ) {}

  ngOnInit(): void {
    this.filterForm = this.fb.group({
      stateId: [null, Validators.required],
      districtId: [{ value: null, disabled: true }, Validators.required],
      mandalId: [{ value: null, disabled: true }, Validators.required],
      villageId: [{ value: null, disabled: true }, Validators.required]
    });
    this.loadStates();
  }

  loadStates(): void {
    this.locationService.getStates().subscribe({
      next: (res) => {
        if (res.success) {
          this.states = res.data;
        }
      },
      error: (err) => {
        this.showError('Failed to load states');
      }
    });
  }

  onStateChange(): void {
    const stateId = this.filterForm.get('stateId')?.value;
    if (stateId) {
      this.filterForm.get('districtId')?.enable();
      this.filterForm.get('mandalId')?.reset();
      this.filterForm.get('villageId')?.reset();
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
    const districtId = this.filterForm.get('districtId')?.value;
    if (districtId) {
      this.filterForm.get('mandalId')?.enable();
      this.filterForm.get('villageId')?.reset();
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
    const mandalId = this.filterForm.get('mandalId')?.value;
    if (mandalId) {
      this.filterForm.get('villageId')?.enable();
      this.locationService.getVillagesByMandal(mandalId).subscribe({
        next: (res) => {
          if (res.success) {
            this.villages = res.data;
          }
        }
      });
    }
  }

  onVillageChange(): void {
    const villageId = this.filterForm.get('villageId')?.value;
    if (villageId) {
      this.selectedVillageId = villageId;
      this.loadStudents();
    }
  }

  loadStudents(): void {
    if (!this.selectedVillageId) return;
    this.loading = true;
    this.studentService.getStudentsByVillage(this.selectedVillageId).subscribe({
      next: (res) => {
        this.loading = false;
        if (res.success) {
          this.students = res.data;
          this.totalStudents = res.data.length;
        }
      },
      error: () => {
        this.loading = false;
        this.showError('Failed to load students');
      }
    });
  }

  onPageChange(event: PageEvent): void {
    this.pageIndex = event.pageIndex;
    this.pageSize = event.pageSize;
    this.loadStudents();
  }

  viewStudent(id: number): void {
    this.router.navigate(['/students/view', id]);
  }

  editStudent(id: number): void {
    this.router.navigate(['/students/edit', id]);
  }

  deleteStudent(student: Student): void {
    if (confirm(`Are you sure you want to delete student "${student.name}"?`)) {
      this.studentService.deleteStudent(student.id).subscribe({
        next: (res) => {
          if (res.success) {
            this.showSuccess('Student deleted successfully');
            this.loadStudents();
          }
        },
        error: () => {
          this.showError('Failed to delete student');
        }
      });
    }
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
