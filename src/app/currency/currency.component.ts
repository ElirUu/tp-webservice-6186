import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { CurrencyService, CurrencyCode } from '../services/currency.service';

@Component({
  selector: 'app-currency',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <div class="container">
      <h2 class="mb-5 text-center fw-bold" style="color: #6a7ab3;">Conversor de Moneda</h2>
      <div class="row justify-content-center">
        <div class="col-md-6 col-lg-5">
          <div class="card shadow-sm p-4 aesthetic-card">
            <div class="mb-3">
              <label class="form-label text-muted">Monto</label>
              <input type="number" class="form-control rounded-3" [ngModel]="amount" (ngModelChange)="amount = +$event" placeholder="0.00">
            </div>
            <div class="row mb-3">
              <div class="col">
                <label class="form-label text-muted">Desde</label>
                <select class="form-select rounded-3" [(ngModel)]="fromCurrency">
                  <option *ngFor="let code of currencies" [value]="code.code">{{ code.code }} - {{ code.name }}</option>
                </select>
              </div>
              <div class="col">
                <label class="form-label text-muted">Hacia</label>
                <select class="form-select rounded-3" [(ngModel)]="toCurrency">
                  <option *ngFor="let code of currencies" [value]="code.code">{{ code.code }} - {{ code.name }}</option>
                </select>
              </div>
            </div>
            <button class="btn btn-pastel btn-primary-pastel w-100 mb-3" (click)="convert()" [disabled]="!amount || !fromCurrency || !toCurrency">
              Convertir
            </button>
            <div *ngIf="result !== null" class="text-center p-3 bg-light rounded-4 border-0">
              <h4 class="mb-0 fw-bold" style="color: #8e9dfb;">{{ amount }} {{ fromCurrency }} = {{ result | number:'1.2-2' }} {{ toCurrency }}</h4>
              <small class="text-muted">Tasa: {{ rate | number:'1.4-4' }}</small>
            </div>
            <div *ngIf="error" class="alert alert-danger mt-3 rounded-4 border-0 shadow-sm text-center">
              Error al realizar la conversión.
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
export class CurrencyComponent implements OnInit {
  private currencyService = inject(CurrencyService);
  currencies: CurrencyCode[] = [];
  amount: number | null = null;
  fromCurrency: string = 'USD';
  toCurrency: string = 'ARS';
  result: number | null = null;
  rate: number | null = null;
  error = false;

  ngOnInit(): void {
    this.currencyService.getCurrencyCodes().subscribe({
      next: (data) => this.currencies = data,
      error: () => console.error('Error fetching codes')
    });
  }

  convert(): void {
    if (this.amount === null) return;
    this.error = false;
    this.currencyService.convert(this.fromCurrency, this.toCurrency, this.amount).subscribe({
      next: (data) => {
        this.result = data.result;
        this.rate = data.conversion_rate;
      },
      error: () => this.error = true
    });
  }
}