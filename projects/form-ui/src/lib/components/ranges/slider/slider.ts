import { JsonPipe } from '@angular/common';
import {
  ChangeDetectorRef,
  Component,
  ElementRef,
  forwardRef,
  OnChanges,
  SimpleChanges,
  ViewChild,
} from '@angular/core';
import { ControlValueAccessor, NG_VALUE_ACCESSOR } from '@angular/forms';

@Component({
  selector: 'lib-slider',
  imports: [JsonPipe],
  templateUrl: './slider.html',
  styleUrl: './slider.scss',
  providers: [
    {
      provide: NG_VALUE_ACCESSOR,
      useExisting: forwardRef(() => Slider),
      multi: true,
    },
  ],
})
export class Slider implements OnChanges, ControlValueAccessor {
  @ViewChild('track', { static: true }) trackRef!: ElementRef<HTMLElement>;
  prefix = '';
  suffix = '';
  min = 0;
  max = 100;
  step = 5;
  value = 0;
  ticks: number[] = [];
  tickCount = 5;
  niceTicks = true;

  disabled = false;

  private onChange: (value: number) => void = () => {};
  private onTouched: () => void = () => {};

  constructor(private cdr: ChangeDetectorRef) {
    this.rebuildTicks();
  }

  // ControlValueAccessor
  writeValue(value: number): void {
    if (value !== null && value !== undefined) {
      this.value = Math.max(this.min, Math.min(value, this.max));
      this.cdr.markForCheck();
    }
  }

  registerOnChange(fn: (value: number) => void): void {
    this.onChange = fn;
  }

  registerOnTouched(fn: () => void): void {
    this.onTouched = fn;
  }

  setDisabledState(isDisabled: boolean): void {
    this.disabled = isDisabled;
    this.cdr.markForCheck();
  }

  private dragging = false;

  get percent(): number {
    return ((this.value - this.min) / (this.max - this.min)) * 100;
  }

  ngOnChanges(changes: SimpleChanges): void {
    if (changes['min'] || changes['max'] || changes['tickCount'] || changes['niceTicks']) {
      this.rebuildTicks();
    }
  }

  private rebuildTicks(): void {
    this.ticks = this.niceTicks
      ? this.generateNiceTicks(this.tickCount)
      : this.generateFallbackTicks(this.tickCount);
  }

  onThumbMouseDown(event: MouseEvent): void {
    if (this.disabled) return;
    event.preventDefault();
    this.dragging = true;
    this.onTouched();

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
    this.onChange(this.value);
    this.cdr.markForCheck();
  }

  onTrackClick(event: MouseEvent) {
    if (this.disabled) return;
    this.onTouched();
    this.updateValueFromClientX(event.clientX);
  }

  generateTicks(count: number): number[] {
    const step = (this.max - this.min) / (count - 1);
    return Array.from({ length: count }, (_, i) => Math.round(this.min + step * i));
  }

  private getNiceStep(step: number): number {
    const magnitude = Math.pow(10, Math.floor(Math.log10(step)));
    const residual = step / magnitude;

    if (residual >= 5) return 5 * magnitude;
    if (residual >= 2) return 2 * magnitude;
    return 1 * magnitude;
  }

  getTickPercent(value: number): number {
    return ((value - this.min) / (this.max - this.min)) * 100;
  }

  generateNiceTicks(count: number): number[] {
    const range = this.max - this.min;

    if (range <= 0) return [this.min];

    const roughStep = range / (count - 1);
    const niceStep = this.getNiceStep(roughStep);

    const niceMin = Math.ceil(this.min / niceStep) * niceStep;
    const niceMax = Math.floor(this.max / niceStep) * niceStep;

    const ticks: number[] = [];

    for (let v = niceMin; v <= niceMax; v += niceStep) {
      ticks.push(v);
    }

    // ensure always 5 ticks (fallback if not enough)
    if (ticks.length < count) {
      return this.generateFallbackTicks(count);
    }

    return ticks;
  }
  generateFallbackTicks(count: number): number[] {
    const step = (this.max - this.min) / (count - 1);
    return Array.from({ length: count }, (_, i) => Math.round(this.min + step * i));
  }
}
