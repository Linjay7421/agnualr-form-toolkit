import { ChangeDetectorRef, Component, ElementRef, ViewChild } from '@angular/core';

@Component({
  selector: 'lib-slider',
  imports: [],
  templateUrl: './slider.html',
  styleUrl: './slider.scss',
})
export class Slider {
  @ViewChild('track', { static: true }) trackRef!: ElementRef<HTMLElement>;
  prefix = '';
  suffix = '';
  min = 0;
  max = 5;
  step = 1;
  value = 0;

  constructor(private cdr: ChangeDetectorRef) {}

  private dragging = false;

  get percent(): number {
    return ((this.value - this.min) / (this.max - this.min)) * 100;
  }

  onThumbMouseDown(event: MouseEvent): void {
    console.log('dragging');
    event.preventDefault();
    this.dragging = true;

    const handleMouseMove = (moveEvent: MouseEvent) => {
      if (!this.dragging) return;
      this.updateValueFromClientX(moveEvent.clientX);
    };

    const handleMouseUp = () => {
      this.dragging = false;
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseup', handleMouseUp);
    };

    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('mouseup', handleMouseUp);
  }

  private updateValueFromClientX(clientX: number): void {
    const track = this.trackRef.nativeElement;
    const rect = track.getBoundingClientRect();

    const relativeX = clientX - rect.left;
    const clampedX = Math.max(0, Math.min(relativeX, rect.width));

    const percent = clampedX / rect.width;
    const rawValue = this.min + percent * (this.max - this.min);

    const steppedValue = Math.round((rawValue - this.min) / this.step) * this.step + this.min;

    this.value = Math.max(this.min, Math.min(steppedValue, this.max));
    this.cdr.markForCheck();
  }

  onTrackClick(event: MouseEvent) {
    this.updateValueFromClientX(event.clientX);
  }
}
