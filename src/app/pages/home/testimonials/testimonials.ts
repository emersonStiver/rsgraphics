import { Component, OnInit, OnDestroy, ChangeDetectorRef } from '@angular/core';
import { ScrollAnimate } from '../../../directives/scroll-animate';

@Component({
  selector: 'app-testimonials',
  imports: [ScrollAnimate],
  templateUrl: './testimonials.html',
  styleUrl: './testimonials.css',
})
export class Testimonials implements OnInit, OnDestroy {
  testimonials = [
    {
      stars: '★★★★★',
      quote: '"RS Graphics transformed our 48-vehicle fleet. Consistent quality across every truck, on time and on budget. Can\'t recommend them enough."',
      name: 'Marcus T.',
      role: 'Fleet Manager · Sysco',
      delay: 150
    },
    {
      stars: '★★★★★',
      quote: '"Our food truck wrap stopped traffic — literally. The installation was flawless and has held up through two Maryland summers."',
      name: 'Lena R.',
      role: 'Owner · BBQ Nation'
    },
    {
      stars: '★★★★★',
      quote: '"The lobby mural they installed blew every client away. Professional, clean, and done in one day. The whole team was impressed."',
      name: 'James K.',
      role: 'Facilities Dir. · TechHub Campus'
    }
  ];

  currentIndex = 0;
  private intervalId: any;

  constructor(private cdr: ChangeDetectorRef) { }

  ngOnInit() {
    this.startCarousel();
  }

  ngOnDestroy() {
    if (this.intervalId) {
      clearInterval(this.intervalId);
    }
  }

  startCarousel() {
    this.intervalId = setInterval(() => {
      this.currentIndex = (this.currentIndex + 1) % this.testimonials.length;
      // Force change detection to ensure the UI updates immediately
      this.cdr.detectChanges();
    }, 4500);
  }
}
