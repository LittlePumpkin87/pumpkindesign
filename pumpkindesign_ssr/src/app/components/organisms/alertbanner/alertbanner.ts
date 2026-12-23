import { Component, input, ChangeDetectionStrategy } from '@angular/core';
import { AlertItem } from '../../../interfaces/organism.interface';
import { CommonModule } from '@angular/common';
import { IconComponent, LinkComponent } from 'pumpkin-library';

@Component({
  selector: 'lpd-alertbanner',
  imports: [IconComponent, CommonModule, LinkComponent],
  templateUrl: './alertbanner.html',
  changeDetection: ChangeDetectionStrategy.Eager,
  styleUrl: './alertbanner.scss',
})
export class Alertbanner {
  item = input<AlertItem>();
  isVisible: boolean = true;

  close() {
    this.isVisible = false;
  }
}
