import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-footer',
  standalone: true,
  imports: [CommonModule],
  template: `
    <footer class="footer">
      <div class="container">
        <div class="footer-content">
          <!-- Logo & Description -->
          <div class="footer-section">
            <h3 class="gradient-text">Portfolio</h3>
            <p>Creating amazing digital experiences one project at a time.</p>
          </div>

          <!-- Quick Links -->
          <div class="footer-section">
            <h4>Quick Links</h4>
            <ul class="footer-links">
              <li><a href="#home">Home</a></li>
              <li><a href="#about">About</a></li>
              <li><a href="#skills">Skills</a></li>
              <li><a href="#projects">Projects</a></li>
              <li><a href="#contact">Contact</a></li>
            </ul>
          </div>

          <!-- Social Links -->
          <div class="footer-section">
            <h4>Connect</h4>
            <div class="social-links">
              <a href="https://github.com/Vishesh96" target="_blank" class="social-link">GitHub</a>
              <a href="https://linkedin.com/in/vishesh-srivastava-811914234" target="_blank" class="social-link">LinkedIn</a>
              <a href="mailto:srivastava.vishesh96@gmail.com" class="social-link">Email</a>
            </div>
          </div>
        </div>

        <!-- Copyright -->
        <div class="footer-bottom">
          <p>&copy; {{ currentYear }} Vishesh Srivastava. All rights reserved.</p>
          <p>Built with ❤️ using Angular</p>
        </div>
      </div>
    </footer>
  `,
  styles: [`
    .footer {
      background: var(--color-bg-secondary);
      border-top: 1px solid var(--glass-border);
      padding: var(--spacing-3xl) 0 var(--spacing-lg);
    }

    .footer-content {
      display: grid;
      grid-template-columns: repeat(3, 1fr);
      gap: var(--spacing-2xl);
      margin-bottom: var(--spacing-2xl);
      padding-bottom: var(--spacing-2xl);
      border-bottom: 1px solid var(--glass-border);
    }

    .footer-section {
      h3 {
        font-size: var(--font-size-2xl);
        margin-bottom: var(--spacing-md);
      }

      h4 {
        font-size: var(--font-size-lg);
        margin-bottom: var(--spacing-md);
        color: var(--color-text-primary);
      }

      p {
        color: var(--color-text-muted);
        line-height: 1.6;
      }
    }

    .footer-links {
      list-style: none;
      padding: 0;

      li {
        margin-bottom: var(--spacing-sm);
      }

      a {
        color: var(--color-text-muted);
        transition: color var(--transition-base);

        &:hover {
          color: var(--color-accent-primary);
        }
      }
    }

    .social-links {
      display: flex;
      flex-direction: column;
      gap: var(--spacing-sm);
    }

    .social-link {
      color: var(--color-text-muted);
      text-decoration: none;
      transition: all var(--transition-base);
      position: relative;
      padding-left: 1.5rem;

      &::before {
        content: '→';
        position: absolute;
        left: 0;
        opacity: 0;
        transition: all var(--transition-base);
      }

      &:hover {
        color: var(--color-accent-primary);
        padding-left: 2rem;

        &::before {
          opacity: 1;
        }
      }
    }

    .footer-bottom {
      text-align: center;

      p {
        color: var(--color-text-muted);
        font-size: var(--font-size-sm);
        margin-bottom: var(--spacing-xs);
      }
    }

    /* Responsive */
    @media (max-width: 768px) {
      .footer-content {
        grid-template-columns: 1fr;
        gap: var(--spacing-xl);
      }

      .footer-section {
        text-align: center;
      }

      .social-links {
        align-items: center;
      }

      .social-link {
        padding-left: 0;

        &:hover {
          padding-left: 0;
        }

        &::before {
          display: none;
        }
      }
    }
  `]
})
export class FooterComponent {
  currentYear = new Date().getFullYear();
}
