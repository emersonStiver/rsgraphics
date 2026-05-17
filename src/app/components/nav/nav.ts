import { Component, inject, signal, HostListener } from '@angular/core';
import { RouterLink, RouterLinkActive, Router } from '@angular/router';
import { QuoteService } from '../../services/quote.service';

export interface ServicePreview {
  name: string;
  serviceId: string;          // matches data.json service id
  image: string;              // card image from portfolio-data.json
  client: string;
  sub: string;
}

export interface CategoryMenu {
  id: string;
  num: string;
  label: string;
  accentColor: string;
  services: ServicePreview[];
}

@Component({
  selector: 'app-nav',
  imports: [RouterLink, RouterLinkActive],
  templateUrl: './nav.html',
  styleUrl: './nav.css',
})
export class Nav {
  public quoteService = inject(QuoteService);
  private router = inject(Router);

  isMenuOpen = signal(false);
  isMobileNavOpen = signal(false);
  private closeTimer: any;

  // ─── Mega-menu data ─────────────────────────────────────────────────────────
  categories: CategoryMenu[] = [
    {
      id: 'vehicles',
      num: '01',
      label: 'Vehicles',
      accentColor: '#F5C500',
      services: [
        {
          name: 'Fleet Wraps',
          serviceId: 'fleet',
          image: '/portafolio/vehicles/arora/IMG_7248.webp',
          client: 'Arora Remodeling',
          sub: 'Fleet Wraps',
        },
        {
          name: 'Food Trucks',
          serviceId: 'foodtruck',
          image: '/portafolio/vehicles/sazonmama/IMG_5718.webp',
          client: 'El Sazón de Mamá',
          sub: 'Food Trucks',
        },
        {
          name: 'Vans & Cargo',
          serviceId: 'vans',
          image: '/portafolio/vehicles/wildly-native/after.webp',
          client: 'Wildly Native Flower Farm',
          sub: 'Vans & Cargo',
        },
        {
          name: 'Trailers',
          serviceId: 'trailers',
          image: '/portafolio/vehicles/foodTrailer/IMG_2056.webp',
          client: 'The Big Cheese',
          sub: 'Trailers',
        },
        {
          name: 'Box Trucks',
          serviceId: 'boxtruck',
          image: '/portafolio/vehicles/veggiesTruck/IMG_5467.webp',
          client: 'FreshPoint',
          sub: 'Box Trucks',
        },
        {
          name: 'Car Lettering',
          serviceId: 'lettering',
          image: '/portafolio/vehicles/lettering/IMG_4268.webp',
          client: 'A1 Construction',
          sub: 'Car Lettering',
        },
        {
          name: 'Color Change Wraps',
          serviceId: 'colorchange',
          image: '/portafolio/vehicles/blackford/IMG_3096.webp',
          client: 'Private Customer',
          sub: 'Color Change Wraps',
        },
      ],
    },
    {
      id: 'facilities',
      num: '02',
      label: 'Facilities',
      accentColor: '#00B4FF',
      services: [
        {
          name: 'Wall Graphics',
          serviceId: 'wallgraphics',
          image: '/portafolio/facilities/couponBooth/IMG_2702.webp',
          client: 'Six Flags America',
          sub: 'Wall Graphics',
        },
        {
          name: 'Barricade Graphics',
          serviceId: 'barricade',
          image: '/portafolio/facilities/mallwall/IMG_8033.webp',
          client: 'Dulles Town Center',
          sub: 'Barricade Graphics',
        },
        {
          name: 'Window Film',
          serviceId: 'windowfilm',
          image: '/portafolio/facilities/olalla/IMG_3637.webp',
          client: 'Ooh La La Bakery',
          sub: 'Window Film',
        },
        {
          name: 'Window Graphics',
          serviceId: 'windowgraphics',
          image: '/portafolio/facilities/olalla/IMG_3639.webp',
          client: 'Ooh La La Bakery',
          sub: 'Window Graphics',
        },
        {
          name: 'Floor Graphics',
          serviceId: 'floor',
          image: '/portafolio/facilities/couponBooth/IMG_2700.webp',
          client: 'Six Flags America',
          sub: 'Floor Graphics',
        },
        {
          name: 'Dimensional Lettering',
          serviceId: 'dimensional',
          image: '/portafolio/facilities/mallwall/IMG_8031.webp',
          client: 'Dulles Town Center',
          sub: 'Dimensional Lettering',
        },
        {
          name: 'Decals',
          serviceId: 'decals',
          image: '/portafolio/facilities/couponBooth/IMG_2698.webp',
          client: 'Six Flags',
          sub: 'Decals',
        },
        {
          name: 'ADA Signs',
          serviceId: 'ada',
          image: '/portafolio/facilities/mallwall/IMG_8034.webp',
          client: 'Dulles Town Center',
          sub: 'ADA Signs',
        },
        {
          name: 'Site Surveys',
          serviceId: 'survey',
          image: '/portafolio/facilities/mallwall/IMG_8035.webp',
          client: 'Mall Projects',
          sub: 'Site Surveys',
        },
      ],
    },
    {
      id: 'signs',
      num: '03',
      label: 'Signs',
      accentColor: '#FF4D4D',
      services: [
        {
          name: 'LED Retrofit',
          serviceId: 'led-retrofit',
          image: '/portafolio/signs/sushi/IMG_4368.webp',
          client: 'Yama Sushi',
          sub: 'Led Retrofit',
        },
        {
          name: 'Sign Repair',
          serviceId: 'sign-repair',
          image: '/portafolio/signs/sushi/IMG_4367.webp',
          client: 'Yama Sushi',
          sub: 'Sign Repair',
        },
        {
          name: 'Channel Letters',
          serviceId: 'channel-letters',
          image: '/portafolio/signs/oohlalasign/IMG_9054.webp',
          client: 'Pampas Grill & Bar',
          sub: 'Channel Letters',
        },
        {
          name: '3D Acrylic Letters',
          serviceId: '3d-acrylic-letters',
          image: '/portafolio/signs/oohlalasign/IMG_9002.webp',
          client: 'Pampas Grill & Bar',
          sub: '3D Acrylic Letters',
        },
        {
          name: '3D Signs',
          serviceId: '3d-signs',
          image: '/portafolio/signs/oohlalasign/IMG_8999.webp',
          client: 'Pampas Grill & Bar',
          sub: '3D Signs',
        },
        {
          name: 'LED Signs',
          serviceId: 'led-signs',
          image: '/portafolio/signs/sushi/IMG_4369.webp',
          client: 'Yama Sushi',
          sub: 'LED Signs',
        },
        {
          name: 'Lightbox Cabinet Signs',
          serviceId: 'lightbox-cabinet-signs',
          image: '/portafolio/signs/oohlalasign/IMG_9003.webp',
          client: 'Pampas Grill',
          sub: 'Lightbox - Cabinet Signs',
        },
      ],
    },
  ];

