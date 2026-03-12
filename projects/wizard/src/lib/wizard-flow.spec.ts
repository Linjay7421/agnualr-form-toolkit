import { TestBed } from '@angular/core/testing';

import { WizardFlowService } from './wizard-flow';

describe('WizardFlow', () => {
  let service: WizardFlowService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(WizardFlowService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
