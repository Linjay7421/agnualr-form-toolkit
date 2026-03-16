import { Component, ContentChild, forwardRef, TemplateRef } from '@angular/core';
import { PropertyColumn } from '../property-column/property-column';

@Component({
  selector: 'lib-template-column',
  imports: [],
  providers: [
    {
      provide: PropertyColumn,
      useExisting: forwardRef(() => TemplateColumn),
    },
  ],
  template: `<ng-content />`,
  styleUrls: [],

})
export class TemplateColumn<T = any> extends PropertyColumn<T> {
  @ContentChild(TemplateRef) cellTpl?: TemplateRef<any>;
}
