import { AfterContentInit, Component, ContentChildren, forwardRef, QueryList } from '@angular/core';
import { ControlValueAccessor } from '@angular/forms';
import { NG_VALUE_ACCESSOR } from '@angular/forms';
import { BaseRadio } from '../base-radio/base-radio';

// what is different between forwardRef and normal reference?
// forwardRef is used to refer to a class that is not yet defined. In this case, we are referring to RadioGroupComponent before it is defined. This is necessary because we are using RadioGroupComponent in the providers array of the component decorator, and at that point in the code, RadioGroupComponent has not been defined yet. By using forwardRef, we can tell Angular to resolve the reference to RadioGroupComponent at runtime, after it has been defined.
@Component({
  selector: 'lib-radio-group',
  imports: [],
  providers: [
    { provide: NG_VALUE_ACCESSOR, useExisting: forwardRef(() => RadioGroup), multi: true },
  ],
  templateUrl: './radio-group.html',
  styleUrl: './radio-group.scss',
})
export class RadioGroup implements ControlValueAccessor, AfterContentInit {
  @ContentChildren(BaseRadio) radios!: QueryList<BaseRadio>;
  value: any = null;

  private onChangeFn = (value: any) => {};
  private onTouchedFn = () => {};

  writeValue(value: any) {
    this.value = value;
    this.updateRadios();
  }

  registerOnChange(fn: any) {
    this.onChangeFn = fn;
  }

  registerOnTouched(fn: any) {
    this.onTouchedFn = fn;
  }

  setDisable(isDisabled: boolean): void {
    this.radios.forEach((radio) => (radio.disabled = isDisabled));
  }

  select(value: any) {
    this.value = value;
    this.updateRadios();

    this.onChangeFn(value);
    this.onTouchedFn();
  }

  private updateRadios() {
    if (!this.radios) return;
    this.radios.forEach((r) => {
      r.checked = r.value === this.value;
      // console.log(r.value, this.value)
    });
  }

  ngAfterContentInit() {
    if (this.radios) {
      this.radios.forEach((radio) => {
        radio.registerGroup(this);
        // radio.setName(this.name);
      });

      this.updateRadios();

      // In case radios are dynamic (e.g. *ngIf), watch for changes:
      this.radios.changes.subscribe(() => {
        this.radios.forEach((radio) => {
          radio.registerGroup(this);
          // radio.setName(this.name);
        });
        this.updateRadios();
      });
    }
  }
}
