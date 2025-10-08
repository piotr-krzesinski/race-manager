import { TestBed } from '@angular/core/testing';

import { RaceNoteService } from './race-note';

describe('RaceNoteService', () => {
  let service: RaceNoteService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(RaceNoteService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
