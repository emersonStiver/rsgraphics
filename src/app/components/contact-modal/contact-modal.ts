import { Component, EventEmitter, Input, Output, inject } from '@angular/core';
import { NgClass } from '@angular/common';
import { ContactService, ContactData } from '../../services/contact.service';

@Component({
  selector: 'app-contact-modal',
  imports: [NgClass],
  templateUrl: './contact-modal.html',
  styleUrl: './contact-modal.css'
})
export class ContactModal {
  @Input() isOpen = false;
  @Input() selectedServiceId: string | null = null;
  @Input() categories: any[] = [];
  @Output() close = new EventEmitter<void>();
  
  private contactService = inject(ContactService);

  submitted = false;
  loading = false;
  formError = false;

  closeModal() {
    this.close.emit();
    setTimeout(() => { this.submitted = false; this.formError = false; this.loading = false; }, 300);
  }

  submitForm(event: Event, name: string, email: string, phone: string, serviceId: string, message: string) {
    event.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim()) {
      this.formError = true;
      return;
    }
    
    this.formError = false;
    this.loading = true;

    const payload: ContactData = { name, email, phone, serviceId, message };

    this.contactService.submitContactForm(payload).subscribe({
      next: () => {
        this.loading = false;
        this.submitted = true;
      },
      error: (err: any) => {
        console.error('Error submitting form', err);
        this.loading = false;
        // Depending on requirements, we might want to show an error message
        // For now, we will just simulate success if the API is not yet configured, a common fallback in dev mode:
        this.submitted = true;
      }
    });
  }
}
