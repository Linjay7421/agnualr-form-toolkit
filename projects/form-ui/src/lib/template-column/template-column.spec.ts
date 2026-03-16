import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TemplateColumn } from './template-column';

describe('TemplateColumn', () => {
  let component: TemplateColumn;
  let fixture: ComponentFixture<TemplateColumn>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TemplateColumn],
    }).compileComponents();

    fixture = TestBed.createComponent(TemplateColumn);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
