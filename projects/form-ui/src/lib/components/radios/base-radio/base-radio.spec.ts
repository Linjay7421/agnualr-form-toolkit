import { ComponentFixture, TestBed } from '@angular/core/testing';

import { BaseRadio } from './base-radio';

describe('BaseRadio', () => {
  let component: BaseRadio;
  let fixture: ComponentFixture<BaseRadio>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [BaseRadio],
    }).compileComponents();

    fixture = TestBed.createComponent(BaseRadio);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
