import { Injectable } from '@angular/core';
import { FormGroup } from '@angular/forms';
import { AbstractField } from '../components';
import { VisibilityService } from './jump-rule-engine copy';
import { ConditionEvaluatorService } from './condition-evaluator';

export interface JumpRule {
  when: ConditionGroup;
  toQuestionKey: string;
}

export type ConditionGroup =
  | SingleCondition
  | { and: ConditionGroup[] }
  | { or: ConditionGroup[] }
  | { not: SingleCondition };

export interface SingleCondition {
  questionKey: string;
  operator: '===' | '!==' | '>' | '>=' | '<' | '<=' | 'in' | 'not-in';
  value: string | boolean | number | null | Array<string | number | boolean>;
}

export interface JumpRule {
  when: ConditionGroup;
  goToQuestionKey: string;
}

export interface JumpableQuestion extends AbstractField {
  jumpRules?: JumpRule[];
  defaultNextQuestionKey?: string;
}

@Injectable({ providedIn: 'root' })
export class JumpEngine {
  constructor(
    private evaluator: ConditionEvaluatorService,
    private visibilityService: VisibilityService,
  ) {}

  getNextQuestion(
    questions: JumpableQuestion[],
    currentQuestionKey: string,
    form: FormGroup,
  ): JumpableQuestion | null {
    const currentIndex = questions.findIndex((q) => q.id === currentQuestionKey);
    if (currentIndex === -1) return null;

    const currentQuestion = questions[currentIndex];
    const answers = form.getRawValue();

    for (const rule of currentQuestion.jumpRules ?? []) {
      if (this.evaluator.evaluate(rule.when, answers)) {
        const target = questions.find((q) => q.id === rule.toQuestionKey);
        if (target && this.visibilityService.isVisible(target, form)) {
          return target;
        }
      }
    }

    for (let i = currentIndex + 1; i < questions.length; i++) {
      const candidate = questions[i];
      if (this.visibilityService.isVisible(candidate, form)) {
        return candidate;
      }
    }

    return null;
  }
}
