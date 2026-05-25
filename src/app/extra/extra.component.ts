import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { QrService } from '../services/qr.service';

@Component({
  selector: 'app-extra',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <div class="container">
      <h2 class="mb-5 text-center fw-bold" style="color: #6a7ab3;">Generador de Código QR</h2>
      <div class="row justify-content-center">
        <div class="col-md-6 col-lg-5">
          <div class="card shadow-sm p-4 text-center aesthetic-card">
            <div class="mb-3 text-start">
              <label class="form-label text-muted">Texto o URL para el QR</label>
              <input type="text" class="form-control rounded-3" [(ngModel)]="text" placeholder="https://google.com">
            </div>
            <button class="btn btn-pastel btn-primary-pastel w-100 mb-4" (click)="generateQr()" [disabled]="!text">
              Generar QR
            </button>
            <div *ngIf="qrUrl" class="mt-3">
              <img [src]="qrUrl" class="img-fluid border rounded-4 p-2 bg-white shadow-sm" alt="QR Code">
              <div class="mt-3">
                <a [href]="qrUrl" target="_blank" class="btn btn-link btn-sm text-decoration-none" style="color: #8e9dfb;">Descargar Imagen</a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .aesthetic-card { border-radius: 24px; }
  `]
})
export class ExtraComponent implements OnInit {
  private qrService = inject(QrService);
  text: string = '';
  qrUrl: string | null = null;

  ngOnInit(): void {}

  generateQr(): void {
    this.qrService.generateQrCode(this.text).subscribe({
      next: (res) => {
        this.qrUrl = res.url;
      }
    });
  }
}
