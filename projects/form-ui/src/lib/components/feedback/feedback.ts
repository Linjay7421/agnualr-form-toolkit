import { Component, HostBinding, Input } from '@angular/core';

@Component({
  selector: 'lib-feedback',
  imports: [],
  templateUrl: './feedback.html',
  styleUrl: './feedback.scss',
})
export class Feedback {
  @Input() type: 'success' | 'error' | 'warning' | 'info' = 'info';
  @HostBinding('class') get hostClasses() {
    return `feedback feedback-${this.type}`;
  }
}
