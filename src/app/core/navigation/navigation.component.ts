import { Component, HostListener } from '@angular/core';
import { CommonModule } from '@angular/common';
import { slideInDown } from '../../shared/animations/animations';

@Component({
    selector: 'app-navigation',
    standalone: true,
    imports: [CommonModule],
    template: `
    <nav class="navbar" [class.scrolled]="isScrolled" @slideInDown>
      <div class="container nav-container">
        <!-- Logo -->
        <a href="#home" class="logo">
          <span class="gradient-text">Portfolio</span>
        </a>

        <!-- Desktop Menu -->
        <ul class="nav-menu" [class.active]="menuOpen">
          <li><a href="#home" (click)="scrollToSection('home')" [class.active]="activeSection === 'home'">Home</a></li>
          <li><a href="#about" (click)="scrollToSection('about')" [class.active]="activeSection === 'about'">About</a></li>
          <li><a href="#skills" (click)="scrollToSection('skills')" [class.active]="activeSection === 'skills'">Skills</a></li>
          <li><a href="#projects" (click)="scrollToSection('projects')" [class.active]="activeSection === 'projects'">Projects</a></li>
          <li><a href="#contact" (click)="scrollToSection('contact')" [class.active]="activeSection === 'contact'">Contact</a></li>
        </ul>

        <!-- Mobile Hamburger -->
        <button class="hamburger" (click)="toggleMenu()" [class.active]="menuOpen">
          <span></span>
          <span></span>
          <span></span>
        </button>
      </div>
    </nav>
  `,
    styles: [`
    .navbar {
      position: fixed;
      top: 0;
      left: 0;
      width: 100%;
      padding: 1.5rem 0;
      background: transparent;
      transition: all var(--transition-base);
      z-index: var(--z-sticky);
    }

    .navbar.scrolled {
      background: var(--glass-bg);
      backdrop-filter: var(--glass-blur);
      border-bottom: 1px solid var(--glass-border);
      padding: 1rem 0;
      box-shadow: var(--shadow-md);
    }

    .nav-container {
      display: flex;
      align-items: center;
      justify-content: space-between;
    }

    /* Logo */
    .logo {
      font-family: var(--font-family-heading);
      font-size: var(--font-size-2xl);
      font-weight: 800;
      text-decoration: none;
    }

    /* Desktop Menu */
    .nav-menu {
      display: flex;
      gap: 2rem;
      list-style: none;
    }

    .nav-menu li a {
      font-family: var(--font-family-heading);
      font-weight: 500;
      color: var(--color-text-secondary);
      text-decoration: none;
      transition: all var(--transition-base);
      position: relative;
      padding: 0.5rem 0;
    }

    .nav-menu li a::after {
      content: '';
      position: absolute;
      bottom: 0;
      left: 0;
      width: 0;
      height: 2px;
      background: var(--gradient-primary);
      transition: width var(--transition-base);
    }

    .nav-menu li a:hover,
    .nav-menu li a.active {
      color: var(--color-text-primary);
    }

    .nav-menu li a:hover::after,
    .nav-menu li a.active::after {
      width: 100%;
    }

    /* Mobile Hamburger */
    .hamburger {
      display: none;
      flex-direction: column;
      gap: 6px;
      background: transparent;
      border: none;
      cursor: pointer;
      padding: 0.5rem;
    }

    .hamburger span {
      width: 25px;
      height: 2px;
      background: var(--color-text-primary);
      transition: all var(--transition-base);
    }

    .hamburger.active span:nth-child(1) {
      transform: rotate(45deg) translate(8px, 8px);
    }

    .hamburger.active span:nth-child(2) {
      opacity: 0;
    }

    .hamburger.active span:nth-child(3) {
      transform: rotate(-45deg) translate(7px, -7px);
    }

    /* Mobile Responsive */
    @media (max-width: 768px) {
      .hamburger {
        display: flex;
      }

      .nav-menu {
        position: fixed;
        top: 70px;
        right: -100%;
        flex-direction: column;
        background: var(--glass-bg);
        backdrop-filter: var(--glass-blur);
        border: 1px solid var(--glass-border);
        border-radius: var(--radius-lg);
        padding: 2rem;
        gap: 1.5rem;
        transition: right var(--transition-base);
        box-shadow: var(--shadow-xl);
      }

      .nav-menu.active {
        right: 1rem;
      }

      .nav-menu li a {
        font-size: var(--font-size-lg);
      }
    }
  `],
    animations: [slideInDown]
})
export class NavigationComponent {
    isScrolled = false;
    menuOpen = false;
    activeSection = 'home';

    @HostListener('window:scroll', [])
    onWindowScroll() {
        this.isScrolled = window.scrollY > 50;
        this.updateActiveSection();
    }

    toggleMenu() {
        this.menuOpen = !this.menuOpen;
    }

    scrollToSection(sectionId: string) {
        const element = document.getElementById(sectionId);
        if (element) {
            element.scrollIntoView({ behavior: 'smooth' });
            this.menuOpen = false;
        }
    }

    updateActiveSection() {
        const sections = ['home', 'about', 'skills', 'projects', 'contact'];

        for (const sectionId of sections) {
            const element = document.getElementById(sectionId);
            if (element) {
                const rect = element.getBoundingClientRect();
                if (rect.top <= 100 && rect.bottom >= 100) {
                    this.activeSection = sectionId;
                    break;
                }
            }
        }
    }
}
