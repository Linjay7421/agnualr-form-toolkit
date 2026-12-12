import {
  AfterContentInit,
  Component,
  ContentChild,
  ElementRef,
  EventEmitter,
  HostListener,
  inject,
  Output,
  signal,
} from '@angular/core';
import { DropdownTrigger } from './dropdown-trigger';
import { DropdownMenu } from './dropdown-menu';
import { DropdownItem } from './dropdown-item';

@Component({
  selector: 'lib-dropdown',
  imports: [],
  templateUrl: './dropdown.html',
  styleUrl: './dropdown.scss',
})
export class Dropdown implements AfterContentInit {
  private readonly host = inject(ElementRef<HTMLElement>);
  protected readonly opened = signal(false);
  private readonly items: DropdownItem[] = [];
  private activeIndex = -1;

  @Output() readonly openedChange = new EventEmitter<boolean>();

  @ContentChild(DropdownTrigger)
  trigger?: DropdownTrigger;

  @ContentChild(DropdownMenu)
  menu?: DropdownMenu;

  ngAfterContentInit(): void {
    if (!this.trigger) {
      console.warn('[ui-dropdown] Missing [dropdownTrigger].');
    }

    if (!this.menu) {
      console.warn('[ui-dropdown] Missing [dropdownMenu].');
    }
  }
  /**
   * API methods for child component to interact with this dropdown.
   * */
  isOpen(): boolean {
    return this.opened();
  }

  open(): void {
    if (this.opened()) return;

    this.opened.set(true);
    this.openedChange.emit(true);
    this.activeIndex = -1;
  }

  close(): void {
    if (!this.opened()) return;

    this.opened.set(false);
    this.openedChange.emit(false);
    this.activeIndex = -1;
    queueMicrotask(() => this.trigger?.focus());
  }

  toggle(): void {
    this.opened() ? this.close() : this.open();
  }

  openAndFocusFirstItem(): void {
    this.open();
    queueMicrotask(() => this.focusFirstItem());
  }

  registerItem(item: DropdownItem): void {
    if (!this.items.includes(item)) {
      this.items.push(item);
    }
  }

  unregisterItem(item: DropdownItem): void {
    const index = this.items.indexOf(item);
    if (index >= 0) {
      this.items.splice(index, 1);
    }

    if (this.activeIndex >= this.items.length) {
      this.activeIndex = this.items.length - 1;
    }
  }

  private get enabledItems(): DropdownItem[] {
    return this.items.filter((item) => !item.disabled);
  }

  focusFirstItem(): void {
    const items = this.enabledItems;
    if (!items.length) return;

    this.activeIndex = 0;
    items[0].focus();
  }

  focusLastItem(): void {
    const items = this.enabledItems;
    if (!items.length) return;

    this.activeIndex = items.length - 1;
    items[this.activeIndex].focus();
  }

  focusNextItem(): void {
    const items = this.enabledItems;
    if (!items.length) return;

    if (this.activeIndex < 0) {
      this.activeIndex = 0;
    } else {
      this.activeIndex = (this.activeIndex + 1) % items.length;
    }

    items[this.activeIndex].focus();
  }

  focusPreviousItem(): void {
    const items = this.enabledItems;
    if (!items.length) return;

    if (this.activeIndex < 0) {
      this.activeIndex = items.length - 1;
    } else {
      this.activeIndex = (this.activeIndex - 1 + items.length) % items.length;
    }

    items[this.activeIndex].focus();
  }

  /**
   * Listeners for dropdown events
   * */
  @HostListener('document:click', ['$event'])
  onDocumentClick(event: MouseEvent): void {
    const target = event.target as Node | null;
    if (!target) return;

    if (!this.host.nativeElement.contains(target)) {
      this.close();
    }
  }

  @HostListener('document:keydown.escape')
  onEscape(): void {
    this.close();
  }

  @HostListener('document:keydown.arrowdown', ['$event'])
  onArrowDown(event: Event): void {
    if (!this.opened()) return;
    if (!this.isFocusInsideDropdown()) return;

    (event as KeyboardEvent).preventDefault();
    this.focusNextItem();
  }

  @HostListener('document:keydown.arrowup', ['$event'])
  onArrowUp(event: Event): void {
    if (!this.opened()) return;
    if (!this.isFocusInsideDropdown()) return;

    (event as KeyboardEvent).preventDefault();
    this.focusPreviousItem();
  }

  @HostListener('document:keydown.home', ['$event'])
  onHome(event: Event): void {
    if (!this.opened()) return;
    if (!this.isFocusInsideDropdown()) return;

    (event as KeyboardEvent).preventDefault();
    this.focusFirstItem();
  }

  @HostListener('document:keydown.end', ['$event'])
  onEnd(event: Event): void {
    if (!this.opened()) return;
    if (!this.isFocusInsideDropdown()) return;

    (event as KeyboardEvent).preventDefault();
    this.focusLastItem();
  }

  private isFocusInsideDropdown(): boolean {
    const activeElement = document.activeElement;
    return !!activeElement && this.host.nativeElement.contains(activeElement);
  }
}
