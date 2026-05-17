import { Component, OnInit, OnDestroy, ChangeDetectorRef, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { CommonModule } from '@angular/common';
import { QuoteService } from '../../../services/quote.service';

@Component({
  selector: 'app-hero',
  imports: [RouterLink, CommonModule],
  templateUrl: './hero.html',
  styleUrl: './hero.css',
})
export class Hero implements OnInit, OnDestroy {
  images: string[] = [
    '/portafolio/hero/car/photo-car-1.webp',
    '/portafolio/hero/car/photo-car-2.webp',
    '/portafolio/hero/car/photo-car-0.webp',

    '/portafolio/hero/car/photo-car-3.webp',
    '/portafolio/hero/car/photo-car-4.webp',
    '/portafolio/hero/car/photo-car-0.webp',

    '/portafolio/hero/car/photo-car-5.webp',
    '/portafolio/hero/car/photo-car-6.webp',
    '/portafolio/hero/car/photo-car-0.webp',

    '/portafolio/hero/car/photo-car-7.webp',
    '/portafolio/hero/car/photo-car-8.webp',
    '/portafolio/hero/car/photo-car-0.webp',

    '/portafolio/hero/car/photo-car-9.webp',
    '/portafolio/hero/car/photo-car-10.webp',
    '/portafolio/hero/car/photo-car-0.webp',


    '/portafolio/hero/wall/photo-wall-1.webp',
    '/portafolio/hero/wall/photo-wall-2.webp',
    '/portafolio/hero/wall/photo-wall-3.webp',
    '/portafolio/hero/wall/photo-wall-4.webp',

  ];

  currentIndex: number = 0;
  previousIndex: number = -1;
  private intervalId: any;
  private cdr = inject(ChangeDetectorRef);
  private quoteService = inject(QuoteService);

  triggerQuote() {
    this.quoteService.triggerModal();
  }

  ngOnInit() {
    this.startTimer();
  }

  ngOnDestroy() {
    this.clearTimer();
  }

  startTimer() {
    this.clearTimer();
    this.intervalId = setInterval(() => {
      this.previousIndex = this.currentIndex;
      this.currentIndex = (this.currentIndex + 1) % this.images.length;

      // Trigger change detection for zoneless environment
      this.cdr.detectChanges();

      setTimeout(() => {
        this.previousIndex = -1;
        this.cdr.detectChanges();
      }, 1800);
    }, 2500);
  }

  clearTimer() {
    if (this.intervalId) {
      clearInterval(this.intervalId);
    }
  }
}
