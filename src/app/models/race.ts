import { Jockey } from './jockey';

export interface Race {
  id: number;
  name: string;
  raceDate: string;
  raceTime: string;
  racecourse: string;
  distance: number;
  results: RaceResult[];
}

export interface RaceNote {
  id: number;
  content: string;
  createdAt: string;
}

export interface RaceResult {
  id: number;
  horse: string;
  jockeyId: number;
  jockeyName: string;
  trainer: string;
  raceId: number;
  raceName: string;
  raceDate: string;
  raceTime: string;
  finishingPosition: number;
  distanceBeaten: number | null;
  timeBeaten: number;
  notes: RaceNote[];
}
