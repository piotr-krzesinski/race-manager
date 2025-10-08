import { Injectable, inject, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface RaceNote {
  id: number;
  raceResultId: number;
  content: string;
  createdAt: string;
  updatedAt?: string;
}

@Injectable({ providedIn: 'root' })
export class RaceNoteService {
  private http = inject(HttpClient);
  private baseUrl = 'https://localhost:7266/api/racenotes';

  addNote(raceResultId: number, content: string): Observable<RaceNote> {
    return this.http.post<RaceNote>(this.baseUrl, { raceResultId, content });
  }

  updateNote(id: number, content: string): Observable<RaceNote> {
    ``;
    return this.http.put<RaceNote>(`${this.baseUrl}/${id}`, { content });
  }

  deleteNote(id: number): Observable<void> {
    return this.http.delete<void>(`${this.baseUrl}/${id}`);
  }
}
