import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { environment } from '../../environments/environment';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';

export interface CurrencyCode {
  code: string;
  name: string;
}

export interface ConversionResult {
  result: number;
  conversion_rate: number;
}

@Injectable({
  providedIn: 'root'
})
export class CurrencyService {
  private apiUrl = 'https://api.apilayer.com/currency_data';

  constructor(private http: HttpClient) {}

  private getHeaders() {
    return new HttpHeaders({
      'apikey': environment.apiKeys.apilayerKey
    });
  }

  getCurrencyCodes(): Observable<CurrencyCode[]> {
    const url = `${this.apiUrl}/list`;
    console.log('Llamando a Currency API (Codes): ' + url);
    return this.http.get<any>(url, { headers: this.getHeaders() }).pipe(
      map(response => Object.entries(response.currencies).map(([code, name]) => ({
        code,
        name: name as string
      })))
    );
  }

  convert(from: string, to: string, amount: number): Observable<ConversionResult> {
    const url = `${this.apiUrl}/convert?from=${from}&to=${to}&amount=${amount}`;
    console.log('Llamando a Currency API (Convert): ' + url);
    return this.http.get<any>(url, { headers: this.getHeaders() }).pipe(
      map(response => ({
        result: response.result,
        conversion_rate: response.info?.quote ?? 0
      }))
    );
  }
}