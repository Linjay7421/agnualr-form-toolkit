# Wizard

This project was generated using [Angular CLI](https://github.com/angular/angular-cli) version 21.2.0.

## Code scaffolding

Angular CLI includes powerful code scaffolding tools. To generate a new component, run:

```bash
ng generate component component-name
```

For a complete list of available schematics (such as `components`, `directives`, or `pipes`), run:

```bash
ng generate --help
```

## Building

To build the library, run:

```bash
ng build wizard
```

This command will compile your project, and the build artifacts will be placed in the `dist/` directory.

### Publishing the Library

Once the project is built, you can publish your library by following these steps:

1. Navigate to the `dist` directory:

   ```bash
   cd dist/wizard
   ```

2. Run the `npm publish` command to publish your library to the npm registry:
   ```bash
   npm publish
   ```

## Running unit tests

To execute unit tests with the [Karma](https://karma-runner.github.io) test runner, use the following command:

```bash
ng test
```

## Running end-to-end tests

For end-to-end (e2e) testing, run:

```bash
ng e2e
```

Angular CLI does not come with an end-to-end testing framework by default. You can choose one that suits your needs.

## Additional Resources

For more information on using the Angular CLI, including detailed command references, visit the [Angular CLI Overview and Command Reference](https://angular.dev/tools/cli) page.

```mermaid
classDiagram
    WizardFlowService <|-- AuthFlowService : Inheritance
    WizardFlowService <|-- ApplyFlowService : Inheritance
    Step o-- "1 instance" WizardFlowService  : Aggregation
    note for Step "Provide step control logic"
    class Step{
        ReadonlyArray<IStepDefinition> value
        -ReadonlyArray<IStepDefinition> list
        
        isLast(string) boolean
        isFirst(string) boolean
        next(string) IStepDefinition
        prev(string) IStepDefinition
        -findIndex() number
        -mapTokenAttributes(Array<IStep>, AuthType) Array<IStepDefinition>
    }
    class WizardFlowService{
        %% Varibles.
        +Steps steps
        #string stepType
        -TokenBucket tokens
        -BehaviorSubject<IStepDefinition> currentStepSubject
        +Observable<IStepDefinition> currentStep
        #string nextStageUrl
        %% Methods. 
        goPrev() IStepDefinition
        goNext() IStepDefinition
        isLastStep() boolean
        canAccess(string) boolean
        setSteps(Array<IStep>) void
        advance() Observable<any> 
        mergeTokens(TokenBucket) void
        %% Protected methods.
        #mapDtoToStep(StageId, Array~IStepDefinition~) Array~IStepDefinition~
        %% Abastract methods.
        loadStepsFromApi() Observable<IApiStepDto[]>
        validateInfo(TPayload) Observable<TResponse>
        completeFlow() Observable<any>
    }
    namespace CaseFlowService {
        class AuthFlowService{
            %% Varibles.
            string stepType
            string nextStageUrl
            %% Methods. 
            loadStepsFromApi() Observable<IApiStepDto[]>
            validateInfo(TPayload) Observable<TResponse>
            completeFlow() Observable<any>
        }
        class ApplyFlowService{
            %% Varibles.
            string stepType
            string nextStageUrl
            %% Methods. 
            loadStepsFromApi() Observable<IApiStepDto[]>
            validateInfo(TPayload) Observable<TResponse>
            completeFlow() Observabl<any>
        }
    }
```
