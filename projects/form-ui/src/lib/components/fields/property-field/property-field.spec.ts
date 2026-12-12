import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PropertyField } from './property-field';

describe('PropertyField', () => {
  let component: PropertyField;
  let fixture: ComponentFixture<PropertyField>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PropertyField],
    }).compileComponents();

    fixture = TestBed.createComponent(PropertyField);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
