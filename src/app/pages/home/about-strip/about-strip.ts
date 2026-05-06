import { Component } from '@angular/core';
import { ScrollAnimate } from '../../../directives/scroll-animate';

@Component({
  selector: 'app-about-strip',
  imports: [ScrollAnimate],
  templateUrl: './about-strip.html',
  styleUrl: './about-strip.css',
})
export class AboutStrip {}
