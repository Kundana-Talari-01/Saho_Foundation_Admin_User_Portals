import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatTableModule, MatTableDataSource } from '@angular/material/table';
import { MatPaginatorModule, PageEvent } from '@angular/material/paginator';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';
import { MatTooltipModule } from '@angular/material/tooltip';
import { MatChipsModule } from '@angular/material/chips';
import { Router } from '@angular/router';
import { SponsorService } from '../../../services/sponsor.service';
import { SponsorVolunteer, StatusType } from '../../../models/models';

@Component({
  selector: 'app-sponsor-list',
  standalone: true,
  imports: [
    CommonModule,
    MatTableModule,
    MatPaginatorModule,
    MatButtonModule,
    MatIconModule,
    MatSnackBarModule,
    MatTooltipModule,
    MatChipsModule
  ],
  template: `
    <div class="page-header">
      <h2>Sponsors / Volunteers</h2>
      <div class="header-actions">
          <mat-chip-listbox aria-label="Status Filter" class="filter-chips">
            <mat-chip-option (click)="filterByStatus(null)" [selected]="currentFilter === null">All</mat-chip-option>
          <mat-chip-option (click)="filterByStatus(StatusType.ACTIVE)" [selected]="currentFilter === StatusType.ACTIVE">Active</mat-chip-option>
          <mat-chip-option (click)="filterByStatus(StatusType.INACTIVE)" [selected]="currentFilter === StatusType.INACTIVE">Inactive</mat-chip-option>
        </mat-chip-listbox>
        <button mat-raised-button color="primary" class="btn-add" (click)="addSponsor()">
          <mat-icon>add</mat-icon>
          Add Sponsor
        </button>
      </div>
    </div>

    <div class="data-table">
      <div class="table-container">
        <table mat-table [dataSource]="dataSource">
          <ng-container matColumnDef="name">
            <th mat-header-cell *matHeaderCellDef>Name</th>
            <td mat-cell *matCellDef="let sponsor">{{ sponsor.name }}</td>
          </ng-container>

          <ng-container matColumnDef="role">
            <th mat-header-cell *matHeaderCellDef>Role</th>
            <td mat-cell *matCellDef="let sponsor">
              <span class="role-badge" [class.sponsor]="sponsor.role === 'SPONSOR'" [class.volunteer]="sponsor.role === 'VOLUNTEER'">
                {{ sponsor.role }}
              </span>
            </td>
          </ng-container>

          <ng-container matColumnDef="location">
            <th mat-header-cell *matHeaderCellDef>Location</th>
            <td mat-cell *matCellDef="let sponsor">{{ sponsor.location || 'N/A' }}</td>
          </ng-container>

          <ng-container matColumnDef="donatedAmount">
            <th mat-header-cell *matHeaderCellDef>Donated Amount</th>
            <td mat-cell *matCellDef="let sponsor">{{ sponsor.donatedAmount | currency:'INR' }}</td>
          </ng-container>

          <ng-container matColumnDef="membersSponsored">
            <th mat-header-cell *matHeaderCellDef>Members Sponsored</th>
            <td mat-cell *matCellDef="let sponsor">{{ sponsor.membersSponsored }}</td>
          </ng-container>

          <ng-container matColumnDef="status">
            <th mat-header-cell *matHeaderCellDef>Status</th>
            <td mat-cell *matCellDef="let sponsor">
              <span class="status-badge" [class.active]="sponsor.status === 'ACTIVE'" [class.inactive]="sponsor.status === 'INACTIVE'">
                {{ sponsor.status }}
              </span>
            </td>
          </ng-container>

          <ng-container matColumnDef="actions">
            <th mat-header-cell *matHeaderCellDef>Actions</th>
            <td mat-cell *matCellDef="let sponsor">
              <button mat-icon-button class="btn-edit" matTooltip="Edit" (click)="editSponsor(sponsor.id)">
                <mat-icon>edit</mat-icon>
              </button>
              <button mat-icon-button class="btn-delete" matTooltip="Delete" (click)="deleteSponsor(sponsor)">
                <mat-icon>delete</mat-icon>
              </button>
            </td>
          </ng-container>

          <tr mat-header-row *matHeaderRowDef="displayedColumns"></tr>
          <tr mat-row *matRowDef="let row; columns: displayedColumns;"></tr>

          <tr *ngIf="dataSource.data.length === 0" class="no-data-row">
            <td [attr.colspan]="displayedColumns.length" class="no-data-cell">
              <div class="no-data-content">
                <mat-icon>people_outline</mat-icon>
                <p>No sponsors found</p>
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
      align-items: center;
      gap: 15px;
    }
    .filter-chips {
      display: flex;
      gap: 5px;
    }
    ::ng-deep .mat-mdc-chip {
      font-size: 0.75rem !important;
    }
    .btn-add {
      background-color: #4caf50 !important;
      color: white !important;
      display: flex;
      align-items: center;
      gap: 5px;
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
    .role-badge {
      padding: 4px 12px;
      border-radius: 12px;
      font-size: 0.75rem;
      font-weight: 500;
      text-transform: capitalize;
    }
    .role-badge.sponsor {
      background-color: #e3f2fd;
      color: #1976d2;
    }
    .role-badge.volunteer {
      background-color: #f3e5f5;
      color: #7b1fa2;
    }
    .status-badge {
      padding: 4px 12px;
      border-radius: 12px;
      font-size: 0.75rem;
      font-weight: 500;
      text-transform: capitalize;
    }
    .status-badge.active {
      background-color: #e8f5e9;
      color: #4caf50;
    }
    .status-badge.inactive {
      background-color: #ffebee;
      color: #f44336;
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
  `]
})
export class SponsorListComponent implements OnInit {
  dataSource = new MatTableDataSource<SponsorVolunteer>();
  displayedColumns: string[] = ['name', 'role', 'location', 'donatedAmount', 'membersSponsored', 'status', 'actions'];
  totalElements = 0;
  pageSize = 10;
  pageIndex = 0;
  currentFilter: StatusType | null = null;
  readonly StatusType = StatusType;

  constructor(
    private sponsorService: SponsorService,
    private router: Router,
    private snackBar: MatSnackBar
  ) {}

  ngOnInit(): void {
    this.loadSponsors();
  }

  loadSponsors(): void {
    this.sponsorService.getAllSponsors(this.currentFilter || undefined).subscribe({
      next: (res) => {
        if (res.success) {
          this.dataSource.data = res.data;
          this.totalElements = res.data.length;
        }
      },
      error: () => {
        this.showError('Failed to load sponsors');
      }
    });
  }

  filterByStatus(status: StatusType | null): void {
    this.currentFilter = status;
    this.loadSponsors();
  }

  onPageChange(event: PageEvent): void {
    this.pageIndex = event.pageIndex;
    this.pageSize = event.pageSize;
    this.loadSponsors();
  }

  addSponsor(): void {
    this.router.navigate(['/sponsors/add']);
  }

  editSponsor(id: number): void {
    this.router.navigate(['/sponsors/edit', id]);
  }

  deleteSponsor(sponsor: SponsorVolunteer): void {
    if (confirm(`Are you sure you want to delete "${sponsor.name}"?`)) {
      this.sponsorService.deleteSponsor(sponsor.id).subscribe({
        next: (res) => {
          if (res.success) {
            this.showSuccess('Sponsor deleted successfully');
            this.loadSponsors();
          }
        },
        error: () => {
          this.showError('Failed to delete sponsor');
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
