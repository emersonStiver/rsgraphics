import { Component, EventEmitter, Input, Output } from '@angular/core';

@Component({
  selector: 'app-portfolio-sidebar',
  imports: [],
  templateUrl: './portfolio-sidebar.html'
})
export class PortfolioSidebarComponent {
  @Input() categories: any[] = [];
  @Input() projects: any[] = [];
  @Input() meta: any = {};
  @Input() activeFilter: any = null;

  @Output() filterSelect = new EventEmitter<any>();

  openCats = new Set<string>();

  ngOnInit() {
    if (this.categories.length) {
      this.openCats.add(this.categories[0].id);
    }
  }

  toggleCat(catId: string) {
    if (this.openCats.has(catId)) this.openCats.delete(catId);
    else this.openCats.add(catId);
  }

  isCatOpen(catId: string) {
    return this.openCats.has(catId);
  }

  get totalProjects() {
    return this.meta?.totalProjects || this.projects.length;
  }

  countCatProjects(catId: string) {
    return this.projects.filter(p => p.cat === catId).length;
  }

  countSubProjects(catId: string, subName: string) {
    return this.projects.filter(p => p.cat === catId && p.sub === subName).length;
  }

  selectSub(catId: string, subName: string) {
    this.filterSelect.emit({ cat: catId, sub: subName });
  }

  selectAll() {
    this.filterSelect.emit({ cat: null, sub: null });
  }

  isAllActive() {
    return !this.activeFilter?.cat;
  }
}
