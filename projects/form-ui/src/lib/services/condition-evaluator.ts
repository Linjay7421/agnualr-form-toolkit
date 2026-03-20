import { Injectable } from '@angular/core';
import { ConditionGroup, SingleCondition } from './jump-rule-engine copy';

export type AnswerMap = Record<string, any>;

@Injectable({ providedIn: 'root' })
export class ConditionEvaluatorService {
  evaluate(conditions: ConditionGroup, answers: AnswerMap): boolean {
    if ('questionKey' in conditions) {
      return this.evaluateSingle(conditions, answers);
    }

    if ('not' in conditions) {
      return !this.evaluate(conditions.not, answers);
    }

    if ('and' in conditions) {
      return conditions.and.every((x) => this.evaluate(x, answers));
    }

    if ('or' in conditions) {
      return conditions.or.some((x) => this.evaluate(x, answers));
    }

    return true;
  }

  private evaluateSingle(condition: SingleCondition, answers: AnswerMap): boolean {
    const ans = answers[condition.questionKey];
    const expected = condition.value;

    switch (condition.operator) {
      case '===':
        if (Array.isArray(expected) && expected.length === 0) {
          return Array.isArray(ans) && ans.length === 0;
        }
        return ans === expected;

      case '!==':
        return ans !== expected;

      case '>':
        return expected !== null && ans > expected;

      case '>=':
        return expected !== null && ans >= expected;

      case '<':
        return expected !== null && ans < expected;

      case '<=':
        return expected !== null && ans <= expected;

      case 'in':
        return Array.isArray(ans) && ans.includes(expected);

      case 'not-in':
        return Array.isArray(ans) && !ans.includes(expected);

      default:
        return false;
    }
  }
}
