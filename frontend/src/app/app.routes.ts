import { Routes } from '@angular/router';
import { AuthGuard } from './guards/auth.guard';
import { StudentAuthGuard } from './guards/student-auth.guard';

export const routes: Routes = [
  {
    path: '',
    redirectTo: 'dashboard',
    pathMatch: 'full'
  },
  {
    path: 'login',
    loadComponent: () => import('./components/login/login.component').then(m => m.LoginComponent)
  },
  {
    path: 'student-login',
    loadComponent: () => import('./components/student-login/student-login.component').then(m => m.StudentLoginComponent)
  },
  {
    path: 'dashboard',
    loadComponent: () => import('./components/dashboard/dashboard.component').then(m => m.DashboardComponent),
    canActivate: [AuthGuard]
  },
  {
    path: 'students',
    loadComponent: () => import('./components/students/student-list/student-list.component').then(m => m.StudentListComponent),
    canActivate: [AuthGuard]
  },
  {
    path: 'students/add',
    loadComponent: () => import('./components/students/student-form/student-form.component').then(m => m.StudentFormComponent),
    canActivate: [AuthGuard]
  },
  {
    path: 'students/edit/:id',
    loadComponent: () => import('./components/students/student-form/student-form.component').then(m => m.StudentFormComponent),
    canActivate: [AuthGuard]
  },
  {
    path: 'students/view/:id',
    loadComponent: () => import('./components/students/student-profile/student-profile.component').then(m => m.StudentProfileComponent),
    canActivate: [AuthGuard]
  },
  {
    path: 'sponsors',
    loadComponent: () => import('./components/sponsors/sponsor-list/sponsor-list.component').then(m => m.SponsorListComponent),
    canActivate: [AuthGuard]
  },
  {
    path: 'sponsors/add',
    loadComponent: () => import('./components/sponsors/sponsor-form/sponsor-form.component').then(m => m.SponsorFormComponent),
    canActivate: [AuthGuard]
  },
  {
    path: 'sponsors/edit/:id',
    loadComponent: () => import('./components/sponsors/sponsor-form/sponsor-form.component').then(m => m.SponsorFormComponent),
    canActivate: [AuthGuard]
  },
  {
    path: 'student-profile',
    loadComponent: () => import('./components/student-profile/student-profile.component').then(m => m.StudentProfileComponent),
    canActivate: [StudentAuthGuard]
  },
  {
    path: '**',
    redirectTo: 'dashboard'
  }
];
