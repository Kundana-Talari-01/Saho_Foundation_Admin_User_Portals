import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import { ApiResponse, SponsorVolunteer, StatusType } from '../models/models';

@Injectable({
  providedIn: 'root'
})
export class SponsorService {
  private apiUrl = '/api/sponsors';

  constructor(private http: HttpClient) {}

  getAllSponsors(status?: StatusType): Observable<ApiResponse<SponsorVolunteer[]>> {
    let params = new HttpParams();
    if (status) {
      params = params.set('status', status);
    }
    return this.http.get<ApiResponse<SponsorVolunteer[]>>(this.apiUrl, { params });
  }

  getSponsorById(id: number): Observable<ApiResponse<SponsorVolunteer>> {
    return this.http.get<ApiResponse<SponsorVolunteer>>(`${this.apiUrl}/${id}`);
  }

  createSponsor(sponsor: any): Observable<ApiResponse<SponsorVolunteer>> {
    return this.http.post<ApiResponse<SponsorVolunteer>>(this.apiUrl, sponsor);
  }

  updateSponsor(id: number, sponsor: any): Observable<ApiResponse<SponsorVolunteer>> {
    return this.http.put<ApiResponse<SponsorVolunteer>>(`${this.apiUrl}/${id}`, sponsor);
  }

  deleteSponsor(id: number): Observable<ApiResponse<null>> {
    return this.http.delete<ApiResponse<null>>(`${this.apiUrl}/${id}`);
  }
}
