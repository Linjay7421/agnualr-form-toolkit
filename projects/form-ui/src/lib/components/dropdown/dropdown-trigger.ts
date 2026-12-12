import { Directive, ElementRef, HostListener, inject } from '@angular/core';
import { Dropdown } from './dropdown';

@Directive({
  selector: '[libDropdownTrigger]',
})
export class DropdownTrigger {
  private readonly dropdown = inject(Dropdown);
  readonly elementRef = inject(ElementRef<HTMLElement>);

  @HostListener('click', ['$event'])
  onClick(event: MouseEvent): void {
    event.stopPropagation();
    this.dropdown.toggle();
  }

  @HostListener('keydown.enter', ['$event'])
  onEnter(event: Event): void {
    (event as KeyboardEvent).preventDefault();
    this.dropdown.toggle();
  }

  @HostListener('keydown.space', ['$event'])
  onSpace(event: Event): void {
    (event as KeyboardEvent).preventDefault();
    this.dropdown.toggle();
  }

  @HostListener('keydown.arrowdown', ['$event'])
  onArrowDown(event: Event): void {
    (event as KeyboardEvent).preventDefault();
    this.dropdown.openAndFocusFirstItem();
  }

  focus(): void {
    this.elementRef.nativeElement.focus();
  }
}
