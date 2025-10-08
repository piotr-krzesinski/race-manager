import { TestBed } from '@angular/core/testing';

import { JockeyService } from './jockey';

describe('Jockey', () => {
  let service: JockeyService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(JockeyService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
