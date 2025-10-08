import { ComponentFixture, TestBed } from '@angular/core/testing';

import { JockeyDetailsComponent } from './jockey-details';

describe('JockeyDetails', () => {
  let component: JockeyDetailsComponent;
  let fixture: ComponentFixture<JockeyDetailsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [JockeyDetailsComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(JockeyDetailsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
