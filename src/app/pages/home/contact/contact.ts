import { Component, inject } from '@angular/core';
import { NgClass } from '@angular/common';
import { ScrollAnimate } from '../../../directives/scroll-animate';
import data from '../../../data.json';
import { ContactService, ContactData } from '../../../services/contact.service';

@Component({
  selector: 'app-contact',
  imports: [ScrollAnimate, NgClass],
  templateUrl: './contact.html',
  styleUrl: './contact.css',
})
export class Contact {
  categories = data.categories;
  
  private contactService = inject(ContactService);

  submitted = false;
  apiError = false;
  loading = false;
  formErrors = { name: false, email: false, phone: false, message: false };

  submitForm(event: Event, name: string, email: string, phone: string, serviceId: string, message: string) {
    event.preventDefault();
    
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    // Basic phone validation: allows digits, spaces, plus, hyphens, and parens, between 7 and 20 characters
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
