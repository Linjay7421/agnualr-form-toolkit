import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PropertyColumn } from './property-column';

describe('PropertyColumn', () => {
  let component: PropertyColumn;
  let fixture: ComponentFixture<PropertyColumn>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PropertyColumn],
    }).compileComponents();

    fixture = TestBed.createComponent(PropertyColumn);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
