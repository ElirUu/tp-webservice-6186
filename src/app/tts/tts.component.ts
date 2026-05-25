import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { TtsService } from '../services/tts.service';

@Component({
  selector: 'app-tts',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <div class="container">
      <h2 class="mb-5 text-center fw-bold" style="color: #6a7ab3;">Text to Speech</h2>
      <div class="row justify-content-center">
        <div class="col-md-6 col-lg-5">
          <div class="card shadow-sm p-4 aesthetic-card">
            <div class="mb-3">
              <label class="form-label">Texto a convertir</label>
              <textarea class="form-control" rows="4" [(ngModel)]="text" placeholder="Escribe algo aquí..."></textarea>
            </div>
            <div class="mb-3">
              <label class="form-label">Voz</label>
              <select class="form-select" [(ngModel)]="voice">
                <option value="alloy">Alloy</option>
                <option value="echo">Echo</option>
                <option value="fable">Fable</option>
                <option value="onyx">Onyx</option>
                <option value="nova">Nova</option>
              </select>
            </div>
            <button class="btn btn-pastel btn-primary-pastel w-100 mb-4" (click)="generateAudio()" [disabled]="!text || loading">
              <span *ngIf="loading" class="spinner-border spinner-border-sm me-2"></span>
              {{ loading ? 'Generando...' : 'Convertir a Audio' }}
            </button>
            <div class="text-center" *ngIf="audioUrl">
              <h6>Resultado:</h6>
              <audio controls class="w-100 mt-2" [src]="audioUrl"></audio>
            </div>
            <div *ngIf="error" class="alert alert-danger mt-3">
              Error al generar el audio.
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
export class TtsComponent implements OnInit {
  private ttsService = inject(TtsService);
  text: string = '';
  voice: string = 'alloy';
  audioUrl: string | null = null;
  loading = false;
  error = false;

  ngOnInit(): void {}

  generateAudio(): void {
    this.loading = true;
    this.error = false;
    this.audioUrl = null;

    this.ttsService.generateAudio(this.text, this.voice).subscribe({
      next: (blob) => {
        this.audioUrl = URL.createObjectURL(blob);
        this.loading = false;
      },
      error: () => {
        this.error = true;
        this.loading = false;
      }
    });
  }
}
