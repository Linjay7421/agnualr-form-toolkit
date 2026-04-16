import { Directive, DoCheck, Input, TemplateRef, ViewContainerRef } from '@angular/core';
import { AbstractControl, ValidationErrors } from '@angular/forms';

type ControlErrorContext = {
  $implicit: string;
  libControlError: string;
};

@Directive({
  selector: '[libControlError]',
  standalone: true,
})
export class ControlError implements DoCheck {
  @Input('libControlError') control: AbstractControl | null | undefined;

  private hasView = false;
  private context: ControlErrorContext = {
    $implicit: '',
    libControlError: '',
  };

  constructor(
    private templateRef: TemplateRef<ControlErrorContext>,
    private viewContainer: ViewContainerRef,
  ) {}

  // Approximately coast 1.6k cycles per check.
  ngDoCheck(): void {
    const message = this.getErrorMessage(this.control);

    if (message) {
      this.context.$implicit = message;
      this.context.libControlError = message;

      if (!this.hasView) {
        this.viewContainer.createEmbeddedView(this.templateRef, this.context);
        this.hasView = true;
      }
    } else if (this.hasView) {
      this.viewContainer.clear();
      this.hasView = false;
    }
  }

  private getErrorMessage(control: AbstractControl | null | undefined): string | null {
    if (!control) return null;

    const shouldShow = control.invalid && (control.touched || control.dirty);
    if (!shouldShow || !control.errors) return null;

    return this.mapError(control.errors);
  }

  private mapError(errors: ValidationErrors): string | null {
    if (Object.keys(errors).length === 0) return null;

    const firstErrorKey = Object.keys(errors)[0];
    const error = errors[firstErrorKey];
    const message = error?.message || null;

    if (typeof message === 'string') {
      return message;
    }

    return 'Invalid value';
  }

  // static ngTemplateContextGuard(
  //   dir: ControlError,
  //   ctx: unknown
  // ): ctx is ControlErrorContext {
  //   return true;
  // } // Provide type information for the angular template context.
}
