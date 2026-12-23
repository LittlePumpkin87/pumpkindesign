import { Component, input, ChangeDetectionStrategy } from '@angular/core';
import { FooterItem } from '../../../interfaces/organism.interface';
import { LinkComponent } from 'pumpkin-library';

@Component({
  selector: 'lpd-footer',
  imports: [LinkComponent],
  templateUrl: './footer.html',
  changeDetection: ChangeDetectionStrategy.Eager,
  styleUrl: './footer.scss',
})
export class Footer {
  item = input<FooterItem>();
}
