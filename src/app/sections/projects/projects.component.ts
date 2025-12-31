import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ScrollAnimateDirective } from '../../shared/directives/scroll-animate.directive';

interface Project {
  id: number;
  title: string;
  description: string;
  tags: string[];
  image: string;
  demoLink?: string;
  githubLink?: string;
}

@Component({
  selector: 'app-projects',
  standalone: true,
  imports: [CommonModule, ScrollAnimateDirective],
  template: `
    <section id="projects" class="projects-section section">
      <div class="container">
        <h2 class="section-title" appScrollAnimate>Featured Projects</h2>

        <!-- Filter Buttons -->
        <div class="filter-buttons" appScrollAnimate>
          <button 
            *ngFor="let filter of filters" 
            class="filter-btn"
            [class.active]="activeFilter === filter"
            (click)="activeFilter = filter">
            {{ filter }}
          </button>
        </div>

        <!-- Projects Grid -->
        <div class="projects-grid">
          <div 
            *ngFor="let project of filteredProjects" 
            class="project-card glass-card"
            appScrollAnimate>
            
            <!-- Project Image Placeholder -->
            <div class="project-image">
              <div class="image-placeholder">
                <span>{{ project.title.charAt(0) }}</span>
              </div>
              <div class="project-overlay">
                <button class="overlay-btn" *ngIf="project.demoLink">
                  <span>Live Demo</span>
                </button>
                <button class="overlay-btn" *ngIf="project.githubLink">
                  <span>GitHub</span>
                </button>
              </div>
            </div>

            <!-- Project Info -->
            <div class="project-info">
              <h3>{{ project.title }}</h3>
              <p>{{ project.description }}</p>
              
              <div class="project-tags">
                <span *ngFor="let tag of project.tags" class="tag">{{ tag }}</span>
              </div>
            </div>
          </div>
        </div>

        <!-- Load More Button -->
        <div class="load-more" appScrollAnimate>
          <button class="btn btn-outline">View All Projects</button>
        </div>
      </div>
    </section>
  `,
  styles: [`
    .projects-section {
      background: var(--gradient-secondary);
    }

    .section-title {
      text-align: center;
      margin-bottom: var(--spacing-2xl);
      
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

    /* Filter Buttons */
    .filter-buttons {
      display: flex;
      justify-content: center;
      gap: 1rem;
      margin-bottom: var(--spacing-3xl);
      flex-wrap: wrap;
    }

    .filter-btn {
      padding: 0.75rem 1.5rem;
      background: var(--glass-bg);
      border: 1px solid var(--glass-border);
      border-radius: var(--radius-full);
      color: var(--color-text-secondary);
      font-family: var(--font-family-heading);
      font-weight: 600;
      cursor: pointer;
      transition: all var(--transition-base);
      
      &:hover {
        color: var(--color-text-primary);
        border-color: var(--color-accent-primary);
      }

      &.active {
        background: var(--gradient-primary);
        color: white;
        border-color: transparent;
      }
    }

    /* Projects Grid */
    .projects-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(320px, 1fr));
      gap: var(--spacing-xl);
      margin-bottom: var(--spacing-2xl);
    }

    .project-card {
      overflow: hidden;
      padding: 0;
      cursor: pointer;
    }

    /* Project Image */
    .project-image {
      position: relative;
      height: 240px;
      overflow: hidden;
      background: var(--color-bg-tertiary);
    }

    .image-placeholder {
      width: 100%;
      height: 100%;
      display: flex;
      align-items: center;
      justify-content: center;
      background: var(--gradient-primary);
      
      span {
        font-size: 5rem;
        font-weight: 800;
        color: white;
        opacity: 0.3;
      }
    }

    .project-overlay {
      position: absolute;
      inset: 0;
      background: rgba(10, 10, 15, 0.9);
      display: flex;
      align-items: center;
      justify-content: center;
      gap: 1rem;
      opacity: 0;
      transition: opacity var(--transition-base);
    }

    .project-card:hover .project-overlay {
      opacity: 1;
    }

    .overlay-btn {
      padding: 0.75rem 1.5rem;
      background: var(--gradient-primary);
      color: white;
      border: none;
      border-radius: var(--radius-full);
      font-family: var(--font-family-heading);
      font-weight: 600;
      cursor: pointer;
      transition: all var(--transition-base);
      
      &:hover {
        transform: translateY(-2px);
        box-shadow: var(--shadow-glow);
      }
    }

    /* Project Info */
    .project-info {
      padding: var(--spacing-lg);

      h3 {
        font-size: var(--font-size-xl);
        margin-bottom: var(--spacing-sm);
      }

      p {
        color: var(--color-text-muted);
        margin-bottom: var(--spacing-md);
        line-height: 1.6;
      }
    }

    .project-tags {
      display: flex;
      flex-wrap: wrap;
      gap: 0.5rem;
    }

    .tag {
      padding: 0.25rem 0.75rem;
      background: var(--color-bg-tertiary);
      color: var(--color-accent-primary);
      border-radius: var(--radius-full);
      font-size: var(--font-size-xs);
      font-weight: 600;
    }

    /* Load More */
    .load-more {
      text-align: center;
    }

    /* Responsive */
    @media (max-width: 768px) {
      .projects-grid {
        grid-template-columns: 1fr;
      }

      .filter-buttons {
        gap: 0.5rem;
      }

      .filter-btn {
        padding: 0.5rem 1rem;
        font-size: var(--font-size-sm);
      }
    }
  `]
})
export class ProjectsComponent {
  activeFilter = 'All';
  filters = ['All', 'Java', 'Python', 'Web'];

  projects: Project[] = [
    {
      id: 1,
      title: 'FlowForge — Automated Job Application Portal',
      description: 'Worked as Java Backend Intern developing RESTful APIs using Spring Boot. Implemented keyword-matching logic achieving 92% job description alignment. Processed 1,500+ job listings/day.',
      tags: ['Java', 'Spring Boot', 'PostgreSQL', 'Python', 'Flask'],
      image: '',
      githubLink: '#'
    },
    {
      id: 2,
      title: 'ShelfSync — Inventory Management System',
      description: 'Designed backend modules using Core Java and OOP principles. Built secure REST APIs with JWT-based authentication and role-based access control. Optimized SQL queries improving performance by 55%.',
      tags: ['Java', 'Spring Boot', 'Microservices', 'PostgreSQL'],
      image: '',
      githubLink: '#'
    },
    {
      id: 3,
      title: 'CafeEase — Cafe Management System',
      description: 'Developed backend services for order and inventory workflows using Spring Boot. Applied object-oriented design principles to ensure modular and maintainable code.',
      tags: ['Java', 'Spring Boot', 'PostgreSQL'],
      image: '',
      githubLink: '#'
    },
    {
      id: 4,
      title: 'TrackNinja — Smart Location Safety Platform',
      description: 'Built backend services processing 10,000+ geolocation records. Implemented alert routing and notification logic for emergency response use cases.',
      tags: ['Python', 'Django', 'REST APIs'],
      image: '',
      githubLink: '#'
    },
    {
      id: 5,
      title: 'Portfolio Website',
      description: 'Modern portfolio template with dynamic animations, dark mode, and glassmorphism design.',
      tags: ['Angular', 'TypeScript', 'SCSS'],
      image: '',
      githubLink: 'https://github.com/Vishesh96'
    }
  ];

  get filteredProjects(): Project[] {
    if (this.activeFilter === 'All') {
      return this.projects;
    }
    return this.projects.filter(project =>
      project.tags.some(tag => tag.toLowerCase().includes(this.activeFilter.toLowerCase()))
    );
  }
}
