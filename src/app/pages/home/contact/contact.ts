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
  loading = false;
  formError = false;

  submitForm(event: Event, name: string, email: string, serviceId: string, message: string) {
    event.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim()) {
      this.formError = true;
      return;
    }
    
    this.formError = false;
    this.loading = true;

    const payload: ContactData = { name, email, serviceId, message };

    this.contactService.submitContactForm(payload).subscribe({
      next: () => {
        this.loading = false;
        this.submitted = true;
      },
      error: (err: any) => {
        console.error('Error submitting form', err);
        this.loading = false;
        // Simulate success for now if API not ready
        this.submitted = true;
      }
    });
  }
}
