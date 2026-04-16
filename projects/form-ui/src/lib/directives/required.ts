import { Directive, ElementRef, Renderer2, OnInit } from '@angular/core';

@Directive({
  selector: '[Required]',
})
export class Required implements OnInit {
  constructor(
    private el: ElementRef,
    private renderer: Renderer2,
  ) {}

  ngOnInit(): void {
    const star = this.renderer.createElement('span');
    const text = this.renderer.createText(' *');

    this.renderer.appendChild(star, text);
    this.renderer.setStyle(star, 'color', 'red');
    this.renderer.setStyle(star, 'margin-left', '4px');

    this.renderer.appendChild(this.el.nativeElement, star);
  }
}
