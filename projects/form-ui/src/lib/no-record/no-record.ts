import { Component, ContentChild, TemplateRef } from '@angular/core';

@Component({
  selector: 'lib-no-record',
  imports: [],
  template: `<ng-content />`,
  styleUrls: [],
})
export class NoRecord {
  @ContentChild(TemplateRef) template?: TemplateRef<any>;
}