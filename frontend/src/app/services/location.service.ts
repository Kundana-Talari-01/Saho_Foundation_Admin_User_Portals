import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import { ApiResponse, State, District, Mandal, Village } from '../models/models';

@Injectable({
  providedIn: 'root'
})
export class LocationService {
  private apiUrl = '/api/locations';

  constructor(private http: HttpClient) {}

  getStates(): Observable<ApiResponse<State[]>> {
    return this.http.get<ApiResponse<State[]>>(`${this.apiUrl}/states`);
  }

  getDistrictsByState(stateId: number): Observable<ApiResponse<District[]>> {
    return this.http.get<ApiResponse<District[]>>(`${this.apiUrl}/districts/by-state/${stateId}`);
  }

  getMandalsByDistrict(districtId: number): Observable<ApiResponse<Mandal[]>> {
    return this.http.get<ApiResponse<Mandal[]>>(`${this.apiUrl}/mandals/by-district/${districtId}`);
  }

  getVillagesByMandal(mandalId: number): Observable<ApiResponse<Village[]>> {
    return this.http.get<ApiResponse<Village[]>>(`${this.apiUrl}/villages/by-mandal/${mandalId}`);
  }
}
