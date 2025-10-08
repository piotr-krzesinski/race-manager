import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Race, RaceNote, RaceResult } from '../models/race';

@Injectable({ providedIn: 'root' })
export class RaceService {
  private baseUrl = 'https://localhost:7266/api/races';

  constructor(private http: HttpClient) {}

  getRecentRaces(): Observable<Race[]> {
    return this.http.get<Race[]>(`${this.baseUrl}/latest`);
  }

  getRaceDetails(id: number): Observable<Race> {
    return this.http.get<Race>(`${this.baseUrl}/${id}`);
  }

  getRaceResultsByJockey(jockeyId: number) {
    return this.http.get<RaceResult[]>(`${this.baseUrl}/by-jockey/${jockeyId}`);
  }
}
