import { inject, isDevMode } from '@angular/core';
import { CanActivateFn, RedirectCommand, Router } from '@angular/router';
import { WizardFlowService } from './wizard-flow';
import { catchError, map, of } from 'rxjs';

export const stepsGuard: CanActivateFn = (route, state) => {
    const flow = inject(WizardFlowService);
    const router = inject(Router);
    console.log("Steps Guard Active");
    return flow.loadStepsFromApi().pipe(
        map(() => true),
        catchError((err) => {
            console.error('Failed to load steps', err);
            const urlTree = router.createUrlTree(['/error'],
                { queryParams: { code: err?.code, }, });
            return of(new RedirectCommand(urlTree));
        }));
};

export const stepGuard: CanActivateFn = (route, state) => {
    const flow = inject(WizardFlowService);
    try {
        const stepName = route.data['step'];
        if (!stepName) throw 'Step has no name.';
        if (isDevMode()) return true; return flow.canAccess(stepName);
    } catch (ex) {
        console.log(ex); return false;
    }
};