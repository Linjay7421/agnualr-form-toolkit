import { TestBed } from '@angular/core/testing';

import { ConditionEvaluator } from './condition-evaluator';

describe('ConditionEvaluator', () => {
  let service: ConditionEvaluator;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(ConditionEvaluator);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
