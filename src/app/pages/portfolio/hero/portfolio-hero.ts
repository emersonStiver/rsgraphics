import { Component, Input, OnChanges } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-portfolio-hero',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './portfolio-hero.html',
  styles: [`
    :host {
      display: block;
      width: 100%;
    }
    .outline-text {
      -webkit-text-stroke: 1px rgba(245, 240, 232, 0.45);
      color: transparent;
    }
  `]
})
export class PortfolioHeroComponent implements OnChanges {
  @Input() meta: any;
  @Input() totalProjects: number = 0;

  stats: any[] = [];

  ngOnChanges() {
    this.stats = [
      { value: this.totalProjects || this.meta?.totalProjects || '0', label: 'Projects Completed' },
      { value: this.meta?.statesCovered || '0', label: 'States Covered' },
      { value: (this.meta?.yearsInBusiness || '0') + ' YR', label: 'In Business' }
    ];
  }
}
