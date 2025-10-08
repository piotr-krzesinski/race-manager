import { ComponentFixture, TestBed } from '@angular/core/testing';

import { JockeysComponent } from './jockeys';

describe('Jockeys', () => {
  let component: JockeysComponent;
  let fixture: ComponentFixture<JockeysComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [JockeysComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(JockeysComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
