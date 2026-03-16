import { ValidatorFn } from "@angular/forms";
import { CustomValidator } from "./custom-validator";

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
    | { type: 'nationalId'; message?: string };

export function buildValidators(rules: ValidationRule[] = []): ValidatorFn[] {
    return rules.map((rule): ValidatorFn => {
        switch (rule.type) {
            case 'required':
                return CustomValidator.required(rule.message);

            case 'minLength':
                return CustomValidator.minLength(rule.value, rule.message);

            case 'maxLength':
                return CustomValidator.maxLength(rule.value, rule.message);

            case 'min':
                return CustomValidator.min(rule.value, rule.message);

            case 'max':
                return CustomValidator.max(rule.value, rule.message);

            case 'pattern':
                return CustomValidator.pattern(rule.value, rule.message);

            case 'nationalId':
                return CustomValidator.nationalID(rule.message);
        }
    });
}