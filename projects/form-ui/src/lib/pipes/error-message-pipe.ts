import { isDevMode, Pipe, PipeTransform } from '@angular/core';
import { AbstractControl, ValidationErrors } from '@angular/forms';

@Pipe({
  name: 'errorMessage',
})
export class ErrorMessagePipe implements PipeTransform {
  // How to use
  // {{ control | errorMessage : rules }}
  transform(control: AbstractControl | null | undefined): string | null {
    if (!control) return null;

    if (!control.errors) return null;

    // if (isDevMode())
    //   return JSON.stringify(control.errors);

    const errors: ValidationErrors = control.errors;

    const firstKey = Object.keys(errors)[0];
    if (!firstKey) return null;

    const error = errors[firstKey];

    return error?.message ?? '參數錯誤';
  }
}
