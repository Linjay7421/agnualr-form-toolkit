import { Component, forwardRef, Host, Input, Optional } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { NG_VALUE_ACCESSOR } from '@angular/forms';
import { BaseRadio } from '../base-radio/base-radio';
import { RadioGroup } from '../radio-group/radio-group';

export interface RadioWithInputValue {
  option: any;
  text: string;
}

@Component({
  selector: 'lib-input-radio',
  imports: [],
  providers: [
    {
      provide: BaseRadio,
      useExisting: forwardRef(() => InputRadio),
    },
    {
      provide: NG_VALUE_ACCESSOR,
      useExisting: forwardRef(() => InputRadio),
      multi: true,
    },
  ],
  templateUrl: './input-radio.html',
  styleUrls: ['../base-radio/base-radio.scss', './input-radio.scss'],
  host: {
    class: 'radio radio-with-input',
  },
})
export class InputRadio extends BaseRadio {
  @Input() placeholder = '請填寫';
  @Input() inputValue = '';

  constructor(@Optional() @Host() group: RadioGroup) {
    // console.log(group);
    super(group);
  }

  override writeValue(obj: any): void {
    if (obj && typeof obj === 'object' && 'option' in obj) {
      this.checked = this.isMatch(this.value);
      this.inputValue = obj.text ?? '';
      return;
    }

    this.checked = obj === this.value;
    if (!this.checked) {
      this.inputValue = '';
    }
  }

  override onChange(): void {
    if (this.disabled) return;
    if (this.group) {
      this.group.select({
        option: this.value,
        text: this.inputValue,
      });
      this.onTouched();
      return;
    }

    const nextChecked = !this.checked;
    this.checked = this.isMatch(this.value);

    this.onChangeFn(nextChecked ? { option: this.value, text: this.inputValue } : null);

    this.onTouched();
  }

  onInputChange(value: string): void {
    this.inputValue = value;

    if (!this.checked || this.disabled) return;

    this.onChangeFn({
      option: this.value,
      text: this.inputValue,
    });
  }
}
