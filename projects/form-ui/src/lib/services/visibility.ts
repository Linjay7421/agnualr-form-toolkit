import { Injectable } from '@angular/core';
import { ConditionEvaluatorService } from './condition-evaluator';
import { FormGroup } from '@angular/forms';
import { AbstractField } from '../components';

@Injectable({ providedIn: 'root' })
export class VisibilityService {
  constructor(private evaluator: ConditionEvaluatorService) {}

  isVisible(field: AbstractField, form: FormGroup): boolean {
    if (!field.visibleIf) return true;
    return this.evaluator.evaluate(field.visibleIf, form.getRawValue());
  }
}
