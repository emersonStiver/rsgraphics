import { Injectable, signal } from '@angular/core';
import { Subject } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class QuoteService {
  activeSubcategory = signal<string | null>(null);
  openModal$ = new Subject<void>();
  
  triggerModal() {
    this.openModal$.next();
  }

  getServiceId(sub: string | null): string | null {
    if (!sub) return null;
    
    // Mapping from portfolio subcategory to service detail ID
    const mapping: { [key: string]: string } = {
      // Vehicles
      'Fleet Wraps': 'fleet',
      'Food Trucks': 'foodtruck',
      'Vans & Cargo': 'vans',
      'Trailers': 'trailers',
      'Box Trucks': 'boxtruck',
      'Car Lettering': 'lettering',
      'Color Change Wraps': 'colorchange',

      // Facilities
      'Wall Graphics': 'wallgraphics',
      'Barricade Graphics': 'barricade',
      'Window Film': 'windowfilm',
      'Window Graphics': 'windowgraphics',
      'Floor Graphics': 'floor',
      'Dimensional Lettering': 'dimensional',
      'ADA Signs': 'ada',
      'Site Surveys': 'survey',

      // Signs
      'Led Retrofit': 'illuminated',
      'Sign Repair': 'illuminated',
      'Channel Letters': 'illuminated',
      '3D Acrylic Letters': 'illuminated',
      '3D Signs': 'illuminated',
      'LED Signs': 'illuminated',
      'Lightbox - Cabinet Signs': 'illuminated'
    };

    return mapping[sub] || 'fleet';
  }
}
