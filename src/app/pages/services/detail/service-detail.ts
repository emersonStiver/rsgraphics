import { Component, EventEmitter, Input, Output, OnChanges, SimpleChanges, HostListener, OnInit } from '@angular/core';
import { NgOptimizedImage } from '@angular/common';
import * as portfolioDataFile from '../../../portfolio-data.json';
const portfolioData = (portfolioDataFile as any).default;

@Component({
  selector: 'app-service-detail',
  imports: [NgOptimizedImage],
  templateUrl: './service-detail.html',
  styleUrl: './service-detail.css'
})
export class ServiceDetail implements OnChanges, OnInit {
  @Input() service: any = null;
  @Output() openModal = new EventEmitter<void>();
  @Output() goBack = new EventEmitter<void>();

  activeFaqIndex: number | null = null;
  galleryImages: any[] = [];
  galleryIndex = 0;
  pageSize = 3;

  ngOnInit() {
    this.updatePageSize();
  }

  @HostListener('window:resize')
  onResize() {
    this.updatePageSize();
  }

  updatePageSize() {
    if (typeof window !== 'undefined') {
      const width = window.innerWidth;
      
      if (width <= 480) {
        this.pageSize = 1;
      } else if (width <= 768) {
        this.pageSize = 2;
      } else {
        this.pageSize = 3;
      }

      if (this.galleryImages && this.galleryImages.length > 0) {
        if (this.galleryIndex > this.galleryImages.length - this.pageSize) {
          this.galleryIndex = Math.max(0, this.galleryImages.length - this.pageSize);
        }
      }
    }
  }

  ngOnChanges(changes: SimpleChanges) {
    if (changes['service']) {
      this.galleryIndex = 0;
      this.loadGalleryImages();
    }
  }

  get paginatedImages() {
    if (!this.galleryImages) return [];
    return this.galleryImages.slice(this.galleryIndex, this.galleryIndex + this.pageSize);
  }

  get totalPages() {
    if (this.galleryImages.length <= this.pageSize) return 1;
    return this.galleryImages.length - this.pageSize + 1;
  }

  get currentPage() {
    return this.galleryIndex + 1;
  }

  nextGallerySet() {
    if (this.galleryIndex + 1 <= this.galleryImages.length - this.pageSize) {
      this.galleryIndex += 1;
    } else {
      this.galleryIndex = 0; // Wrap to start
    }
  }

  prevGallerySet() {
    if (this.galleryIndex - 1 >= 0) {
      this.galleryIndex -= 1;
    } else {
      // Wrap to end (last possible valid starting index)
      this.galleryIndex = Math.max(0, this.galleryImages.length - this.pageSize);
    }
  }

  loadGalleryImages() {
    if (!this.service) return;

    const normalizedServiceName = this.service.name.toLowerCase().replace(/[^a-z0-9]/g, '');

    // Filter portfolio projects by subcategory matching service name (normalized)
    const portfolioMatches = portfolioData.projects.filter((p: any) =>
      p.sub.toLowerCase().replace(/[^a-z0-9]/g, '') === normalizedServiceName
    );

    const images: any[] = [];

    // Add portfolio images (1 per project as requested)
    portfolioMatches.forEach((p: any) => {
      images.push({
        src: p.images.card,
        caption: p.name,
        projectId: p.id
      });
    });

    // Add default service images as fallback ONLY if we have fewer than 3 images
    const minImagesRequired = 3;
    if (this.service.images && images.length < minImagesRequired) {
      let fallbackIndex = 0;
      while (images.length < minImagesRequired && fallbackIndex < this.service.images.length) {
        const img = this.service.images[fallbackIndex];
        // Only add if not already in list by src
        if (!images.find(i => i.src === img.src)) {
          images.push(img);
        }
        fallbackIndex++;
      }
    }

    this.galleryImages = images;
  }



  toggleFaq(index: number) {
    if (this.activeFaqIndex === index) {
      this.activeFaqIndex = null;
    } else {
      this.activeFaqIndex = index;
    }
  }

  onOpenModal() {
    this.openModal.emit();
  }

  onGoBack() {
    this.goBack.emit();
  }

  onImageLoad(event: Event) {
    const el = event.target as HTMLElement;
    if (el) {
      el.classList.add('loaded');
    }
  }
}
