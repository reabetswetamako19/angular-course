import { Component } from '@angular/core';

@Component({
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {
  private readonly formspreeEndpoint = 'https://formspree.io/f/xoewpykz';
  formStatus = '';

  async onSubmit(event: SubmitEvent): Promise<void> {
    event.preventDefault();

    const form = event.currentTarget;
    if (!(form instanceof HTMLFormElement)) {
      return;
    }

    const formData = new FormData(form);
    const name = formData.get('name');

    if (typeof name !== 'string' || name.trim() === '') {
      return;
    }

    this.formStatus = 'Sending...';

    try {
      const response = await fetch(this.formspreeEndpoint, {
        method: 'POST',
        body: formData,
        headers: { Accept: 'application/json' },
      });

      if (!response.ok) {
        throw new Error(`Form submission failed: ${response.status}`);
      }

      this.formStatus = `Thanks, ${name.trim()}! Your message has been sent.`;
      form.reset();
    } catch (error) {
      console.error('Contact form submission failed', error);
      this.formStatus = 'Sorry, your message could not be sent. Please try again.';
    }
  }
}
