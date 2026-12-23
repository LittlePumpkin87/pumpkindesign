import { Component, input, ChangeDetectionStrategy } from '@angular/core';
import { FooterItem } from '../../../interfaces/organism.interface';
import { LinkComponent } from '../../molecules/link/link.component';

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
