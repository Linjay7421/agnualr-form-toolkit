import {
    AbstractControl,
    ValidationErrors,
    ValidatorFn,
    Validators,
} from '@angular/forms';
import { isValidNID } from './utils/national-id.util';

export class CustomizeValidator {
    static required(message = 'This field is required.'): ValidatorFn {
        return (control: AbstractControl): ValidationErrors | null => {
            const result = Validators.required(control);
            return result ? { required: { message } } : null;
        };
    }

    static minLength(min: number, message?: string): ValidatorFn {
        return (control: AbstractControl): ValidationErrors | null => {
            const result = Validators.minLength(min)(control);
            return result
                ? {
                    minlength: {
                        requiredLength: min,
                        actualLength: control.value?.length ?? 0,
                        message: message ?? `Minimum length is ${min}.`,
                    },
                }
                : null;
        };
    }

    static maxLength(max: number, message?: string): ValidatorFn {
        return (control: AbstractControl): ValidationErrors | null => {
            const result = Validators.maxLength(max)(control);
            return result
                ? {
                    maxlength: {
                        requiredLength: max,
                        actualLength: control.value?.length ?? 0,
                        message: message ?? `Maximum length is ${max}.`,
                    },
                }
                : null;
        };
    }

    static min(min: number, message?: string): ValidatorFn {
        return (control: AbstractControl): ValidationErrors | null => {
            const result = Validators.min(min)(control);
            return result
                ? {
                    min: {
                        min,
                        actual: control.value,
                        message: message ?? `Minimum value is ${min}.`,
                    },
                }
                : null;
        };
    }

    static max(max: number, message?: string): ValidatorFn {
        return (control: AbstractControl): ValidationErrors | null => {
            const result = Validators.max(max)(control);
            return result
                ? {
                    max: {
                        max,
                        actual: control.value,
                        message: message ?? `Maximum value is ${max}.`,
                    },
                }
                : null;
        };
    }

    static pattern(
        pattern: string | RegExp,
        message = 'Invalid format.'
    ): ValidatorFn {
        return (control: AbstractControl): ValidationErrors | null => {
            const result = Validators.pattern(pattern)(control);
            return result
                ? {
                    pattern: {
                        requiredPattern: pattern.toString(),
                        actualValue: control.value,
                        message,
                    },
                }
                : null;
        };
    }

    static nationalID(message = 'Invalid Taiwan national ID.'): ValidatorFn {
        return (control: AbstractControl): ValidationErrors | null => {
            const value = control.value;

            if (value == null || value === '') {
                return null;
            }

            if (typeof value !== 'string') {
                return {
                    taiwanNationalId: {
                        actualValue: value,
                        message,
                    },
                };
            }

            return isValidNID(value.toUpperCase())
                ? null
                : {
                    taiwanNationalId: {
                        actualValue: value,
                        message,
                    },
                };
        };
    }
}