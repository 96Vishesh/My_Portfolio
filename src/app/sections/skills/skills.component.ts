import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ScrollAnimateDirective } from '../../shared/directives/scroll-animate.directive';

interface Skill {
  name: string;
  level: number;
  category: string;
}

@Component({
  selector: 'app-skills',
  standalone: true,
  imports: [CommonModule, ScrollAnimateDirective],
  template: `
    <section id="skills" class="skills-section section">
      <div class="container">
        <h2 class="section-title" appScrollAnimate>Skills & Expertise</h2>

        <!-- Category Tabs -->
        <div class="category-tabs" appScrollAnimate>
          <button 
            *ngFor="let category of categories" 
            class="tab-btn"
            [class.active]="activeCategory === category"
            (click)="activeCategory = category">
            {{ category }}
          </button>
        </div>

        <!-- Skills Grid -->
        <div class="skills-grid">
          <div 
            *ngFor="let skill of filteredSkills" 
            class="skill-card glass-card"
            appScrollAnimate>
            <div class="skill-icon">
              <span class="icon-placeholder">{{ skill.name.charAt(0) }}</span>
            </div>
            <h3>{{ skill.name }}</h3>
            <div class="progress-bar-wrapper">
              <div class="progress-bar-fill" [style.width.%]="skill.level"></div>
            </div>
            <span class="skill-level">{{ skill.level }}%</span>
          </div>
        </div>
      </div>
    </section>
  `,
  styles: [`
    .skills-section {
      background: var(--color-bg-primary);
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

    /* Category Tabs */
    .category-tabs {
      display: flex;
      justify-content: center;
      gap: 1rem;
      margin-bottom: var(--spacing-3xl);
      flex-wrap: wrap;
    }

    .tab-btn {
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

    /* Skills Grid */
    .skills-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
      gap: var(--spacing-lg);
    }

    .skill-card {
      text-align: center;
      padding: var(--spacing-xl);
    }

    .skill-icon {
      width: 80px;
      height: 80px;
      margin: 0 auto var(--spacing-md);
      background: var(--gradient-primary);
      border-radius: var(--radius-lg);
      display: flex;
      align-items: center;
      justify-content: center;
      
      .icon-placeholder {
        font-size: var(--font-size-3xl);
        font-weight: 700;
        color: white;
      }
    }

    h3 {
      margin-bottom: var(--spacing-md);
      font-size: var(--font-size-xl);
    }

    .progress-bar-wrapper {
      width: 100%;
      height: 8px;
      background: var(--color-bg-tertiary);
      border-radius: var(--radius-full);
      overflow: hidden;
      margin-bottom: var(--spacing-sm);
    }

    .progress-bar-fill {
      height: 100%;
      background: var(--gradient-primary);
      border-radius: var(--radius-full);
      transition: width 1s ease-out;
    }

    .skill-level {
      font-size: var(--font-size-sm);
      color: var(--color-text-muted);
      font-weight: 600;
    }

    /* Responsive */
    @media (max-width: 768px) {
      .skills-grid {
        grid-template-columns: 1fr;
      }

      .category-tabs {
        gap: 0.5rem;
      }

      .tab-btn {
        padding: 0.5rem 1rem;
        font-size: var(--font-size-sm);
      }
    }
  `]
})
export class SkillsComponent {
  activeCategory = 'All';
  categories = ['All', 'Frontend', 'Backend', 'Tools'];

  skills: Skill[] = [
    // Programming & Backend
    { name: 'Java (Core Java)', level: 90, category: 'Backend' },
    { name: 'Spring Boot', level: 90, category: 'Backend' },
    { name: 'Hibernate/JPA', level: 85, category: 'Backend' },
    { name: 'RESTful APIs', level: 90, category: 'Backend' },
    { name: 'Microservices', level: 80, category: 'Backend' },
    { name: 'Python', level: 75, category: 'Backend' },
    { name: 'Django/Flask', level: 70, category: 'Backend' },

    // Databases
    { name: 'PostgreSQL', level: 85, category: 'Backend' },
    { name: 'MySQL', level: 85, category: 'Backend' },
    { name: 'SQL', level: 90, category: 'Backend' },

    // Frontend
    { name: 'Angular', level: 75, category: 'Frontend' },
    { name: 'TypeScript', level: 80, category: 'Frontend' },
    { name: 'JavaScript', level: 80, category: 'Frontend' },
    { name: 'HTML/CSS', level: 85, category: 'Frontend' },
    { name: 'Flutter', level: 65, category: 'Frontend' },

    // Tools & DevOps
    { name: 'Git/GitHub', level: 90, category: 'Tools' },
    { name: 'Maven', level: 85, category: 'Tools' },
    { name: 'Docker', level: 75, category: 'Tools' },
    { name: 'Postman', level: 90, category: 'Tools' },
    { name: 'Swagger/OpenAPI', level: 80, category: 'Tools' },
    { name: 'JUnit/Mockito', level: 80, category: 'Tools' },
  ];

  get filteredSkills(): Skill[] {
    if (this.activeCategory === 'All') {
      return this.skills;
    }
    return this.skills.filter(skill => skill.category === this.activeCategory);
  }
}
