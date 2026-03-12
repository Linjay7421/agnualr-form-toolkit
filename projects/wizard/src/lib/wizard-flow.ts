import { Injectable } from '@angular/core';
import { AuthType, IStep, IStepDefinition, StageId, Steps } from './step';
import { BehaviorSubject, iif, Observable, of, tap } from 'rxjs';

export interface IApiStepDto {
  Name: string;
  Type: string; // 'validation', 'apply', ...
  Sort: number;
  Description: string;
}

export type TokenBucket = Record<string, string>;

@Injectable({
  providedIn: 'root',
})
export abstract class WizardFlowService {
  private steps!: Steps;
  protected stepType = '';
  private tokens: TokenBucket = {};
  private readonly currentStepSubject =
    new BehaviorSubject<IStepDefinition | null>(null);
  readonly currentStep$ = this.currentStepSubject.asObservable();
  protected nextStageUrl: string = '';

  get tokenSnapshot(): TokenBucket {
    return this.tokens;
  }

  get currentStep(): IStepDefinition | null {
    return this.currentStepSubject.value;
  }

  get allSteps(): ReadonlyArray<IStepDefinition> {
    return this.steps?.value ?? [];
  }

  get dumpBucket(): Readonly<TokenBucket> {
    return this.tokens;
  }

  isLastStep(): boolean {
    const current = this.currentStep?.name;
    if (current) return this.steps.isLast(current);
    return false;
  }

  setSteps(rawSteps: IStep[], mode?: AuthType): void {
    const sorted = [...rawSteps].sort((a, b) => a.order - b.order);
    this.steps = new Steps(sorted, mode);

    // init current step if empty
    if (!this.currentStepSubject.value && this.steps.value.length > 0) {
      this.currentStepSubject.next(this.steps.value[0]);
    }
  }

  mergeTokens(newTokens: TokenBucket): void {
    this.tokens = { ...this.tokens, ...newTokens };
    console.log(this.tokens);
  }

  canAccess(stepId: string): boolean {
    const step = this.steps.value.find((s) => s.name === stepId);
    if (!step) return false;

    const required = step.requiresToken;
    if (!required || required.length == 0) return true;

    const hasAllToken = required.every((t) => {
      const exists = Object.prototype.hasOwnProperty.call(this.tokens, t);
      return exists;
    });

    return hasAllToken;
  }

  goPrev(): IStepDefinition | null {
    if (!this.steps) return null;

    const current = this.currentStep;
    if (!current) return null;

    const prev = this.steps.prev(current.name);
    if (!prev) return null;

    this.currentStepSubject.next(prev);
    return prev;
  }

  goNext(): IStepDefinition | null {
    if (!this.steps) return null;
    const current = this.currentStep;

    if (!current) return null;
    let candidate = this.steps.next(current.name);

    console.log(candidate, this.steps);
    while (candidate) {
      if (this.canAccess(candidate.name)) {
        this.currentStepSubject.next(candidate);
        return candidate;
      }
      candidate = this.steps.next(candidate.name);
    }

    return null;
  }

  advance(): Observable<any> {
    return iif(
      () => this.isLastStep(),
      this.completeFlow(),
      of(null).pipe(tap(() => this.goNext()))
    );
  }

  protected mapDtoToStep(
    stage: StageId,
    dto: Array<IApiStepDto>
  ): Array<IStepDefinition> {
    const sorted = [...dto].sort((a, b) => a.Sort - b.Sort); // Sort in case.

    return sorted.map((s, index) => {
      const producesToken = s.Name;

      return {
        stage,
        name: s.Name,
        description: s.Description,
        order: s.Sort,
        producesToken,
      };
    });
  }

  abstract loadStepsFromApi(): Observable<IApiStepDto[]>;

  abstract validateInfo<TPayload, TResponse>(
    payload: TPayload
  ): Observable<TResponse>;

  abstract completeFlow(): Observable<any>;
}