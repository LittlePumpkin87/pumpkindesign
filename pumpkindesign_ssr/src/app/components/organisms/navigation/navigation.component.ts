import { Component, inject, input, ChangeDetectionStrategy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, RouterModule } from '@angular/router';
import { CTA, LinkComponent } from 'pumpkin-library';
import { HeaderData } from '../../../interfaces/atom.interface';

@Component({
  selector: 'lpd-navigation',
  imports: [CommonModule, RouterModule, LinkComponent],
  templateUrl: './navigation.component.html',
  changeDetection: ChangeDetectionStrategy.Eager,
  styleUrl: './navigation.component.scss',
})
export class NavigationComponent {
  items = input<CTA[]>([]);
  logoData = input<{ item: HeaderData } | undefined>();
  private readonly router = inject(Router);

  isActive: boolean = false;
  toggleMenu(): void {
    this.isActive = !this.isActive;
  }
}
