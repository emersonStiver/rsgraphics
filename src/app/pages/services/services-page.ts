import { Component, OnInit, OnDestroy, inject, ChangeDetectorRef } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { Subscription } from 'rxjs';
import { QuoteService } from '../../services/quote.service';
import data from '../../data.json';
import { ServicesSidebar } from './sidebar/services-sidebar';
import { ServiceDetail } from './detail/service-detail';
import { ContactModal } from '../../components/contact-modal/contact-modal';

@Component({
  selector: 'app-services-page',
  imports: [ServicesSidebar, ServiceDetail, ContactModal],
  templateUrl: './services-page.html',
  styleUrl: './services-page.css'
})
export class ServicesPageComponent implements OnInit, OnDestroy {
  categories = data.categories;
  activeServiceId: string | null = null;
  isModalOpen = false;
  private route = inject(ActivatedRoute);
  private router = inject(Router);
  private cdr = inject(ChangeDetectorRef);
  private quoteService = inject(QuoteService);
  private sub = new Subscription();

  ngOnInit() {
    this.route.queryParams.subscribe(params => {
      const serviceParam = params['service'];
      // If service is specified in URL, set it. Otherwise leave it null 
      // so the back button correctly shows the sidebar/empty state.
      this.activeServiceId = serviceParam || null;
      this.cdr.detectChanges();
    });

    this.sub.add(
      this.quoteService.openModal$.subscribe(() => {
        if (this.activeServiceId) {
          this.handleOpenModal();
          this.cdr.detectChanges();
        }
      })
    );
  }

  ngOnDestroy() {
    this.sub.unsubscribe();
  }

  get activeService() {
    if (!this.activeServiceId) return null;
    for (const cat of this.categories) {
      const found = cat.services.find((s: any) => s.id === this.activeServiceId);
      if (found) return found;
    }
    return null;
  }

  handleSelectService(id: string) {
    this.router.navigate([], {
      relativeTo: this.route,
      queryParams: { service: id },
      queryParamsHandling: 'merge'
    });
    // On mobile, scroll to top when opening detail view
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  handleGoBack() {
    this.router.navigate([], {
      relativeTo: this.route,
      queryParams: { service: null },
      queryParamsHandling: 'merge'
    });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  handleOpenModal() {
    this.isModalOpen = true;
  }

  handleCloseModal() {
    this.isModalOpen = false;
  }
}
