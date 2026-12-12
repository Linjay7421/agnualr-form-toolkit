import { Component, input } from '@angular/core';

@Component({
  selector: 'lib-base-field',
  imports: [],
  templateUrl: './base-field.html',
  styleUrl: './base-field.scss',
  host: {
    class: 'field',
  },
})
export class BaseField {
  label = input<string>('');
  required = input<boolean>(false);
}
