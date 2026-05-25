import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { environment } from '../../environments/environment';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class TtsService {
  private apiUrl = 'https://open-ai-text-to-speech1.p.rapidapi.com/';

  constructor(private http: HttpClient) {}

  private getHeaders() {
    return new HttpHeaders({
      'x-rapidapi-key': environment.apiKeys.rapidApiKey,
      'x-rapidapi-host': 'open-ai-text-to-speech1.p.rapidapi.com', // ✅ corregido
      'Content-Type': 'application/json'
    });
  }

  generateAudio(text: string, voice: string = 'alloy'): Observable<Blob> {
    console.log('Llamando a TTS API: ' + this.apiUrl);
    return this.http.post(this.apiUrl, { model: 'tts-1', input: text, voice }, {
      headers: this.getHeaders(),
      responseType: 'blob'
    });
  }
}