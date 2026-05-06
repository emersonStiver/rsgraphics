import { Component } from '@angular/core';
import { ScrollAnimate } from '../../../directives/scroll-animate';

@Component({
  selector: 'app-testimonials',
  imports: [ScrollAnimate],
  templateUrl: './testimonials.html',
  styleUrl: './testimonials.css',
})
export class Testimonials {}
