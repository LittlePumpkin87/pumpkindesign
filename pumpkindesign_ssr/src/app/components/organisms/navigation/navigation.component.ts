import { Component, inject, input, ChangeDetectionStrategy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, RouterModule } from '@angular/router';
import { LinkComponent } from '../../molecules/link/link.component';
import { HeaderData, NavigationItem } from '../../../interfaces/atom.interface';

@Component({
  selector: 'lpd-navigation',
  imports: [CommonModule, RouterModule, LinkComponent],
  templateUrl: './navigation.component.html',
  changeDetection: ChangeDetectionStrategy.Eager,
  styleUrl: './navigation.component.scss',
})
export class NavigationComponent {
  items = input<NavigationItem[]>([]);
  logoData = input<{ item: HeaderData } | undefined>();
  private readonly router = inject(Router);

  isActive: boolean = false;
  toggleMenu(): void {
    this.isActive = !this.isActive;
  }
}
