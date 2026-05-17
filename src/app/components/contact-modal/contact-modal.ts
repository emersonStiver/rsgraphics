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
  formErrors = { name: false, email: false, phone: false, message: false };
  apiError = false;

  closeModal() {
    this.close.emit();
    setTimeout(() => { 
      this.submitted = false; 
      this.formErrors = { name: false, email: false, phone: false, message: false }; 
      this.loading = false; 
      this.apiError = false;
    }, 300);
  }

  submitForm(event: Event, name: string, email: string, phone: string, serviceId: string, message: string) {
    event.preventDefault();

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    const phoneRegex = /^\+?[\d\s\-\(\)]{7,20}$/;

    this.formErrors = {
      name: !name.trim(),
      email: !email.trim() || !emailRegex.test(email),
      phone: !phone.trim() || !phoneRegex.test(phone),
      message: !message.trim()
    };

    if (Object.values(this.formErrors).some(error => error)) {
      return;
    }
    
    this.apiError = false;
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
        this.apiError = true;
      }
    });
  }
}
