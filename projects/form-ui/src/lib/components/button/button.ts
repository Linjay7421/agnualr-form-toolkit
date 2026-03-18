import { AfterContentInit, Component, ContentChild, HostBinding, input } from '@angular/core';
import { SuffixIcon } from '../../directives/suffix-icon';
import { PrefixIcon } from '../../directives/prefix-icon';

@Component({
  selector: '[lib-button]',
  imports: [],
  templateUrl: './button.html',
  styleUrl: './button.scss',
})
export class ButtonComponent implements AfterContentInit {
  @ContentChild(SuffixIcon) suffixIcon?: SuffixIcon;
  @ContentChild(PrefixIcon) prefixIcon?: PrefixIcon;

  justify = input<'center' | 'start' | 'space-between'>('center');

  hasPrefix = false;
  hasSuffix = false;

  @HostBinding('style.justify-content')
  get justifyContent(): string {
    return this.justify();
  }

  ngAfterContentInit(): void {
    this.hasPrefix = !!this.prefixIcon;
    this.hasSuffix = !!this.suffixIcon;
  }
}
