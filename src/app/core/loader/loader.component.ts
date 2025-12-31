import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { LoaderService } from '../../shared/services/loader.service';
import { fadeIn, scaleIn } from '../../shared/animations/animations';

@Component({
    selector: 'app-loader',
    standalone: true,
    imports: [CommonModule],
    template: `
    <div class="loader-wrapper" *ngIf="isLoading" @fadeIn>
      <div class="loader-content">
        <!-- Pulse Loader -->
        <div class="pulse-loader">
          <div class="pulse-circle" [style.animation-delay]="'0s'"></div>
          <div class="pulse-circle" [style.animation-delay]="'0.2s'"></div>
          <div class="pulse-circle" [style.animation-delay]="'0.4s'"></div>
        </div>
        
        <!-- Loading Text -->
        <p class="loading-text">Loading Portfolio...</p>
        
        <!-- Progress Bar -->
        <div class="progress-bar">
          <div class="progress-fill"></div>
        </div>
      </div>
    </div>
  `,
    styles: [`
    .loader-wrapper {
      position: fixed;
      top: 0;
      left: 0;
      width: 100vw;
      height: 100vh;
      background: var(--color-bg-primary);
      display: flex;
      align-items: center;
      justify-content: center;
      z-index: 9999;
    }

    .loader-content {
      text-align: center;
    }

    /* Pulse Loader */
    .pulse-loader {
      display: flex;
      gap: 1rem;
      justify-content: center;
      margin-bottom: 2rem;
    }

    .pulse-circle {
      width: 20px;
      height: 20px;
      border-radius: 50%;
      background: var(--gradient-primary);
      animation: pulse 1.5s ease-in-out infinite;
    }

    @keyframes pulse {
      0%, 100% {
        transform: scale(0.8);
        opacity: 0.5;
      }
      50% {
        transform: scale(1.2);
        opacity: 1;
      }
    }

    /* Loading Text */
    .loading-text {
      font-family: var(--font-family-heading);
      font-size: var(--font-size-xl);
      background: var(--gradient-primary);
      -webkit-background-clip: text;
      -webkit-text-fill-color: transparent;
      background-clip: text;
      margin-bottom: 1.5rem;
      animation: shimmer 2s infinite;
    }

    @keyframes shimmer {
      0% { opacity: 0.6; }
      50% { opacity: 1; }
      100% { opacity: 0.6; }
    }

    /* Progress Bar */
    .progress-bar {
      width: 300px;
      height: 4px;
      background: var(--color-bg-tertiary);
      border-radius: var(--radius-full);
      overflow: hidden;
      margin: 0 auto;
    }

    .progress-fill {
      height: 100%;
      background: var(--gradient-primary);
      border-radius: var(--radius-full);
      animation: progress 2s ease-in-out infinite;
    }

    @keyframes progress {
      0% {
        width: 0%;
        transform: translateX(0);
      }
      50% {
        width: 70%;
      }
      100% {
        width: 100%;
        transform: translateX(100%);
      }
    }

    @media (max-width: 768px) {
      .progress-bar {
        width: 200px;
      }
    }
  `],
    animations: [fadeIn, scaleIn]
})
export class LoaderComponent implements OnInit {
    isLoading = false;

    constructor(private loaderService: LoaderService) { }

    ngOnInit() {
        this.loaderService.loading$.subscribe(loading => {
            this.isLoading = loading;
        });
    }
}
