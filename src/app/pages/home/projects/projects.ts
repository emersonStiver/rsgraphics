import { Component, ElementRef, ViewChild, inject } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { ProjectCard } from '../../../components/project-card/project-card';
import { ScrollAnimate } from '../../../directives/scroll-animate';
import portfolioData from '../../../portfolio-data.json';

@Component({
  selector: 'app-projects',
  standalone: true,
  imports: [ProjectCard, ScrollAnimate, RouterLink],
  templateUrl: './projects.html',
  styleUrl: './projects.css',
})
export class Projects {
  private router = inject(Router);
  
  // Show all available projects from the portfolio data
  projects = portfolioData.projects;

  @ViewChild('carousel') carouselRef!: ElementRef<HTMLDivElement>;

  scrollLeft() {
    if (this.carouselRef) {
      this.carouselRef.nativeElement.scrollBy({ left: -340, behavior: 'smooth' });
    }
  }

  scrollRight() {
    if (this.carouselRef) {
      this.carouselRef.nativeElement.scrollBy({ left: 340, behavior: 'smooth' });
    }
  }

  goToProject(id: string) {
    this.router.navigate(['/portfolio'], { queryParams: { id: id } });
  }
}