  // Featured preview card — updates on hover
  hoveredService = signal<ServicePreview | null>(null);

  onMenuEnter() {
    clearTimeout(this.closeTimer);
    this.isMenuOpen.set(true);
  }

  onMenuLeave() {
    this.closeTimer = setTimeout(() => {
      this.isMenuOpen.set(false);
      this.hoveredService.set(null);
    }, 150);
  }

  navigateToService(serviceId: string) {
    this.isMenuOpen.set(false);
    this.hoveredService.set(null);
    this.router.navigate(['/services'], { queryParams: { service: serviceId } });
  }

  toggleMobileNav() {
    this.isMobileNavOpen.set(!this.isMobileNavOpen());
  }

  handleQuoteClick(event: Event) {
    event.preventDefault();

    // If we're on the service details page
    if (this.router.url.includes('/services') && this.router.url.includes('service=')) {
      this.quoteService.triggerModal();
    } else if (this.router.url.includes('/portfolio')) {
      // If we're on the portfolio page
      const sub = this.quoteService.activeSubcategory();
      const serviceId = sub ? this.quoteService.getServiceId(sub) : 'fleet';
      this.router.navigate(['/services'], { queryParams: { service: serviceId } });
    } else if (this.router.url === '/' || this.router.url === '' || this.router.url.startsWith('/#')) {
      // Home page: open modal
      this.quoteService.triggerModal();
    } else {
      // Default fallback
      this.router.navigate(['/services'], { queryParams: { service: 'fleet' } });
    }

    this.closeMobileNav();
  }

  closeMobileNav() {
    this.isMobileNavOpen.set(false);
  }

  @HostListener('document:keydown.escape')
  onEscape() {
    this.isMenuOpen.set(false);
    this.isMobileNavOpen.set(false);
  }
}
