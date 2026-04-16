import { CommonModule } from '@angular/common';
import {
  ChangeDetectionStrategy,
  Component,
  ContentChild,
  EventEmitter,
  Input,
  Output,
} from '@angular/core';
import { CollapseHeader } from '../../directives/collapse-header';
import { CollapseBody } from '../../directives/collapse-body';

let nextId = 0;

@Component({
  selector: 'lib-collapse',
  imports: [],
  templateUrl: './collapse.html',
  styleUrl: './collapse.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Collapse {
  @Input() title = '';
  @Input() expanded = false;
  @Input() disabled = false;

  @Output() expandedChange = new EventEmitter<boolean>();
  @Output() toggled = new EventEmitter<boolean>();

  @ContentChild(CollapseHeader)
  header?: CollapseHeader;

  @ContentChild(CollapseBody)
  body?: CollapseBody;

  readonly contentId = `app-collapse-content-${nextId++}`;
  readonly triggerId = `app-collapse-trigger-${nextId++}`;

  toggle(): void {
    if (this.disabled) return;

    this.expanded = !this.expanded;
    this.expandedChange.emit(this.expanded);
    this.toggled.emit(this.expanded);
  }
}
