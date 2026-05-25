import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MovieService, Movie } from '../services/movie.service';

@Component({
  selector: 'app-movies',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="container">
      <h2 class="mb-5 text-center fw-bold" style="color: #6a7ab3;">Top 100 Películas</h2>>
      <div class="row row-cols-1 row-cols-md-3 g-4">
        <div class="col" *ngFor="let movie of movies">
          <div class="card h-100 aesthetic-card">
            <img [src]="movie.image"
                 (error)="onImageError($event)"
                 class="card-img-top"
                 [alt]="movie.title"
                 style="height: 300px; object-fit: cover;">
            <div class="card-body">
              <h5 class="card-title">{{ movie.title }}</h5>
              <p class="card-text text-muted small">
                {{ movie.year }}
              </p>
              <!-- ✅ genre como array de badges -->
              <div class="mb-2">
                <span
                  *ngFor="let g of movie.genre"
                  class="badge bg-secondary me-1">
                  {{ g }}
                </span>
              </div>
              <p class="card-text small">{{ movie.description }}</p>
            </div>
          </div>
        </div>
      </div>
      <div *ngIf="error" class="alert alert-danger mt-3">
        Error al cargar las películas. Verificá tu API Key.
      </div>
    </div>
  `,
  styles: [`
    .aesthetic-card {
      border: none;
      border-radius: 24px;
      overflow: hidden;
    }
    .card-title {
      transition: color 0.3s;
    }
    .aesthetic-card:hover .card-title {
      color: #8e9dfb !important;
    }
  `]
})
export class MovieComponent implements OnInit {
  private movieService = inject(MovieService);
  movies: Movie[] = [];
  error = false;

  onImageError(event: Event): void {
    const img = event.target as HTMLImageElement;
    // ✅ evita loop infinito si el fallback también falla
    img.onerror = null;
    img.src = 'data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" width="380" height="562"><rect width="380" height="562" fill="%23cccccc"/><text x="50%25" y="50%25" fill="%23666" font-size="18" text-anchor="middle" dominant-baseline="middle">Sin imagen</text></svg>';
  }

  ngOnInit(): void {
    this.movieService.getTopMovies().subscribe({
      next: (data) => {
        this.movies = data;
        this.error = false;
      },
      error: () => {
        this.error = true;
      }
    });
  }
}