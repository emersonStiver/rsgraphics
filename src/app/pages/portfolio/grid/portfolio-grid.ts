import { Component, EventEmitter, Input, Output } from '@angular/core';
import { NgOptimizedImage } from '@angular/common';

@Component({
  selector: 'app-portfolio-grid',
  imports: [NgOptimizedImage],
  templateUrl: './portfolio-grid.html'
})
export class PortfolioGridComponent {
  @Input() projects: any[] = [];
  @Input() gridLarge: boolean = false;

  @Output() openProject = new EventEmitter<string>();

  onOpenProject(id: string) {
    this.openProject.emit(id);
  }
}
