import { Component, Host, HostBinding } from '@angular/core';

@Component({
  selector: 'lib-card',
  imports: [],
  template: `<ng-content></ng-content>`,
  styleUrl: './card.scss',
  host: {
    class: 'focus',
  },
})
export class Card {}
