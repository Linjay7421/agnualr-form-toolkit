import {
  Directive,
  ElementRef,
  HostBinding,
  HostListener,
  inject,
  Input,
} from '@angular/core';
import { Dropdown } from './dropdown';

@Directive({
  selector: '[libDropdownItem]',
})
export class DropdownItem {
  private readonly dropdown = inject(Dropdown);
  readonly elementRef = inject(ElementRef<HTMLElement>);

  @Input() disabled = false;

  @HostBinding('attr.role')
  role = 'menuitem';

  @HostBinding('attr.tabindex')
  get tabindex(): number {
    return this.disabled ? -1 : 0;
  }

  @HostBinding('attr.aria-disabled')
  get ariaDisabled(): string {
    return String(this.disabled);
  }

  ngOnInit(): void {
    this.dropdown.registerItem(this);
  }

  ngOnDestroy(): void {
    this.dropdown.unregisterItem(this);
  }

  @HostListener('click', ['$event'])
  onClick(event: MouseEvent): void {
    if (this.disabled) {
      event.preventDefault();
      event.stopPropagation();
      return;
    }

    this.dropdown.close();
  }

  @HostListener('keydown.enter', ['$event'])
  onEnter(event: Event): void {
    if (this.disabled) {
      return;
    }

    (event as KeyboardEvent).preventDefault();
    this.elementRef.nativeElement.click();
  }

  @HostListener('keydown.space', ['$event'])
  onSpace(event: Event): void {
    if (this.disabled) {
      (event as KeyboardEvent).preventDefault();
      return;
    }

    (event as KeyboardEvent).preventDefault();
    this.elementRef.nativeElement.click();
  }

  focus(): void {
    if (!this.disabled) {
      this.elementRef.nativeElement.focus();
    }
  }
}
