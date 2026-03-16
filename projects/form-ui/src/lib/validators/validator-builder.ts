import { ValidatorFn } from "@angular/forms";
import { CustomizeValidator } from "./custom-validator";

export type ValidationType =
    | 'required'
    | 'minLength'
    | 'maxLength'
    | 'min'
    | 'max'
    | 'pattern';

export type ValidationRule =
    | { type: 'required'; message?: string }
    | { type: 'minLength'; value: number; message?: string }
    | { type: 'maxLength'; value: number; message?: string }
    | { type: 'min'; value: number; message?: string }
    | { type: 'max'; value: number; message?: string }
    | { type: 'pattern'; value: string | RegExp; message?: string }
    | { type: 'taiwanNationalId'; message?: string };

export function buildValidators(rules: ValidationRule[] = []): ValidatorFn[] {
    return rules.map((rule): ValidatorFn => {
        switch (rule.type) {
            case 'required':
                return CustomizeValidator.required(rule.message);

            case 'minLength':
                return CustomizeValidator.minLength(rule.value, rule.message);

            case 'maxLength':
                return CustomizeValidator.maxLength(rule.value, rule.message);

            case 'min':
                return CustomizeValidator.min(rule.value, rule.message);

            case 'max':
                return CustomizeValidator.max(rule.value, rule.message);

            case 'pattern':
                return CustomizeValidator.pattern(rule.value, rule.message);

            case 'taiwanNationalId':
                return CustomizeValidator.nationalID(rule.message);
        }
    });
}