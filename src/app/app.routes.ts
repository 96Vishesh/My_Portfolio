import { Routes } from '@angular/router';

export const routes: Routes = [
    // All sections are on the same page (single page application)
    { path: '', redirectTo: '/home', pathMatch: 'full' },
    { path: 'home', loadComponent: () => import('./pages/home/home.component').then(m => m.HomeComponent) },
    { path: '**', redirectTo: '/home' }
];
