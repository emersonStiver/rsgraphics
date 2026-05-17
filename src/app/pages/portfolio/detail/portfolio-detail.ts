import { Component, EventEmitter, Input, Output, ElementRef, ViewChild, AfterViewInit, HostListener, OnInit, OnDestroy, inject } from '@angular/core';
import { Router } from '@angular/router';
import { QuoteService } from '../../../services/quote.service';
import { NgOptimizedImage } from '@angular/common';

@Component({
  selector: 'app-portfolio-detail',
  imports: [NgOptimizedImage],
  templateUrl: './portfolio-detail.html'
})
export class PortfolioDetailComponent implements AfterViewInit, OnInit, OnDestroy {
  @Input() project: any;
  @Input() categories: any[] = [];
  @Output() closeOverlay = new EventEmitter<void>();

  @ViewChild('baContainer') baContainer!: ElementRef;
  @ViewChild('baBef') baBef!: ElementRef;
  @ViewChild('baDiv') baDiv!: ElementRef;
  @ViewChild('baHdl') baHdl!: ElementRef;
  @ViewChild('baImg') baImg!: ElementRef;
  @ViewChild('buildTrack') buildTrack!: ElementRef;

  // Build carousel state
  buildOffset = 0;           // index of first visible image
  visibleCount = 4;          // images shown at a time
  // Mobile phase accordion
  activePhase: number | null = 0;
  private router = inject(Router);
  private quoteService = inject(QuoteService);

  get catName() {
    return this.categories.find(c => c.id === this.project?.cat)?.name || '';
  }

  get headlineHtml() {
    return this.project?.headline.split('\n').join('<br>');
  }

  isVideo(src: string): boolean {
    if (!src) return false;
    const ext = src.split('.').pop()?.toLowerCase() ?? '';
    return ['mp4', 'webm', 'mov', 'ogg'].includes(ext);
  }


  ngOnInit() {
    document.body.style.overflow = 'hidden'; // Prevent background scrolling
    this.updateVisibleCount();
    if (this.project?.sub) {
      this.quoteService.activeSubcategory.set(this.project.sub);
    }
  }

  ngOnDestroy() {
    document.body.style.overflow = ''; // Always restore scroll on destroy
    this.quoteService.activeSubcategory.set(null);
  }

  ngAfterViewInit() {
    this.initBA();
    this.syncBAWidth();
  }

  @HostListener('window:resize')
  updateVisibleCount() {
    const w = window.innerWidth;
    if (w < 640) this.visibleCount = 1;
    else if (w < 1024) this.visibleCount = 2;
    else this.visibleCount = 4;
  }

  syncBAWidth() {
    // Small delay to ensure container dimensions are calculated
    setTimeout(() => {
      if (this.baContainer && this.baImg) {
        this.baImg.nativeElement.style.width = this.baContainer.nativeElement.offsetWidth + 'px';
      }
    }, 50);
  }





  onClose() {
    this.closeOverlay.emit();
  }

  initBA() {
    const cont = this.baContainer?.nativeElement;
    if (!cont) return;

    let dragging = false;

    const getX = (e: any) => e.touches ? e.touches[0].clientX : e.clientX;
    const setPos = (pct: number) => {
      pct = Math.max(2, Math.min(98, pct));
      if (this.baBef) this.baBef.nativeElement.style.width = pct + '%';
      if (this.baDiv) this.baDiv.nativeElement.style.left = pct + '%';
      if (this.baHdl) this.baHdl.nativeElement.style.left = pct + '%';
    };

    cont.addEventListener('mousedown', (e: Event) => {
      dragging = true;
      e.preventDefault();
    });
    cont.addEventListener('touchstart', () => dragging = true, { passive: true });

    window.addEventListener('mouseup', () => dragging = false);
    window.addEventListener('touchend', () => dragging = false);

    window.addEventListener('mousemove', (e: MouseEvent) => {
      if (!dragging) return;
      const r = cont.getBoundingClientRect();
      setPos((getX(e) - r.left) / r.width * 100);
    });

    window.addEventListener('touchmove', (e: TouchEvent) => {
      if (!dragging) return;
      const r = cont.getBoundingClientRect();
      setPos((getX(e) - r.left) / r.width * 100);
    }, { passive: true });

    window.addEventListener('resize', () => this.syncBAWidth());

  }

  onProcessMouseDown(e: MouseEvent, strip: HTMLElement) {
    strip.style.cursor = 'grabbing';
    const startX = e.pageX;
    const scrollLeft = strip.scrollLeft;

    const onMouseMove = (ev: MouseEvent) => {
      ev.preventDefault();
      strip.scrollLeft = scrollLeft - (ev.pageX - startX) * 1.4;
    };

    const onMouseUp = () => {
      strip.style.cursor = 'grab';
      window.removeEventListener('mousemove', onMouseMove);
      window.removeEventListener('mouseup', onMouseUp);
    };

    window.addEventListener('mousemove', onMouseMove);
    window.addEventListener('mouseup', onMouseUp);
  }

  scrollPrev(strip: HTMLElement) {
    strip.scrollBy({ left: -320, behavior: 'smooth' });
  }

  scrollNext(strip: HTMLElement) {
    strip.scrollBy({ left: 320, behavior: 'smooth' });
  }

  // ── Build carousel ──────────────────────────────────────────────
  get buildImages(): string[] {
    return this.project?.images?.process || [];
  }

  get buildCanPrev(): boolean {
    return this.buildOffset > 0;
  }

  get buildCanNext(): boolean {
    return this.buildOffset + this.visibleCount < this.buildImages.length;
  }

  buildPrev() {
    if (this.buildCanPrev) this.buildOffset--;
  }

  buildNext() {
    if (this.buildCanNext) this.buildOffset++;
  }

  getBuildSlice(): string[] {
    return this.buildImages.slice(this.buildOffset, this.buildOffset + this.visibleCount);
  }

  get buildOffsetEnd(): number {
    return Math.min(this.buildOffset + this.visibleCount, this.buildImages.length);
  }

  get buildPlaceholders(): number[] {
    const shown = this.getBuildSlice().length;
    const count = Math.max(0, this.visibleCount - shown);
    return Array.from({ length: count }, (_, i) => i);
  }

  resetBuildCarousel() {
    this.buildOffset = 0;
  }

  togglePhase(idx: number) {
    this.activePhase = this.activePhase === idx ? null : idx;
  }

  openServiceConfigurator() {
    const serviceId = this.quoteService.getServiceId(this.project?.sub);

    // Close overlay then navigate
    this.onClose();
    
    // Navigate, and once complete, delay slightly to ensure the services page is initialized,
    // then trigger the contact modal to open.
    const navPromise = serviceId
      ? this.router.navigate(['/services'], { queryParams: { service: serviceId } })
      : this.router.navigate(['/services']);

    navPromise.then(() => {
      setTimeout(() => {
        this.quoteService.triggerModal();
      }, 150); // Small delay to guarantee services-page.ts has fully initialized its subscription
    });
  }
}
