import { Component, OnInit, ViewChild } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { MatTableModule, MatTableDataSource } from '@angular/material/table';
import { MatPaginatorModule, MatPaginator, PageEvent } from '@angular/material/paginator';
import { MatSortModule, MatSort, Sort } from '@angular/material/sort';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';
import { MatTooltipModule } from '@angular/material/tooltip';
import { MatInputModule } from '@angular/material/input';
import { MatFormFieldModule } from '@angular/material/form-field';
import { Router } from '@angular/router';
import { StudentService } from '../../../services/student.service';
import { Student } from '../../../models/models';

@Component({
  selector: 'app-student-list',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    MatTableModule,
    MatPaginatorModule,
    MatSortModule,
    MatButtonModule,
    MatIconModule,
    MatSnackBarModule,
    MatTooltipModule,
    MatInputModule,
    MatFormFieldModule
  ],
  template: `
    <div class="page-header">
      <h2>Students Management</h2>
      <div class="header-actions">
        <button mat-raised-button color="primary" class="btn-export" (click)="exportToExcel()">
          <mat-icon>file_download</mat-icon>
          Export to Excel
        </button>
        <button mat-raised-button color="primary" class="btn-add" (click)="addStudent()">
          <mat-icon>add</mat-icon>
          Add Student
        </button>
      </div>
    </div>

    <div class="search-bar">
      <mat-form-field appearance="outline" class="search-field">
        <mat-label>Search by Name, SAHO ID, or Guardian</mat-label>
        <input matInput [(ngModel)]="searchTerm" (keyup.enter)="onSearch()" placeholder="Enter search term...">
        <mat-icon matPrefix>search</mat-icon>
        <button *ngIf="searchTerm" mat-icon-button matSuffix (click)="clearSearch()">
          <mat-icon>close</mat-icon>
        </button>
      </mat-form-field>
      <button mat-raised-button color="accent" (click)="onSearch()">Search</button>
    </div>

    <div class="data-table">
      <div class="table-container">
        <table mat-table [dataSource]="dataSource" matSort (matSortChange)="onSortChange($event)">
          <ng-container matColumnDef="sno">
            <th mat-header-cell *matHeaderCellDef mat-sort-header>S.No</th>
            <td mat-cell *matCellDef="let i = index">{{ (pageIndex * pageSize) + i + 1 }}</td>
          </ng-container>

          <ng-container matColumnDef="sahoId">
            <th mat-header-cell *matHeaderCellDef mat-sort-header>SAHO ID</th>
            <td mat-cell *matCellDef="let student">{{ student.sahoId }}</td>
          </ng-container>

          <ng-container matColumnDef="name">
            <th mat-header-cell *matHeaderCellDef mat-sort-header>Name</th>
            <td mat-cell *matCellDef="let student">{{ student.name }}</td>
          </ng-container>

          <ng-container matColumnDef="gender">
            <th mat-header-cell *matHeaderCellDef mat-sort-header>Gender</th>
            <td mat-cell *matCellDef="let student">{{ student.gender }}</td>
          </ng-container>

          <ng-container matColumnDef="studentClass">
            <th mat-header-cell *matHeaderCellDef mat-sort-header>Class</th>
            <td mat-cell *matCellDef="let student">{{ student.studentClass }}</td>
          </ng-container>

          <ng-container matColumnDef="orphanStatus">
            <th mat-header-cell *matHeaderCellDef mat-sort-header>Orphan / Semi-Orphan</th>
            <td mat-cell *matCellDef="let student">
              <span class="status-badge" [class.orange]="student.orphanStatus === 'SEMI_ORPHAN'" [class.red]="student.orphanStatus === 'ORPHAN'">
                {{ student.orphanStatus }}
              </span>
            </td>
          </ng-container>

          <ng-container matColumnDef="guardianName">
            <th mat-header-cell *matHeaderCellDef mat-sort-header>Guardian</th>
            <td mat-cell *matCellDef="let student">{{ student.guardianName }}</td>
          </ng-container>

          <ng-container matColumnDef="actions">
            <th mat-header-cell *matHeaderCellDef>Actions</th>
            <td mat-cell *matCellDef="let student">
              <button mat-icon-button class="btn-view" matTooltip="View" (click)="viewStudent(student.id)">
                <mat-icon>visibility</mat-icon>
              </button>
              <button mat-icon-button class="btn-edit" matTooltip="Edit" (click)="editStudent(student.id)">
                <mat-icon>edit</mat-icon>
              </button>
              <button mat-icon-button class="btn-delete" matTooltip="Delete" (click)="deleteStudent(student)">
                <mat-icon>delete</mat-icon>
              </button>
            </td>
          </ng-container>

          <tr mat-header-row *matHeaderRowDef="displayedColumns"></tr>
          <tr mat-row *matRowDef="let row; columns: displayedColumns;"></tr>

          <tr *ngIf="dataSource.data.length === 0" class="no-data-row">
            <td [attr.colspan]="displayedColumns.length" class="no-data-cell">
              <div class="no-data-content">
                <mat-icon>folder_open</mat-icon>
                <p>No students found</p>
              </div>
            </td>
          </tr>
        </table>
      </div>

      <mat-paginator
        [length]="totalElements"
        [pageSize]="pageSize"
        [pageSizeOptions]="[5, 10, 25, 50]"
        (page)="onPageChange($event)">
      </mat-paginator>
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
    .header-actions {
      display: flex;
      gap: 10px;
    }
    .btn-add, .btn-export {
      display: flex;
      align-items: center;
      gap: 5px;
    }
    .btn-add {
      background-color: #4caf50 !important;
      color: white !important;
    }
    .btn-export {
      background-color: #ff9800 !important;
      color: white !important;
    }
    .search-bar {
      display: flex;
      gap: 15px;
      align-items: center;
      margin-bottom: 20px;
      background: white;
      padding: 15px;
      border-radius: 8px;
      box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
    }
    .search-field {
      flex: 1;
      max-width: 500px;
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
      text-transform: capitalize;
    }
    .status-badge.orange {
      background-color: #fff3e0;
      color: #ff9800;
    }
    .status-badge.red {
      background-color: #ffebee;
      color: #f44336;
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
    .no-data-row {
      background-color: #fafafa;
    }
    .no-data-cell {
      text-align: center;
      padding: 40px !important;
    }
    .no-data-content {
      display: flex;
      flex-direction: column;
      align-items: center;
      color: #999;
    }
    .no-data-content mat-icon {
      font-size: 48px;
      width: 48px;
      height: 48px;
      margin-bottom: 10px;
    }
    ::ng-deep .mat-mdc-form-field-subscript-wrapper {
      display: none;
    }
  `]
})
export class StudentListComponent implements OnInit {
  @ViewChild(MatPaginator) paginator!: MatPaginator;
  @ViewChild(MatSort) sort!: MatSort;

