import { Component, Input, input } from '@angular/core';
import { AbstractField } from '../field';

@Component({
  selector: 'lib-property-field',
  imports: [],
  templateUrl: './property-field.html',
  styleUrl: './property-field.scss',
})
export class PropertyField {
  @Input() config!: AbstractField<any>;
}
