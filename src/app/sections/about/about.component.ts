import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ScrollAnimateDirective } from '../../shared/directives/scroll-animate.directive';

@Component({
  selector: 'app-about',
  standalone: true,
  imports: [CommonModule, ScrollAnimateDirective],
  template: `
    <section id="about" class="about-section section">
      <div class="container">
        <h2 class="section-title" appScrollAnimate>About Me</h2>
        
        <div class="about-content">
          <div class="about-image" appScrollAnimate>
            <div class="image-wrapper">
              <div class="image-placeholder">
                <svg width="200" height="200" viewBox="0 0 200 200">
                  <circle cx="100" cy="100" r="90" fill="url(#gradient)" />
                  <text x="100" y="115" text-anchor="middle" fill="white" font-size="60" font-weight="bold">VS</text>
                  <defs>
                    <linearGradient id="gradient" x1="0%" y1="0%" x2="100%" y2="100%">
                      <stop offset="0%" style="stop-color:#6366f1;stop-opacity:1" />
                      <stop offset="100%" style="stop-color:#ec4899;stop-opacity:1" />
                    </linearGradient>
                  </defs>
                </svg>
              </div>
            </div>
          </div>

          <div class="about-text" appScrollAnimate>
            <p class="lead">
              Java Backend Developer passionate about building scalable and efficient systems.
            </p>
            <p>
              I'm currently pursuing my Master of Computer Applications (MCA) at SRM University, Sonepat, 
              after completing my Bachelor's degree with a GPA of 9.05/10.0 (1st Rank) from United University, Prayagraj. 
              I specialize in backend development using Java, Spring Boot, and Hibernate, with hands-on experience 
              in building RESTful APIs and microservices.
            </p>
            <p>
              My expertise includes working with PostgreSQL and MySQL databases, implementing JWT-based authentication, 
              and following Agile methodologies. I'm also familiar with frontend technologies like Angular and Flutter, 
              and I'm always eager to learn new technologies and best practices.
            </p>

            <div class="stats">
              <div class="stat-item" appScrollAnimate>
                <h3 class="gradient-text">4+</h3>
                <p>Major Projects</p>
              </div>
              <div class="stat-item" appScrollAnimate>
                <h3 class="gradient-text">9.05</h3>
                <p>GPA (1st Rank)</p>
              </div>
              <div class="stat-item" appScrollAnimate>
                <h3 class="gradient-text">4+</h3>
                <p>Certifications</p>
              </div>
            </div>

            <button class="btn btn-primary">
              Download Resume
            </button>
          </div>
        </div>
      </div>
    </section>
  `,
  styles: [`
    .about-section {
      background: var(--gradient-secondary);
    }

    .section-title {
      text-align: center;
      margin-bottom: var(--spacing-3xl);
      position: relative;
      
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

    .about-content {
      display: grid;
      grid-template-columns: 1fr 2fr;
      gap: var(--spacing-3xl);
      align-items: center;
    }

    /* Image */
    .about-image {
      text-align: center;
    }

    .image-wrapper {
      position: relative;
      display: inline-block;
      
      &::before {
        content: '';
        position: absolute;
        inset: -10px;
        background: var(--gradient-primary);
        border-radius: 50%;
        filter: blur(20px);
        opacity: 0.5;
        z-index: -1;
      }
    }

    .image-placeholder {
      width: 200px;
      height: 200px;
      border-radius: 50%;
      overflow: hidden;
      border: 4px solid var(--glass-border);
      transition: transform var(--transition-base);
      
      &:hover {
        transform: scale(1.05);
      }
    }

    /* Text */
    .about-text {
      .lead {
        font-size: var(--font-size-xl);
        color: var(--color-text-primary);
        font-weight: 600;
        margin-bottom: var(--spacing-lg);
      }

      p {
        line-height: 1.8;
        margin-bottom: var(--spacing-md);
      }
    }

    /* Stats */
    .stats {
      display: grid;
      grid-template-columns: repeat(3, 1fr);
      gap: var(--spacing-lg);
      margin: var(--spacing-2xl) 0;
    }

    .stat-item {
      text-align: center;
      padding: var(--spacing-md);
      background: var(--glass-bg);
      border: 1px solid var(--glass-border);
      border-radius: var(--radius-lg);
      transition: all var(--transition-base);
      
      &:hover {
        transform: translateY(-4px);
        box-shadow: var(--shadow-glow);
      }

      h3 {
        font-size: var(--font-size-4xl);
        margin-bottom: 0.5rem;
      }

      p {
        font-size: var(--font-size-sm);
        color: var(--color-text-muted);
        margin: 0;
      }
    }

    /* Responsive */
    @media (max-width: 968px) {
      .about-content {
        grid-template-columns: 1fr;
        gap: var(--spacing-2xl);
      }

      .stats {
        grid-template-columns: 1fr;
      }
    }

    @media (max-width: 768px) {
      .image-placeholder {
        width: 150px;
        height: 150px;
      }

      .stats {
        gap: var(--spacing-md);
      }
    }
  `]
})
export class AboutComponent { }