  dataSource = new MatTableDataSource<Student>();
  displayedColumns: string[] = ['sno', 'sahoId', 'name', 'gender', 'studentClass', 'orphanStatus', 'guardianName', 'actions'];
  totalElements = 0;
  pageSize = 10;
  pageIndex = 0;
  searchTerm = '';
  sortBy = 'name';
  sortDir = 'asc';

  constructor(
    private studentService: StudentService,
    private router: Router,
    private snackBar: MatSnackBar
  ) {}

  ngOnInit(): void {
    this.loadStudents();
  }

  loadStudents(): void {
    this.studentService.getAllStudents(
      this.pageIndex,
      this.pageSize,
      this.sortBy,
      this.sortDir,
      this.searchTerm
    ).subscribe({
      next: (res) => {
        if (res.success) {
          this.dataSource.data = res.data.content;
          this.totalElements = res.data.totalElements;
        }
      },
      error: () => {
        this.showError('Failed to load students');
      }
    });
  }

  onSearch(): void {
    this.pageIndex = 0;
    this.loadStudents();
  }

  clearSearch(): void {
    this.searchTerm = '';
    this.onSearch();
  }

  onPageChange(event: PageEvent): void {
    this.pageIndex = event.pageIndex;
    this.pageSize = event.pageSize;
    this.loadStudents();
  }

  onSortChange(sort: Sort): void {
    this.sortBy = sort.active || 'name';
    this.sortDir = sort.direction || 'asc';
    this.loadStudents();
  }

  exportToExcel(): void {
    this.studentService.exportToExcel(this.searchTerm).subscribe({
      next: (blob) => {
        const url = window.URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = 'students_' + new Date().toISOString().slice(0, 10) + '.xlsx';
        a.click();
        window.URL.revokeObjectURL(url);
        this.showSuccess('Students exported to Excel successfully');
      },
      error: () => {
        this.showError('Failed to export to Excel');
      }
    });
  }

  addStudent(): void {
    this.router.navigate(['/students/add']);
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
