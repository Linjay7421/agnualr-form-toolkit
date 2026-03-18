import { Component } from '@angular/core';

@Component({
  selector: 'lib-rating',
  imports: [],
  templateUrl: './rating.html',
  styleUrl: './rating.scss',
})
export class Rating {
  max = 5;
  value = 3;
  private hovered = 0;

  get items(): number[] {
    return Array.from({ length: this.max }, (_, i) => i);
  } // Point index to value.

  isActive(item: number): boolean {
    return item <= (this.hovered || this.value);
  }

  select(newVal: number) {
    this.value = newVal;
  }

  onHover(item: number) {
    this.hovered = item;
  }

  onLeave() {
    this.hovered = 0;
  }
}
