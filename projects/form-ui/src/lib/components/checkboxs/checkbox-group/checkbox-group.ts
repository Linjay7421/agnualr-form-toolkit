import { AfterContentInit, Component, ContentChildren, forwardRef, QueryList } from '@angular/core';
import { ControlValueAccessor } from '@angular/forms';
import { NG_VALUE_ACCESSOR } from '@angular/forms';
import { BaseCheckbox } from '../base-checkbox/base-checkbox';

@Component({
  selector: 'lib-checkbox-group',
  imports: [],
  providers: [
    { provide: NG_VALUE_ACCESSOR, useExisting: forwardRef(() => CheckboxGroup), multi: true },
  ],
  templateUrl: './checkbox-group.html',
  styleUrl: './checkbox-group.scss',
})
export class CheckboxGroup implements ControlValueAccessor, AfterContentInit {
  @ContentChildren(BaseCheckbox) checkboxs!: QueryList<BaseCheckbox>;
  value: any[] = [];

  /**
   * Angular CVA impliment methods.
   * */
  private onChangeFn: (value: any) => void = () => {};
  private onTouchedFn: () => void = () => {};
  writeValue(obj: any): void {
    this.value = obj || [];
    this.updateChildren();
  }
  registerOnChange(fn: any): void {
    this.onChangeFn = fn;
  }
  registerOnTouched(fn: any): void {
    this.onTouchedFn = fn;
  }
  setDisabledState?(isDisabled: boolean): void {
    if (!this.checkboxs) return;
    this.checkboxs.forEach((checkbox) => {
      checkbox.disabled = isDisabled;
    });
  }

  /**
   * Angular LifeCycle.
   * */
  ngAfterContentInit(): void {
    this.setupChildren();
    this.checkboxs.changes.subscribe(() => {
      this.setupChildren();
    });
  }

  private setupChildren(): void {
    this.checkboxs.forEach((checkbox) => {
      checkbox.registerOnGroupChange((childValue: any) => {
        this.onChildChange(childValue, checkbox.checked);
      });
    });
    this.updateChildren();
  }

  private onChildChange(childValue: any, checked: boolean): void {
    if (checked) {
      if (!this.value.includes(childValue)) {
        this.value = [...this.value, childValue];
      }
    } else {
      this.value = this.value.filter((v: any) => v !== childValue);
    }
    this.onChangeFn(this.value);
    this.onTouchedFn();
  }

  updateChildren(): void {
    if (!this.checkboxs) return;
    this.checkboxs.forEach((checkbox) => {
      checkbox.checked = this.value.includes(checkbox.value);
    });
  }
}
