import { Component, OnInit, signal } from '@angular/core';
import { RouterLink } from '@angular/router';

import { Jockey } from '../../models/jockey';
import { JockeyService } from '../../services/jockey';

@Component({
  selector: 'app-jockeys',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './jockeys.html',
  styleUrls: ['./jockeys.scss'],
})
export class JockeysComponent implements OnInit {
  jockeys = signal<Jockey[]>([]);
  loading = signal(true);

  constructor(private jockeyService: JockeyService) {}

  ngOnInit(): void {
    this.loadJockeys();
  }

  private loadJockeys() {
    this.jockeyService.getAllJockeys().subscribe({
      next: (data) => {
        // sort alphabetically
        this.jockeys.set(data.sort((a, b) => a.name.localeCompare(b.name)));
        this.loading.set(false);
      },
      error: (err) => {
        console.error('Failed to load jockeys', err);
        this.loading.set(false);
      },
    });
  }
}
