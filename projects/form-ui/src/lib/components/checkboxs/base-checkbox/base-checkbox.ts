import { Component, forwardRef, Host, HostBinding, Input, Optional } from '@angular/core';
import { ControlValueAccessor } from '@angular/forms';
import { NG_VALUE_ACCESSOR } from '@angular/forms';
import { CheckboxGroup } from '../checkbox-group/checkbox-group';

@Component({
  selector: 'lib-base-checkbox',
  imports: [],
  providers: [
    {
      provide: NG_VALUE_ACCESSOR,
      useExisting: forwardRef(() => BaseCheckbox),
      multi: true,
    },
  ],
  templateUrl: './base-checkbox.html',
  styleUrl: './base-checkbox.scss',
})
export class BaseCheckbox implements ControlValueAccessor {
  @Input() value: any;
  checked = false;
  disabled = false;

  constructor(@Optional() @Host() private group: CheckboxGroup) {} // Check injector until parent, but don't error if not found.

  /**
   * Angular CVA impliment methods.
   * */
  private onChangeFn: (value: any) => void = () => {}; // Provide default no-op functions.
  private onTouchedFn: () => void = () => {}; // Provide default no-op functions.

  writeValue(newVal: any): void {
    this.checked = newVal === this.value;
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

  /**
   * API methods for parent component to interact with this checkbox.
   * */
  private onGroupChangeFn: (value: any) => void = () => {};
  registerOnGroupChange(fn: any): void {
    this.onGroupChangeFn = fn;
  }

  /**
   * Component's listeners
   * */
  onTouched() {
    this.onTouchedFn();
  }
  onChange(): void {
    if (this.disabled) return;

    if (this.group) {
      this.checked = !this.checked;
      this.onGroupChangeFn(this.value);
    } else {
      this.checked = !this.checked;
      const newValue = this.checked ? this.value : null;
      this.onChangeFn(newValue);
    }
    this.onTouchedFn();
  }
}
