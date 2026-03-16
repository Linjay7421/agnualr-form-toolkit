import { NgTemplateOutlet } from '@angular/common';
import { AfterContentInit, Component, computed, ContentChild, ContentChildren, Input, QueryList, signal } from '@angular/core';
import { PropertyColumn } from '../property-column/property-column';
import { TemplateColumn } from '../template-column/template-column';
import { NoRecord } from '../no-record/no-record';

type SortDirection = 'asc' | 'desc' | '';

@Component({
  selector: 'lib-data-grid',
  imports: [NgTemplateOutlet],
  templateUrl: './data-grid.html',
  styleUrl: './data-grid.css',
})
export class DataGrid<T = any> implements AfterContentInit {
  @Input() items: T[] = [];

  @ContentChildren(PropertyColumn, { descendants: true })
  private projectedColumns!: QueryList<PropertyColumn<T>>;

  @ContentChild(NoRecord) noRecord?: NoRecord;

  columns: PropertyColumn<T>[] = [];

  private sortColumn = signal<PropertyColumn<T> | null>(null);
  private sortDirection = signal<SortDirection>('');

  readonly displayItems = computed(() => {
    const rows = [...this.items];
    const col = this.sortColumn();
    const dir = this.sortDirection();

    if (!col || !dir) return rows;

    return rows.sort((a, b) => {
      const av = col.getSortValue(a);
      const bv = col.getSortValue(b);

      const result = this.compare(av, bv);
      return dir === 'asc' ? result : -result;
    });
  });

  ngAfterContentInit(): void {
    this.syncColumns();
    console.log(this.columns);
    this.projectedColumns.changes.subscribe(() => this.syncColumns());
  }

  private syncColumns(): void {
    this.columns = this.projectedColumns.toArray();
  }

  get colNum(): number {
    return this.columns.length || 1;
  }

  toggleSort(column: PropertyColumn<T>): void {
    if (!column.sortable) return;

    const currentCol = this.sortColumn();
    const currentDir = this.sortDirection();

    if (currentCol !== column) {
      this.sortColumn.set(column);
      this.sortDirection.set('asc');
      return;
    }

    if (currentDir === 'asc') {
      this.sortDirection.set('desc');
      return;
    }

    if (currentDir === 'desc') {
      this.sortColumn.set(null);
      this.sortDirection.set('');
      return;
    }

    this.sortDirection.set('asc');
  }

  getSortDirection(column: PropertyColumn<T>): SortDirection {
    return this.sortColumn() === column ? this.sortDirection() : '';
  }

  isTemplateColumn(column: PropertyColumn<T>): column is TemplateColumn<T> {
    return column instanceof TemplateColumn;
  }

  trackByIndex(index: number): number {
    return index;
  }

  private compare(a: any, b: any): number {
    if (a == null && b == null) return 0;
    if (a == null) return -1;
    if (b == null) return 1;

    if (typeof a === 'number' && typeof b === 'number') {
      return a - b;
    }

    return String(a).localeCompare(String(b), undefined, {
      numeric: true,
      sensitivity: 'base',
    });
  }
}


