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
      'Color Change': 'colorchange',

      // Facilities
      'Wall Graphics': 'wallgraphics',
      'Barricade Graphics': 'barricade',
      'Window Film': 'windowfilm',
      'Window Graphics': 'windowgraphics',
      'Floor Graphics': 'floor',
      'Dimensional Lettering': 'dimensional',

      // Signs
      'Led Retrofit': 'led-retrofit',
      'Sign Repair': 'sign-repair',
      'Channel Letters': 'channel-letters',
      '3D Acrylic Letters': '3d-acrylic-letters',
      '3D Signs': '3d-signs',
      'ADA Signs': 'ada',
      'Lightbox - Cabinet Signs': 'lightbox-cabinet-signs'
    };

    return mapping[sub] || 'fleet';
  }
}
