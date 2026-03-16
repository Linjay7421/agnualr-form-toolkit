import { Component, ContentChild, Input, TemplateRef } from '@angular/core';

@Component({
  selector: 'lib-property-column',
  imports: [],
  template: '',
  styleUrls: [],
})
export class PropertyColumn<T = any> {
  @Input() title = '';
  @Input() classes = '';
  @Input() prop?: keyof T | string | ((row: T, index: number) => any);
  @Input() size: number | string = 'auto';
  @Input() sortable = false;
  @Input() sortKey?: keyof T | string | ((row: T) => any);
  @Input() align: 'left' | 'center' | 'right' = 'left';

  valueOf(row: T, index: number): any {
    if (typeof this.prop === 'function') return this.prop(row, index);
    if (typeof this.prop === 'string') return (row as any)?.[this.prop];
    return '';
  }

  getSortValue(row: T): any {
    if (typeof this.sortKey === 'function') return this.sortKey(row);
    if (typeof this.sortKey === 'string') return (row as any)?.[this.sortKey];

    if (typeof this.prop === 'function') return this.prop(row, -1);
    if (typeof this.prop === 'string') return (row as any)?.[this.prop];

    return null;
  }
}
