import { Component, OnInit, signal } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { DatePipe } from '@angular/common';
import { Jockey } from '../../models/jockey';
import { RaceResult } from '../../models/race';
import { JockeyService } from '../../services/jockey';
import { RaceService } from '../../services/race';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-jockey-details',
  standalone: true,
  imports: [RouterLink, DatePipe, FormsModule],
  templateUrl: './jockey-details.html',
  styleUrls: ['./jockey-details.scss'],
})
export class JockeyDetailsComponent implements OnInit {
  jockey = signal<Jockey | null>(null);
  raceResults = signal<RaceResult[]>([]);
  loading = signal(true);
  savingRank = signal(false);
  rank = signal<number | null>(null);

  constructor(
    private route: ActivatedRoute,
    private jockeyService: JockeyService,
    private raceService: RaceService
  ) {}

  ngOnInit(): void {
    const id = Number(this.route.snapshot.paramMap.get('id'));
    this.loadJockey(id);
    this.loadRaces(id);
  }

  private loadJockey(id: number) {
    this.jockeyService.getJockeyDetails(id).subscribe({
      next: (data: Jockey) => {
        this.jockey.set(data);
        this.rank.set(data.rank ?? null);
      },
      error: (err) => console.error('Failed to load jockey', err),
    });
  }

  getRaceTime(time: string): string | number | Date {
    return new Date(`1970-01-01T${time}`);
  }

  private loadRaces(jockeyId: number) {
    this.raceService.getRaceResultsByJockey(jockeyId).subscribe({
      next: (data: RaceResult[]) => {
        this.raceResults.set(data);
        this.loading.set(false);
      },
      error: (err) => {
        console.error('Failed to load races', err);
        this.loading.set(false);
      },
    });
  }

  onRankChange(value: string) {
    const num = Number(value);
    if (!isNaN(num)) {
      this.rank.set(num);
    }
  }

  saveRank() {
    const jockey = this.jockey();
    if (!jockey || this.rank() == null) return;

    this.savingRank.set(true);
    this.jockeyService.updateJockeyRank(jockey.id, this.rank()!).subscribe({
      next: () => {
        jockey.rank = this.rank()!;
        this.jockey.set(jockey);
        this.savingRank.set(false);
      },
      error: (err) => {
        console.error('Failed to update rank', err);
        this.savingRank.set(false);
      },
    });
  }
}
