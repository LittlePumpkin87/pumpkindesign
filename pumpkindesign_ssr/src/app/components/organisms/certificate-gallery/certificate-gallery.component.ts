import { Component, input, ChangeDetectionStrategy } from '@angular/core';

@Component({
  selector: 'lpd-certificate-gallery',
  imports: [],
  templateUrl: './certificate-gallery.component.html',
  changeDetection: ChangeDetectionStrategy.Eager,
  styleUrl: './certificate-gallery.component.scss',
})
export class CertificateGalleryComponent {
  certificate = input<any>(); // TODO change any to Certificate interface
}
