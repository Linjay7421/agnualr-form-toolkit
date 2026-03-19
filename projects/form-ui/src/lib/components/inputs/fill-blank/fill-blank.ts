import { CommonModule } from '@angular/common';
import { Component, forwardRef } from '@angular/core';
import { ControlValueAccessor, NG_VALUE_ACCESSOR } from '@angular/forms';

@Component({
  selector: 'lib-fill-blank',
  imports: [CommonModule],
  providers: [
    { provide: NG_VALUE_ACCESSOR, useExisting: forwardRef(() => FillBlank), multi: true },
  ],
  templateUrl: './fill-blank.html',
  styleUrl: './fill-blank.scss',
})
export class FillBlank implements ControlValueAccessor {
  onChangeFn: (value: any) => void = () => {};
  onTouchedFn: () => void = () => {};

  writeValue(obj: any): void {
    this.value = obj;
  }
  registerOnChange(fn: any): void {
    this.onChangeFn = fn;
  }
  registerOnTouched(fn: any): void {
    this.onTouchedFn = fn;
  }
  setDisabledState?(isDisabled: boolean): void {
    this.disabled = isDisabled;
  }

  placeholder = '請填入答案';
  value = null;
  disabled = false;
}
