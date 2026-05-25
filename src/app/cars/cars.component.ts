import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { CarService, Brand, Model } from '../services/car.service';

@Component({
  selector: 'app-cars',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="container py-4">
      <h2 class="text-center fw-bold mb-1" style="color: #4a5568;">Card Maker</h2>
      <p class="text-center text-muted mb-4">Seleccioná una marca para ver sus modelos</p>

      <div class="row row-cols-2 row-cols-md-4 row-cols-lg-7 g-3">
        <div class="col" *ngFor="let brand of brands">
          <div class="brand-card text-center p-3 rounded-3 shadow-sm h-100"
               (click)="showModels(brand)"
               [class.active]="selectedBrand?.id === brand.id"
               style="cursor:pointer; transition: all 0.2s; background: white; border: 2px solid #e2e8f0;">
            <div style="width:48px;height:48px;border-radius:50%;
                        background:linear-gradient(135deg,#667eea,#764ba2);
                        display:flex;align-items:center;justify-content:center;margin:0 auto;">
              <span style="color:white;font-weight:bold;font-size:18px;">{{ brand.name.charAt(0) }}</span>
            </div>
            <p class="mt-2 mb-0 fw-semibold small" style="color: #4a5568;">{{ brand.name }}</p>
          </div>
        </div>
      </div>

      <!-- Modal -->
      <div class="modal fade" id="modelsModal" tabindex="-1" aria-hidden="true">
        <div class="modal-dialog modal-xl modal-dialog-scrollable">
          <div class="modal-content">

            <div class="modal-header text-white" style="background: linear-gradient(135deg, #667eea, #764ba2);">
              <div class="d-flex align-items-center gap-3">
                <div style="width:40px;height:40px;border-radius:50%;background:rgba(255,255,255,0.2);
                            display:flex;align-items:center;justify-content:center;">
                  <span style="color:white;font-weight:bold;font-size:18px;">{{ selectedBrand?.name?.charAt(0) }}</span>
                </div>
                <div>
                  <h5 class="modal-title mb-0 fw-bold">{{ selectedBrand?.name }}</h5>
                  <small class="opacity-75">{{ models.length }} modelos encontrados</small>
                </div>
              </div>
              <button type="button" class="btn-close btn-close-white" data-bs-dismiss="modal"></button>
            </div>

            <div class="modal-body p-4" style="background: #f8fafc;">

              <div *ngIf="loadingModels" class="text-center py-5">
                <div class="spinner-border text-primary" style="width:3rem;height:3rem;" role="status"></div>
                <p class="mt-3 text-muted">Cargando modelos de {{ selectedBrand?.name }}...</p>
              </div>

              <div *ngIf="!loadingModels && models.length === 0" class="text-center py-5">
                <p class="text-muted">No se encontraron modelos.</p>
              </div>

              <div class="row row-cols-1 row-cols-md-2 row-cols-lg-3 g-3"
                   *ngIf="!loadingModels && models.length > 0">
                <div class="col" *ngFor="let model of models">
                  <div class="card h-100 shadow-sm border-0">
                    <div class="card-header fw-bold text-white text-capitalize"
                         style="background: linear-gradient(135deg, #667eea, #764ba2);">
                      {{ model.name }}
                      <span class="badge bg-white text-dark ms-2">{{ model.year }}</span>
                    </div>
                    <div class="card-body">
                      <div class="row g-2 text-center">

                        <div class="col-6">
                          <div class="p-2 rounded-2" style="background:#f0f4ff;">
                            <div class="small text-muted">Combustible</div>
                            <div class="fw-semibold text-capitalize small">{{ model.fuel_type }}</div>
                          </div>
                        </div>

                        <div class="col-6">
                          <div class="p-2 rounded-2" style="background:#f0fff4;">
                            <div class="small text-muted">Transmisión</div>
                            <div class="fw-semibold small">{{ model.transmission }}</div>
                          </div>
                        </div>

                        <div class="col-6">
                          <div class="p-2 rounded-2" style="background:#fff7ed;">
                            <div class="small text-muted">Tracción</div>
                            <div class="fw-semibold small">{{ model.drive }}</div>
                          </div>
                        </div>

                        <div class="col-6">
                          <div class="p-2 rounded-2" style="background:#fdf4ff;">
                            <div class="small text-muted">Cilindros</div>
                            <div class="fw-semibold small">{{ model.cylinders }}</div>
                          </div>
                        </div>

                        <div class="col-6">
                          <div class="p-2 rounded-2" style="background:#fff1f2;">
                            <div class="small text-muted">Ciudad (mpg)</div>
                            <div class="fw-semibold small">{{ model.city_mpg }}</div>
                          </div>
                        </div>

                        <div class="col-6">
                          <div class="p-2 rounded-2" style="background:#f0fdfa;">
                            <div class="small text-muted">Ruta (mpg)</div>
                            <div class="fw-semibold small">{{ model.highway_mpg }}</div>
                          </div>
                        </div>

                        <div class="col-12">
                          <div class="p-2 rounded-2" style="background:#fafafa; border: 1px solid #e2e8f0;">
                            <div class="small text-muted">Categoría</div>
                            <div class="fw-semibold small text-capitalize">{{ model.vehicle_class }}</div>
                          </div>
                        </div>

                      </div>
                    </div>
                  </div>
                </div>
              </div>

            </div>

            <div class="modal-footer" style="background:#f8fafc;">
              <button type="button" class="btn btn-secondary" data-bs-dismiss="modal">Cerrar</button>
            </div>

          </div>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .brand-card:hover {
      transform: translateY(-4px);
      border-color: #667eea !important;
      box-shadow: 0 8px 20px rgba(102,126,234,0.2) !important;
    }
    .brand-card.active {
      border-color: #764ba2 !important;
      background: #f5f0ff !important;
    }
  `]
})
export class CarComponent implements OnInit {
  private carService = inject(CarService);
  brands: Brand[] = [];
  models: Model[] = [];
  selectedBrand: Brand | null = null;
  loadingModels = false;

  ngOnInit(): void {
    this.carService.getBrands().subscribe({
      next: (data) => this.brands = data,
      error: () => console.error('Error fetching brands')
    });
  }

  showModels(brand: Brand): void {
    this.selectedBrand = brand;
    this.models = [];
    this.loadingModels = true;

    // ✅ Abrimos el modal INMEDIATAMENTE para mostrar el spinner de carga
    setTimeout(() => {
      const modalEl = document.getElementById('modelsModal');
      if (modalEl && (window as any).bootstrap) {
        const modal = new (window as any).bootstrap.Modal(modalEl);
        modal.show();
      }
    }, 0);

    this.carService.getModelsByBrand(brand.id).subscribe({
      next: (data) => {
        this.models = data;
        this.loadingModels = false;
      },
      error: () => {
        this.loadingModels = false;
        console.error('Error fetching models');
      }
    });
  }
}