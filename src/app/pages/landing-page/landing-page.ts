import { Component, OnInit, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Jockey } from '../../models/jockey';
import { Race } from '../../models/race';
import { JockeyService } from '../../services/jockey';
import { RaceService } from '../../services/race';
import { DatePipe } from '@angular/common';

@Component({
  selector: 'app-landing',
  imports: [RouterLink, DatePipe],
  templateUrl: './landing-page.html',
  styleUrls: ['./landing-page.scss'],
})
export class LandingComponent implements OnInit {
  jockeys = signal<Jockey[]>([]);
  races = signal<Race[]>([]);
  loadingJockeys = signal(true);
  loadingRaces = signal(true);

  constructor(
    private jockeyService: JockeyService,
    private raceService: RaceService
  ) {}

  ngOnInit(): void {
    this.loadJockeys();
    this.loadRaces();
  }

  private loadJockeys() {
    this.jockeyService.getRankedJockeys().subscribe({
      next: (data) => {
        this.jockeys.set(data);
        this.loadingJockeys.set(false);
      },
      error: (err) => {
        console.error('Failed to load jockeys', err);
        this.loadingJockeys.set(false);
      },
    });
  }

  private loadRaces() {
    this.raceService.getRecentRaces().subscribe({
      next: (data) => {
        this.races.set(data);
        this.loadingRaces.set(false);
      },
      error: (err) => {
        console.error('Failed to load races', err);
        this.loadingRaces.set(false);
      },
    });
  }
}
