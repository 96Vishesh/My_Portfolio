import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ScrollAnimateDirective } from '../../shared/directives/scroll-animate.directive';

@Component({
  selector: 'app-contact',
  standalone: true,
  imports: [CommonModule, FormsModule, ScrollAnimateDirective],
  template: `
    <section id="contact" class="contact-section section">
      <div class="container">
        <h2 class="section-title" appScrollAnimate>Get In Touch</h2>
        <p class="section-subtitle" appScrollAnimate>
          Have a project in mind? Let's work together!
        </p>

        <div class="contact-content">
          <!-- Contact Form -->
          <form class="contact-form glass-card" appScrollAnimate (ngSubmit)="onSubmit()">
            <div class="form-group">
              <label for="name">Name</label>
              <input 
                type="text" 
                id="name" 
                name="name" 
                [(ngModel)]="formData.name"
                placeholder="Your Name"
                required>
            </div>

            <div class="form-group">
              <label for="email">Email</label>
              <input 
                type="email" 
                id="email" 
                name="email" 
                [(ngModel)]="formData.email"
                placeholder="your.email@example.com"
                required>
            </div>

            <div class="form-group">
              <label for="subject">Subject</label>
              <input 
                type="text" 
                id="subject" 
                name="subject" 
                [(ngModel)]="formData.subject"
                placeholder="Project Inquiry"
                required>
            </div>

            <div class="form-group">
              <label for="message">Message</label>
              <textarea 
                id="message" 
                name="message" 
                [(ngModel)]="formData.message"
                placeholder="Tell me about your project..."
                rows="5"
                required></textarea>
            </div>

            <button type="submit" class="btn btn-primary" [class.loading]="isSubmitting">
              <span *ngIf="!isSubmitting">Send Message</span>
              <span *ngIf="isSubmitting" class="loader-spinner"></span>
            </button>

            <p *ngIf="submitMessage" class="submit-message" [class.success]="submitSuccess">
              {{ submitMessage }}
            </p>
          </form>

          <!-- Contact Info -->
          <div class="contact-info" appScrollAnimate>
            <div class="info-card glass-card">
              <div class="info-icon">📧</div>
              <h3>Email</h3>
              <p>srivastava.vishesh96&#64;gmail.com</p>
            </div>

            <div class="info-card glass-card">
              <div class="info-icon">📱</div>
              <h3>Phone</h3>
              <p>+91-9354384545</p>
            </div>

            <div class="info-card glass-card">
              <div class="info-icon">📍</div>
              <h3>Location</h3>
              <p>Prayagraj, Uttar Pradesh</p>
            </div>

            <!-- Social Links -->
            <div class="social-links">
              <h3>Follow Me</h3>
              <div class="social-icons">
                <a href="https://github.com/Vishesh96" target="_blank" class="social-icon" title="GitHub">
                  <span>GH</span>
                </a>
                <a href="https://linkedin.com/in/vishesh-srivastava-811914234" target="_blank" class="social-icon" title="LinkedIn">
                  <span>LI</span>
                </a>
                <a href="mailto:srivastava.vishesh96@gmail.com" class="social-icon" title="Email">
                  <span>EM</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  `,
  styles: [`
    .contact-section {
      background: var(--color-bg-primary);
    }

    .section-title {
      text-align: center;
      margin-bottom: var(--spacing-md);
      
      &::after {
        content: '';
        display: block;
        width: 80px;
        height: 4px;
        background: var(--gradient-primary);
        margin: 1rem auto 0;
        border-radius: var(--radius-full);
      }
    }

    .section-subtitle {
      text-align: center;
      font-size: var(--font-size-lg);
      color: var(--color-text-muted);
      margin-bottom: var(--spacing-3xl);
    }

    .contact-content {
      display: grid;
      grid-template-columns: 1.5fr 1fr;
      gap: var(--spacing-3xl);
    }

    /* Contact Form */
    .contact-form {
      padding: var(--spacing-2xl);
    }

    .form-group {
      margin-bottom: var(--spacing-lg);

      label {
        display: block;
        margin-bottom: var(--spacing-xs);
        font-weight: 600;
        color: var(--color-text-secondary);
      }

      input,
      textarea {
        width: 100%;
        padding: 0.75rem 1rem;
        background: var(--color-bg-tertiary);
        border: 2px solid transparent;
        border-radius: var(--radius-md);
        color: var(--color-text-primary);
        font-family: var(--font-family-primary);
        font-size: var(--font-size-base);
        transition: all var(--transition-base);

        &:focus {
          outline: none;
          border-color: var(--color-accent-primary);
          background: var(--color-bg-secondary);
        }

        &::placeholder {
          color: var(--color-text-muted);
        }
      }

      textarea {
        resize: vertical;
        min-height: 120px;
      }
    }

    .loader-spinner {
      display: inline-block;
      width: 16px;
      height: 16px;
      border: 2px solid rgba(255, 255, 255, 0.3);
      border-top-color: white;
      border-radius: 50%;
      animation: spin 0.6s linear infinite;
    }

    @keyframes spin {
      to { transform: rotate(360deg); }
    }

    .submit-message {
      margin-top: var(--spacing-md);
      padding: var(--spacing-sm);
      border-radius: var(--radius-md);
      text-align: center;
      background: var(--color-error);
      color: white;

      &.success {
        background: var(--color-success);
      }
    }

    /* Contact Info */
    .contact-info {
      display: flex;
      flex-direction: column;
      gap: var(--spacing-lg);
    }

    .info-card {
      padding: var(--spacing-lg);
      text-align: center;
      transition: all var(--transition-base);

      &:hover {
        transform: translateY(-4px);
      }

      .info-icon {
        font-size: 2.5rem;
        margin-bottom: var(--spacing-sm);
      }

      h3 {
        font-size: var(--font-size-lg);
        margin-bottom: var(--spacing-xs);
      }

      p {
        color: var(--color-text-muted);
        margin: 0;
      }
    }

    /* Social Links */
    .social-links {
      text-align: center;
      margin-top: var(--spacing-lg);

      h3 {
        margin-bottom: var(--spacing-md);
      }
    }

    .social-icons {
      display: flex;
      justify-content: center;
      gap: 1rem;
    }

    .social-icon {
      width: 50px;
      height: 50px;
      display: flex;
      align-items: center;
      justify-content: center;
      background: var(--glass-bg);
      border: 1px solid var(--glass-border);
      border-radius: var(--radius-md);
      color: var(--color-text-primary);
      font-weight: 700;
      text-decoration: none;
      transition: all var(--transition-base);

      &:hover {
        background: var(--gradient-primary);
        border-color: transparent;
        transform: translateY(-4px);
        box-shadow: var(--shadow-glow);
      }
    }

    /* Responsive */
    @media (max-width: 968px) {
      .contact-content {
        grid-template-columns: 1fr;
      }
    }
  `]
})
export class ContactComponent {
  formData = {
    name: '',
    email: '',
    subject: '',
    message: ''
  };

  isSubmitting = false;
  submitMessage = '';
  submitSuccess = false;

  onSubmit() {
    this.isSubmitting = true;
    this.submitMessage = '';

    // Simulate form submission
    setTimeout(() => {
      this.isSubmitting = false;
      this.submitSuccess = true;
      this.submitMessage = 'Message sent successfully! I\'ll get back to you soon.';

      // Reset form
      this.formData = {
        name: '',
        email: '',
        subject: '',
        message: ''
      };

      // Clear success message after 5 seconds
      setTimeout(() => {
        this.submitMessage = '';
      }, 5000);
    }, 2000);
  }
}
