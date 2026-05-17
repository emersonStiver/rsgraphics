import { Component, OnInit, OnDestroy, inject } from '@angular/core';
import { Hero } from './hero/hero';
import { TrustedBy } from './trusted-by/trusted-by';
import { Process } from './process/process';
import { Projects } from './projects/projects';
import { Services } from './services/services';
import { Testimonials } from './testimonials/testimonials';
import { AboutStrip } from './about-strip/about-strip';
import { Contact } from './contact/contact';
import { ContactModal } from '../../components/contact-modal/contact-modal';
import { QuoteService } from '../../services/quote.service';
import data from '../../data.json';
import { Subscription } from 'rxjs';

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
    Contact,
    ContactModal
  ],
  templateUrl: './home.html',
  styleUrl: './home.css',
})
export class Home implements OnInit, OnDestroy {
  isModalOpen = false;
  categories = data.categories;
  private quoteService = inject(QuoteService);
  private sub = new Subscription();

  ngOnInit() {
    this.sub.add(
      this.quoteService.openModal$.subscribe(() => {
        this.isModalOpen = true;
      })
    );
  }

  ngOnDestroy() {
    this.sub.unsubscribe();
  }

  handleCloseModal() {
    this.isModalOpen = false;
  }
}
