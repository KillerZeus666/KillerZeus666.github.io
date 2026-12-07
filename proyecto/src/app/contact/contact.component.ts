import { Component, ElementRef } from '@angular/core';
import { NgForm, NgModel } from '@angular/forms';
import emailjs from 'emailjs-com';
import { LanguageService } from '../services/language.service';

const EMAILJS = {
  serviceId: 'service_c6qnibg',
  templateId: 'template_1yuygs8',
  publicKey: 'z4-ZZOYLGUkLzk0ph'
};

@Component({
  selector: 'app-contact',
  templateUrl: './contact.component.html',
  styleUrls: ['./contact.component.css']
})
export class ContactComponent {
  readonly texts$ = this.languageService.texts$;
  readonly emailPattern = '^[^\\s@]+@[^\\s@]+\\.[^\\s@]{2,}$';

  contact = { name: '', email: '', message: '' };
  sending = false;
  status: 'success' | 'error' | null = null;
  private submitted = false;

  constructor(
    private readonly languageService: LanguageService,
    private readonly host: ElementRef<HTMLElement>
  ) {}

  showError(control: NgModel): boolean {
    return !!control.invalid && (!!control.touched || this.submitted);
  }

  async sendMessage(form: NgForm): Promise<void> {
    this.submitted = true;
    this.status = null;

    if (form.invalid) {
      form.control.markAllAsTouched();
      // Lleva el foco al primer campo con error
      setTimeout(() => this.host.nativeElement.querySelector<HTMLElement>('[aria-invalid="true"]')?.focus());
      return;
    }

    this.sending = true;
    try {
      await emailjs.send(
        EMAILJS.serviceId,
        EMAILJS.templateId,
        {
          name: this.contact.name.trim(),
          // "title" se mantiene por compatibilidad con la plantilla actual de EmailJS
          title: this.contact.email.trim(),
          email: this.contact.email.trim(),
          message: this.contact.message.trim()
        },
        EMAILJS.publicKey
      );
      this.status = 'success';
      this.submitted = false;
      form.resetForm();
      this.contact = { name: '', email: '', message: '' };
    } catch (error) {
      console.error('EmailJS error:', error);
      this.status = 'error';
    } finally {
      this.sending = false;
    }
  }
}
