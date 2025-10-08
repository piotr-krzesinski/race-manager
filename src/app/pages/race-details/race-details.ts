import { Component, OnInit, signal } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { Race, RaceNote, RaceResult } from '../../models/race';
import { RaceService } from '../../services/race';
import { DatePipe } from '@angular/common';
import { RaceNoteService } from '../../services/race-note';

@Component({
  selector: 'app-race-details',
  imports: [DatePipe, RouterLink],
  templateUrl: './race-details.html',
  styleUrls: ['./race-details.scss'],
})
export class RaceDetailsComponent implements OnInit {
  race = signal<Race | null>(null);
  results = signal<RaceResult[]>([]);
  loading = signal(true);

  // Modal state
  modalVisible = signal(false);
  currentNote = signal('');
  currentResult!: RaceResult;
  editingNote: RaceNote | null = null;

  constructor(
    private route: ActivatedRoute,
    private raceService: RaceService,
    private raceNoteService: RaceNoteService
  ) {}

  ngOnInit(): void {
    const id = Number(this.route.snapshot.paramMap.get('id'));
    this.loadRace(id);
  }

  private loadRace(id: number) {
    this.raceService.getRaceDetails(id).subscribe((r) => {
      this.race.set(r);
      this.results.set(r.results); // assumes API returns results with notes
      this.loading.set(false);
    });
  }

  // Modal functions
  openAddModal(result: RaceResult) {
    this.currentResult = result;
    this.editingNote = null;
    this.currentNote.set('');
    this.modalVisible.set(true);
  }

  openEditModal(result: RaceResult, note: RaceNote) {
    this.currentResult = result;
    this.editingNote = note;
    this.currentNote.set(note.content);
    this.modalVisible.set(true);
  }

  saveModal() {
    const content = this.currentNote();
    if (!content.trim()) return;

    if (this.editingNote) {
      this.raceNoteService
        .updateNote(this.editingNote.id, content)
        .subscribe((updated) => {
          this.editingNote!.content = updated.content;
          this.results.set([...this.results()]); // trigger view update
          this.closeModal();
        });
    } else {
      this.raceNoteService
        .addNote(this.currentResult.id, content)
        .subscribe((note) => {
          this.currentResult.notes.push(note);
          this.results.set([...this.results()]);
          this.closeModal();
        });
    }
  }

  deleteNote(result: RaceResult, note: RaceNote) {
    this.raceNoteService.deleteNote(note.id).subscribe(() => {
      result.notes = result.notes.filter((n) => n.id !== note.id);
      this.results.set([...this.results()]);
    });
  }

  onNoteChange(value: string) {
    this.currentNote.set(value);
  }

  closeModal() {
    this.modalVisible.set(false);
  }
}
