import { Component, OnInit } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { CommonModule } from '@angular/common';
import { LoaderComponent } from './core/loader/loader.component';
import { NavigationComponent } from './core/navigation/navigation.component';
import { FooterComponent } from './core/footer/footer.component';
import { LoaderService } from './shared/services/loader.service';

@Component({
    selector: 'app-root',
    standalone: true,
    imports: [
        CommonModule,
        RouterOutlet,
        LoaderComponent,
        NavigationComponent,
        FooterComponent
    ],
    template: `
    <div class="app-wrapper">
      <!-- Loader -->
      <app-loader></app-loader>
      
      <!-- Navigation -->
      <app-navigation></app-navigation>
      
      <!-- Main Content -->
      <main class="main-content">
        <router-outlet></router-outlet>
      </main>
      
      <!-- Footer -->
      <app-footer></app-footer>
    </div>
  `,
    styles: [`
    .app-wrapper {
      min-height: 100vh;
      display: flex;
      flex-direction: column;
    }

    .main-content {
      flex: 1;
      padding-top: 70px; // Account for fixed navbar
    }
  `]
})
export class AppComponent implements OnInit {
    title = 'portfolio';

    constructor(private loaderService: LoaderService) { }

    ngOnInit() {
        // Simulate initial page load
        this.loaderService.simulateLoading(2500);
    }
}
