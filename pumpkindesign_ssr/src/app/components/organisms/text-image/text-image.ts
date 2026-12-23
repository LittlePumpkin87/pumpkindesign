import { Component, input, ChangeDetectionStrategy } from '@angular/core';
import { TextImageItem } from '../../../interfaces/organism.interface';
import { CommonModule } from '@angular/common';
import { LinkComponent } from 'pumpkin-library';

@Component({
  selector: 'lpd-text-image',
  imports: [LinkComponent, CommonModule],
  templateUrl: './text-image.html',
  changeDetection: ChangeDetectionStrategy.Eager,
  styleUrl: './text-image.scss',
})
export class TextImage {
  item = input<TextImageItem>();
}
