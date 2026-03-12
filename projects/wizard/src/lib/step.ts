export type StageId = 'validation' | 'apply';
export type AuthType = 'previous' | 'forward' | 'none';
export interface IStep {
  stage: StageId; // auth or apply
  description?: string;
  name: string;
  order: number;
}

export interface IStepDefinition extends IStep {
  requiresToken?: Array<string>;
  producesToken?: string;
}

export class Steps {
  // Encapsulation
  private readonly list: ReadonlyArray<IStepDefinition>;
  get value(): ReadonlyArray<IStepDefinition> {
    return this.list;
  }

  constructor(steps: Array<IStep>, type: AuthType = 'previous') {
    this.list = this.mapTokenAttributes(steps, type);
  }

  isLast(stepId: string): boolean {
    return this.findIndex(stepId) === this.list.length - 1;
  }

  isFirst(stepId: string): boolean {
    return this.findIndex(stepId) === 0;
  }

  private findIndex(stepId: string): number {
    return this.list.findIndex((s) => s.name === stepId);
  }

  next(stepId: string): IStepDefinition | null {
    const i = this.findIndex(stepId);
    if (i < 0 || i === this.list.length - 1) return null;
    return this.list[i + 1];
  }

  prev(stepId: string): IStepDefinition | null {
    const i = this.findIndex(stepId);
    if (i <= 0) return null;
    return this.list[i - 1];
  }

  private mapTokenAttributes(
    list: Array<IStep>,
    type: AuthType
  ): Array<IStepDefinition> | never[] {
    if (!list) return [];
    // Skip first

    const strategies: Record<AuthType, (steps: IStep[]) => IStepDefinition[]> =
      {
        none: (steps) =>
          steps.map((x) => ({
            ...x,
          })),
        previous: (steps) => {
          return steps.map((x, i, arr) => ({
            ...x,
            producesToken: x.name,
            requiresToken: i === 0 ? undefined : new Array(arr[i - 1].name),
          }));
        },
        forward: (steps) => {
          const accumulated: string[] = [];

          return steps.map((x) => {
            const requiresToken = [...accumulated]; // all previous step names
            accumulated.push(x.name); // this step's token

            return {
              ...x,
              producesToken: x.name,
              requiresToken,
            };
          });
        },
      };

    // TODO: Can we do something far more advanced? like each step inclued all forward steps' token?
    return strategies[type](list);
  }
}