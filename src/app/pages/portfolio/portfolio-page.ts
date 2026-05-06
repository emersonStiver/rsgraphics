import { Component, OnInit, OnDestroy, inject, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, Router } from '@angular/router';
import portfolioData from '../../portfolio-data.json';
import { PortfolioSidebarComponent } from './sidebar/portfolio-sidebar';
import { PortfolioGridComponent } from './grid/portfolio-grid';
import { PortfolioDetailComponent } from './detail/portfolio-detail';
import { PortfolioHeroComponent } from './hero/portfolio-hero';

@Component({
  selector: 'app-portfolio-page',
  standalone: true,
  imports: [CommonModule, PortfolioSidebarComponent, PortfolioGridComponent, PortfolioDetailComponent, PortfolioHeroComponent],
  templateUrl: './portfolio-page.html'
})
export class PortfolioPageComponent implements OnInit, OnDestroy {
  private route = inject(ActivatedRoute);
  private router = inject(Router);
  private cdr = inject(ChangeDetectorRef);

  db = portfolioData;
  activeFilter = { cat: null, sub: null } as any;
  activeProject: any = null;
  gridLarge = false;

  get filteredProjects() {
    if (!this.activeFilter.cat) return this.db.projects;
    return this.db.projects.filter((p: any) => p.cat === this.activeFilter.cat && p.sub === this.activeFilter.sub);
  }

  get viewPath() {
    if (!this.activeFilter.cat) return 'All Categories';
    return this.db.categories.find((c: any) => c.id === this.activeFilter.cat)?.name || '';
  }

  get viewTitle() {
    if (!this.activeFilter.sub) return 'All Projects';
    return this.activeFilter.sub;
  }

  ngOnInit() {
    // Check for project ID in query params on init
    this.route.queryParams.subscribe(params => {
      const projectId = params['id'];
      if (projectId && (!this.activeProject || this.activeProject.id !== projectId)) {
        this.handleOpenProject(projectId, false); // Don't update URL again
        this.cdr.detectChanges();
      } else if (!projectId && this.activeProject) {
        this.handleCloseProject(false); // Don't update URL again
        this.cdr.detectChanges();
      }
    });
  }

  handleFilter(filter: any) {
    this.activeFilter = filter;
  }

  handleOpenProject(id: string, updateUrl = true) {
    this.activeProject = this.db.projects.find((p: any) => p.id === id) || null;
    if (this.activeProject) {
      document.body.style.overflow = 'hidden'; // Lock background scroll
      if (updateUrl) {
        this.router.navigate([], {
          relativeTo: this.route,
          queryParams: { id: id },
          queryParamsHandling: 'merge'
        });
      }
    }
  }

  handleCloseProject(updateUrl = true) {
    this.activeProject = null;
    document.body.style.overflow = ''; // Unlock background scroll
    if (updateUrl) {
      this.router.navigate([], {
        relativeTo: this.route,
        queryParams: { id: null },
        queryParamsHandling: 'merge'
      });
    }
  }

  ngOnDestroy() {
    // Always restore scroll when navigating away (e.g. via nav bar while overlay is open)
    document.body.style.overflow = '';
  }

  toggleGrid() {
    this.gridLarge = !this.gridLarge;
  }
}
