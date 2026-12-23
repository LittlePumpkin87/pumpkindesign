import { Component, input, ChangeDetectionStrategy } from '@angular/core';
import { IconComponent } from 'pumpkin-library';
@Component({
  selector: 'lpd-errorpage',
  imports: [IconComponent],
  templateUrl: './errorpage.html',
  changeDetection: ChangeDetectionStrategy.Eager,
  styleUrl: './errorpage.scss',
})
export class Errorpage {
  error = input<number | null>();
}
