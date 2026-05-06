import { Component } from '@angular/core';
import { Hero } from './hero/hero';
import { TrustedBy } from './trusted-by/trusted-by';
import { Process } from './process/process';
import { Projects } from './projects/projects';
import { Services } from './services/services';
import { Testimonials } from './testimonials/testimonials';
import { AboutStrip } from './about-strip/about-strip';
import { Contact } from './contact/contact';

@Component({
  selector: 'app-home',
  imports: [
    Hero,
    TrustedBy,
    Process,
    Projects,
    Services,
    Testimonials,
    AboutStrip,
    Contact
  ],
  templateUrl: './home.html',
  styleUrl: './home.css',
})
export class Home {}
