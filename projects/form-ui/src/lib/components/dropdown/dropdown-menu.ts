import { Directive, ElementRef } from '@angular/core';

@Directive({
  selector: '[libDropdownMenu]',
})
export class DropdownMenu {
  constructor(public elementRef: ElementRef<HTMLElement>) {}
}
