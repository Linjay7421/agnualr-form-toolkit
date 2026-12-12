import { Component, forwardRef, Host, Input, Optional } from '@angular/core';
import { ControlValueAccessor, NG_VALUE_ACCESSOR } from '@angular/forms';
import { RadioGroup } from '../radio-group/radio-group';

@Component({
  selector: 'lib-base-radio',
  imports: [],
  providers: [
    {
      provide: NG_VALUE_ACCESSOR,
      useExisting: forwardRef(() => BaseRadio),
      multi: true,
    },
  ],
  templateUrl: './base-radio.html',
  styleUrl: './base-radio.scss',
  host: {
    class: 'radio base',
  },
})
export class BaseRadio implements ControlValueAccessor {
  @Input() value: any;
  checked = false;
  disabled = false;
  name!: string;

  constructor(@Optional() @Host() protected group: RadioGroup) {}

  protected onChangeFn: (value: any) => void = () => {};
  protected onTouchedFn: () => void = () => {};

  writeValue(obj: any): void {
    this.checked = this.isMatch(obj);
  }

  registerOnChange(fn: any): void {
    this.onChangeFn = fn;
  }

  registerOnTouched(fn: any): void {
    this.onTouchedFn = fn;
  }

  setDisabledState(isDisabled: boolean): void {
    this.disabled = isDisabled;
  }

  onTouched() {
    this.onTouchedFn();
  }

  onChange(): void {
    if (this.disabled) return;

    if (this.group) {
      this.group.select(this.value);
    } else {
      // Toggle on/off if clicked again
      const newValue = this.checked ? null : this.value;
      this.checked = !this.checked;
      this.onChangeFn(newValue);
      this.onTouched();
    }
  }

  registerGroup(group: RadioGroup) {
    this.group = group;
  }

  setChecked(state: boolean): void {
    this.checked = state;
  }

  setDisabled(state: boolean): void {
    this.disabled = state;
  }

  setName(name: string): void {
    this.name = name;
  }

  protected isMatch(model: any): boolean {
    console.log(this.extractOption(model), this.extractOption(this.value));
    return this.extractOption(model) === this.extractOption(this.value);
  }

  protected extractOption(value: any): any {
    if (value && typeof value === 'object' && 'option' in value) {
      return value.option;
    }
    return value;
  }
}
