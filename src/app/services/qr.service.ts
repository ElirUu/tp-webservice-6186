import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class QrService {
  private apiUrl = 'https://api.qrserver.com/v1/create-qr-code';

  constructor(private http: HttpClient) {}

  generateQrCode(text: string, size: string = '200x200'): Observable<any> {
    // This API typically returns an image directly, but we can also call it via params
    // For a simple implementation, we can just return the URL to the image.
    return new Observable(observer => {
      const url = `${this.apiUrl}?data=${encodeURIComponent(text)}&size=${size}`;
      observer.next({ url });
      observer.complete();
    });
  }
}
