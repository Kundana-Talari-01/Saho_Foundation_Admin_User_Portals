import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { BehaviorSubject, Observable } from 'rxjs';
import { tap } from 'rxjs/operators';
import { ApiResponse } from '../models/models';
import { StudentLoginResponse, StudentProfile, SponsorBasic, SendMessageRequest } from '../models/student.models';

@Injectable({
  providedIn: 'root'
})
export class StudentAuthService {
  private apiUrl = '/api/student-auth';
  private studentApiUrl = '/api/student';
  private tokenKey = 'student_token';
  private userKey = 'student_user';

  private isAuthenticatedSubject = new BehaviorSubject<boolean>(this.hasToken());
  public isAuthenticated$ = this.isAuthenticatedSubject.asObservable();

  constructor(private http: HttpClient) {}

  login(sahoId: string, password: string): Observable<ApiResponse<StudentLoginResponse>> {
    return this.http.post<ApiResponse<StudentLoginResponse>>(`${this.apiUrl}/login`, { sahoId, password }).pipe(
      tap(res => {
        if (res.success) {
          this.clearAdminSession();
          localStorage.setItem(this.tokenKey, res.data.token);
          localStorage.setItem(this.userKey, JSON.stringify(res.data));
          this.isAuthenticatedSubject.next(true);
        }
      })
    );
  }

  logout(): void {
    localStorage.removeItem(this.tokenKey);
    localStorage.removeItem(this.userKey);
    this.isAuthenticatedSubject.next(false);
  }

  getToken(): string | null {
    return localStorage.getItem(this.tokenKey);
  }

  getUser(): StudentLoginResponse | null {
    const user = localStorage.getItem(this.userKey);
    return user ? JSON.parse(user) : null;
  }

  isAuthenticated(): boolean {
    return !!this.getToken();
  }

  private hasToken(): boolean {
    return !!localStorage.getItem(this.tokenKey);
  }

  private clearAdminSession(): void {
    localStorage.removeItem('auth_token');
    localStorage.removeItem('auth_user');
  }

  getProfile(): Observable<ApiResponse<StudentProfile>> {
    return this.http.get<ApiResponse<StudentProfile>>(`${this.studentApiUrl}/profile`);
  }

  getSponsor(): Observable<ApiResponse<SponsorBasic>> {
    return this.http.get<ApiResponse<SponsorBasic>>(`${this.studentApiUrl}/sponsor`);
  }

  sendMessage(request: SendMessageRequest): Observable<ApiResponse<null>> {
    return this.http.post<ApiResponse<null>>(`${this.studentApiUrl}/messages/send`, request);
  }
}
