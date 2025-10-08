import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Jockey } from '../models/jockey';

@Injectable({ providedIn: 'root' })
export class JockeyService {
  private baseUrl = 'https://localhost:7266/api/jockeys';

  constructor(private http: HttpClient) {}

  getAllJockeys() {
    return this.http.get<Jockey[]>(`${this.baseUrl}/all`);
  }

  getRankedJockeys(): Observable<Jockey[]> {
    return this.http.get<Jockey[]>(`${this.baseUrl}/ranked`);
  }

  getJockeyDetails(id: number): Observable<Jockey> {
    return this.http.get<Jockey>(`${this.baseUrl}/${id}`);
  }

  updateJockeyRank(id: number, rank: number) {
    return this.http.put<Jockey>(`${this.baseUrl}/${id}/rank`, { rank });
  }
}
