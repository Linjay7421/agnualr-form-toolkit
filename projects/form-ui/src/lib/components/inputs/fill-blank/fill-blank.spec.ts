import { ComponentFixture, TestBed } from '@angular/core/testing';

import { FillBlank } from './fill-blank';

describe('FillBlank', () => {
  let component: FillBlank;
  let fixture: ComponentFixture<FillBlank>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [FillBlank],
    }).compileComponents();

    fixture = TestBed.createComponent(FillBlank);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
