import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { fadeIn, slideInUp, bounce } from '../../shared/animations/animations';

@Component({
  selector: 'app-hero',
  standalone: true,
  imports: [CommonModule],
  template: `
    <section id="home" class="hero-section">
      <!-- Animated Background -->
      <div class="animated-bg">
        <div class="floating-shape shape-1"></div>
        <div class="floating-shape shape-2"></div>
        <div class="floating-shape shape-3"></div>
      </div>

      <div class="container hero-content">
        <div class="hero-text" @fadeIn>
          <p class="greeting" @slideInUp>Hello, I'm</p>
          <h1 class="hero-title">
            <span class="gradient-text typing-text">{{ displayedText }}<span class="cursor">|</span></span>
          </h1>
          <p class="hero-subtitle" @slideInUp>
            Java Intern | Software Engineering Intern | Backend Developer
          </p>
          <p class="hero-description">
            Motivated Java Intern with a strong foundation in Core Java, Spring Boot, and backend development. 
            Hands-on experience in building RESTful APIs, microservices, and database optimization.
          </p>
          
          <div class="cta-buttons">
            <button class="btn btn-primary" @bounce>
              View My Work
            </button>
            <button class="btn btn-outline">
              Contact Me
            </button>
          </div>
        </div>

        <!-- Scroll Indicator -->
        <div class="scroll-indicator">
          <div class="mouse">
            <div class="wheel"></div>
          </div>
          <p>Scroll Down</p>
        </div>
      </div>
    </section>
  `,
  styles: [`
    .hero-section {
      min-height: 100vh;
      display: flex;
      align-items: center;
      justify-content: center;
      position: relative;
      overflow: hidden;
      background: var(--color-bg-primary);
      padding: 6rem 0 3rem;
    }

    /* Animated Background */
    .animated-bg {
      position: absolute;
      top: 0;
      left: 0;
      width: 100%;
      height: 100%;
      z-index: 0;
      overflow: hidden;
    }

    .floating-shape {
      position: absolute;
      border-radius: 50%;
      filter: blur(80px);
      opacity: 0.3;
    }

    .shape-1 {
      width: 400px;
      height: 400px;
      background: var(--color-accent-primary);
      top: -100px;
      right: -100px;
      animation: float 20s ease-in-out infinite;
    }

    .shape-2 {
      width: 300px;
      height: 300px;
      background: var(--color-accent-secondary);
      bottom: -50px;
      left: -50px;
      animation: float 25s ease-in-out infinite reverse;
    }

    .shape-3 {
      width: 250px;
      height: 250px;
      background: var(--color-accent-tertiary);
      top: 50%;
      left: 50%;
      transform: translate(-50%, -50%);
      animation: float 30s ease-in-out infinite;
    }

    @keyframes float {
      0%, 100% { transform: translate(0, 0) rotate(0deg); }
      33% { transform: translate(50px, -50px) rotate(120deg); }
      66% { transform: translate(-30px, 30px) rotate(240deg); }
    }

    /* Hero Content */
    .hero-content {
      position: relative;
      z-index: 1;
      text-align: center;
    }

    .greeting {
      font-size: var(--font-size-lg);
      color: var(--color-text-secondary);
      margin-bottom: 1rem;
      font-weight: 500;
    }

    .hero-title {
      font-size: var(--font-size-6xl);
      margin-bottom: 1.5rem;
      line-height: 1.1;
    }

    .typing-text {
      display: inline-block;
    }

    .cursor {
      animation: blink 1s infinite;
    }

    @keyframes blink {
      0%, 50% { opacity: 1; }
      51%, 100% { opacity: 0; }
    }

    .hero-subtitle {
      font-size: var(--font-size-xl);
      color: var(--color-text-secondary);
      margin-bottom: 1.5rem;
      font-weight: 600;
    }

    .hero-description {
      font-size: var(--font-size-lg);
      color: var(--color-text-muted);
      max-width: 600px;
      margin: 0 auto 3rem;
    }

    /* CTA Buttons */
    .cta-buttons {
      display: flex;
      gap: 1rem;
      justify-content: center;
      flex-wrap: wrap;
    }

    /* Scroll Indicator */
    .scroll-indicator {
      position: absolute;
      bottom: 2rem;
      left: 50%;
      transform: translateX(-50%);
      text-align: center;
      animation: bounce-indicator 2s infinite;
    }

    @keyframes bounce-indicator {
      0%, 20%, 50%, 80%, 100% { transform: translateX(-50%) translateY(0); }
      40% { transform: translateX(-50%) translateY(-10px); }
      60% { transform: translateX(-50%) translateY(-5px); }
    }

    .mouse {
      width: 24px;
      height: 40px;
      border: 2px solid var(--color-accent-primary);
      border-radius: 15px;
      margin: 0 auto 0.5rem;
      position: relative;
    }

    .wheel {
      width: 4px;
      height: 8px;
      background: var(--color-accent-primary);
      border-radius: 2px;
      position: absolute;
      top: 8px;
      left: 50%;
      transform: translateX(-50%);
      animation: scroll-wheel 1.5s infinite;
    }

    @keyframes scroll-wheel {
      0% { top: 8px; opacity: 1; }
      100% { top: 24px; opacity: 0; }
    }

    .scroll-indicator p {
      font-size: var(--font-size-sm);
      color: var(--color-text-muted);
      margin: 0;
    }

    /* Responsive */
    @media (max-width: 768px) {
      .hero-section {
        padding: 5rem 0 2rem;
      }

      .hero-title {
        font-size: var(--font-size-4xl);
      }

      .hero-subtitle {
        font-size: var(--font-size-lg);
      }

      .cta-buttons {
        flex-direction: column;
        align-items: center;
      }

      .btn {
        width: 100%;
        max-width: 300px;
      }

      .floating-shape {
        filter: blur(60px);
      }
    }
  `],
  animations: [fadeIn, slideInUp, bounce]
})
export class HeroComponent {
  fullText = 'Vishesh Srivastava';
  displayedText = '';
  private typingSpeed = 150;

  ngOnInit() {
    this.typeText();
  }

  private typeText() {
    let index = 0;
    const interval = setInterval(() => {
      if (index < this.fullText.length) {
        this.displayedText += this.fullText.charAt(index);
        index++;
      } else {
        clearInterval(interval);
      }
    }, this.typingSpeed);
  }
}
