import { Component, input, ChangeDetectionStrategy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { IconComponent } from '../../atoms/icon/icon.component';
import { RouterModule } from '@angular/router';
import { CTA } from '../../../interfaces/atom.interface';

@Component({
  selector: 'lpd-link',
  imports: [CommonModule, IconComponent, RouterModule],
  templateUrl: './link.component.html',
  changeDetection: ChangeDetectionStrategy.Eager,
  styleUrls: ['./link.component.scss'],
})
export class LinkComponent {
  item = input<CTA>();
}
