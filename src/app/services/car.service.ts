import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, of } from 'rxjs';
import { map, tap } from 'rxjs/operators';

export interface Brand {
  id: string;
  name: string;
  logo: string;
}

export interface Model {
  id: string;
  name: string;
  year: string;
  fuel_type: string;
  transmission: string;
  drive: string;
  cylinders: string;
  city_mpg: string;
  highway_mpg: string;
  engine_displacement: string;
  vehicle_class: string;
}

const MARCAS: Brand[] = [
  { id: 'Toyota',       name: 'Toyota',        logo: 'https://upload.wikimedia.org/wikipedia/commons/thumb/9/9d/Toyota_carlogo.svg/100px-Toyota_carlogo.svg.png' },
  { id: 'Ford',         name: 'Ford',           logo: 'https://upload.wikimedia.org/wikipedia/commons/thumb/3/3e/Ford_logo_flat.svg/100px-Ford_logo_flat.svg.png' },
  { id: 'Chevrolet',    name: 'Chevrolet',      logo: 'https://upload.wikimedia.org/wikipedia/commons/thumb/1/1f/Chevrolet_Gold_Bowtie_logo.svg/100px-Chevrolet_Gold_Bowtie_logo.svg.png' },
  { id: 'Honda',        name: 'Honda',          logo: 'https://upload.wikimedia.org/wikipedia/commons/thumb/3/38/Honda.svg/100px-Honda.svg.png' },
  { id: 'BMW',          name: 'BMW',            logo: 'https://upload.wikimedia.org/wikipedia/commons/thumb/4/44/BMW.svg/100px-BMW.svg.png' },
  { id: 'Mercedes-Benz',name: 'Mercedes-Benz',  logo: 'https://upload.wikimedia.org/wikipedia/commons/thumb/9/90/Mercedes-Logo.svg/100px-Mercedes-Logo.svg.png' },
  { id: 'Volkswagen',   name: 'Volkswagen',     logo: 'https://upload.wikimedia.org/wikipedia/commons/thumb/6/6d/Volkswagen_logo_2019.svg/100px-Volkswagen_logo_2019.svg.png' },
  { id: 'Audi',         name: 'Audi',           logo: 'https://upload.wikimedia.org/wikipedia/commons/thumb/9/92/Audi-Logo_2016.svg/100px-Audi-Logo_2016.svg.png' },
  { id: 'Nissan',       name: 'Nissan',         logo: 'https://upload.wikimedia.org/wikipedia/commons/thumb/8/8f/Nissan_2020_logo.svg/100px-Nissan_2020_logo.svg.png' },
  { id: 'Hyundai',      name: 'Hyundai',        logo: 'https://upload.wikimedia.org/wikipedia/commons/thumb/0/0f/Hyundai_Motor_Company_logo.svg/100px-Hyundai_Motor_Company_logo.svg.png' },
  { id: 'Porsche',      name: 'Porsche',        logo: 'https://upload.wikimedia.org/wikipedia/de/thumb/5/5c/Porsche_Logo.svg/100px-Porsche_Logo.svg.png' },
  { id: 'Tesla',        name: 'Tesla',          logo: 'https://upload.wikimedia.org/wikipedia/commons/thumb/b/bb/Tesla_T_symbol.svg/100px-Tesla_T_symbol.svg.png' },
  { id: 'Jeep',         name: 'Jeep',           logo: 'https://upload.wikimedia.org/wikipedia/commons/thumb/8/80/Jeep_logo.svg/100px-Jeep_logo.svg.png' },
  { id: 'Dodge',        name: 'Dodge',          logo: 'https://upload.wikimedia.org/wikipedia/commons/thumb/4/4c/Dodge_logo.svg/100px-Dodge_logo.svg.png' },
];

@Injectable({ providedIn: 'root' })
export class CarService {
  private modelsCache: { [brandId: string]: Model[] } = {};

  constructor(private http: HttpClient) {}

  getBrands(): Observable<Brand[]> {
    return of(MARCAS);
  }

  getModelsByBrand(brandId: string): Observable<Model[]> {
    if (this.modelsCache[brandId]) {
      return of(this.modelsCache[brandId]);
    }
    const url = `https://vpic.nhtsa.dot.gov/api/vehicles/getmodelsformake/${brandId}?format=json`;
    return this.http.get<any>(url).pipe(
      map(response => response.Results.map((car: any) => ({
        id: car.Model_ID?.toString() ?? '',
        name: car.Model_Name ?? '—',
        year: '—',
        fuel_type: '—',
        transmission: '—',
        drive: '—',
        cylinders: '—',
        city_mpg: '—',
        highway_mpg: '—',
        engine_displacement: '—',
        vehicle_class: '—',
      }))),
      tap(data => this.modelsCache[brandId] = data)
    );
  }
}