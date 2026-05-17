import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { ScrollAnimate } from '../../../directives/scroll-animate';
import data from '../../../data.json';

@Component({
  selector: 'app-services',
  imports: [ScrollAnimate, RouterLink],
  templateUrl: './services.html',
  styleUrl: './services.css',
})
export class Services {
  categories = data.categories;
  currentCategoryIndex = 0;

  nextCategory() {
    this.currentCategoryIndex = (this.currentCategoryIndex + 1) % this.categories.length;
  }

  prevCategory() {
    this.currentCategoryIndex = (this.currentCategoryIndex - 1 + this.categories.length) % this.categories.length;
  }
}
