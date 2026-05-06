import { Routes } from '@angular/router';
import { Home } from './pages/home/home';

export const routes: Routes = [
  { path: '', component: Home },
  { path: 'services', loadComponent: () => import('./pages/services/services-page').then(m => m.ServicesPageComponent) },
  { path: 'portfolio', loadComponent: () => import('./pages/portfolio/portfolio-page').then(m => m.PortfolioPageComponent) }
];
