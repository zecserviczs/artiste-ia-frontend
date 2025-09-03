import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    redirectTo: '/dashboard',
    pathMatch: 'full'
  },
  {
    path: 'dashboard',
    loadComponent: () => import('./pages/dashboard/dashboard.component').then(m => m.DashboardComponent)
  },
  {
    path: 'artists',
    loadComponent: () => import('./pages/artists/artists.component').then(m => m.ArtistsComponent)
  },
  {
    path: 'brands',
    loadComponent: () => import('./pages/brands/brands.component').then(m => m.BrandsComponent)
  },
  {
    path: 'campaigns',
    loadComponent: () => import('./pages/campaigns/campaigns.component').then(m => m.CampaignsComponent)
  },
  {
    path: 'ai-recommendations',
    loadComponent: () => import('./pages/ai-recommendations/ai-recommendations.component').then(m => m.AiRecommendationsComponent)
  },
  {
    path: 'analytics',
    loadComponent: () => import('./pages/analytics/analytics.component').then(m => m.AnalyticsComponent)
  },
  {
    path: '**',
    redirectTo: '/dashboard'
  }
];