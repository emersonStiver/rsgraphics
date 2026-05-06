import { Component, EventEmitter, Input, Output, OnInit } from '@angular/core';
import { NgClass } from '@angular/common';

@Component({
  selector: 'app-services-sidebar',
  imports: [NgClass],
  templateUrl: './services-sidebar.html',
  styleUrl: './services-sidebar.css'
})
export class ServicesSidebar implements OnInit {
  @Input() categories: any[] = [];
  @Input() activeServiceId: string | null = null;
  @Output() selectService = new EventEmitter<string>();

  openCats = new Set<string>();

  ngOnInit() {
    if (this.categories?.length > 0) {
      this.categories.forEach(cat => this.openCats.add(cat.id));
    }
  }

  toggleCat(catId: string) {
    if (this.openCats.has(catId)) {
      this.openCats.delete(catId);
    } else {
      this.openCats.add(catId);
    }
  }

  onSelect(svcId: string) {
    this.selectService.emit(svcId);
  }
}
