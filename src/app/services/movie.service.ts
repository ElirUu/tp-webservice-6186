import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { environment } from '../../environments/environment';
import { Observable } from 'rxjs';

export interface Movie {
  title: string;
  description: string;
  image: string;
  year: string;
  genre: string[];
}

@Injectable({
  providedIn: 'root'
})
export class MovieService {
  private apiUrl = 'https://imdb-top-100-movies.p.rapidapi.com/';

  constructor(private http: HttpClient) {}

  getTopMovies(): Observable<Movie[]> {
    console.log('Llamando a Movie API: ' + this.apiUrl);
    const headers = new HttpHeaders({
      'x-rapidapi-key': environment.apiKeys.rapidApiKey,
      'x-rapidapi-host': 'imdb-top-100-movies.p.rapidapi.com'
    });
    return this.http.get<Movie[]>(this.apiUrl, { headers });
  }
}