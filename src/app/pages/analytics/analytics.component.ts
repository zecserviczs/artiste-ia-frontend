import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatCardModule } from '@angular/material/card';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';
import { MatTabsModule } from '@angular/material/tabs';
import { MatChipsModule } from '@angular/material/chips';
import { MatProgressBarModule } from '@angular/material/progress-bar';
import { MatListModule } from '@angular/material/list';
import { MatDividerModule } from '@angular/material/divider';

@Component({
  selector: 'app-analytics',
  standalone: true,
  imports: [
    CommonModule,
    MatCardModule,
    MatIconModule,
    MatButtonModule,
    MatTabsModule,
    MatChipsModule,
    MatProgressBarModule,
    MatListModule,
    MatDividerModule
  ],
  templateUrl: './analytics.component.html',
  styleUrls: ['./analytics.component.scss']
})
export class AnalyticsComponent implements OnInit {
  selectedTab = 0;

  // Analytics Data
  totalRevenue = 125000;
  monthlyGrowth = 15.3;
  totalCampaigns = 31;
  activeArtists = 12;
  avgEngagement = 8.2;
  topGenre = 'Hip-Hop';

  // Performance Metrics
  performanceMetrics = [
    { label: 'Revenus Totaux', value: '125,000€', growth: '+15.3%', trend: 'up' },
    { label: 'Campagnes Actives', value: '8', growth: '+2', trend: 'up' },
    { label: 'Engagement Moyen', value: '8.2%', growth: '+0.5%', trend: 'up' },
    { label: 'Nouveaux Partenaires', value: '3', growth: '+1', trend: 'up' }
  ];

  // Top Performing Artists
  topArtists = [
    { name: 'Alex Rivera', revenue: 45000, growth: 12, engagement: 8.2 },
    { name: 'Maya Chen', revenue: 38000, growth: 18, engagement: 9.1 },
    { name: 'Jordan Smith', revenue: 52000, growth: 8, engagement: 7.5 }
  ];

  // Genre Performance
  genrePerformance = [
    { genre: 'Hip-Hop', percentage: 35, revenue: 45000 },
    { genre: 'Indie Pop', percentage: 25, revenue: 32000 },
    { genre: 'Electronic', percentage: 20, revenue: 25000 },
    { genre: 'R&B', percentage: 20, revenue: 23000 }
  ];

  // Campaign Performance
  campaignPerformance = [
    { name: 'Nike Air Max', brand: 'Nike', artist: 'Alex Rivera', roi: 180, status: 'active' },
    { name: 'Spotify Playlist', brand: 'Spotify', artist: 'Maya Chen', roi: 220, status: 'completed' },
    { name: 'Apple Music', brand: 'Apple', artist: 'Jordan Smith', roi: 150, status: 'active' }
  ];

  constructor() { }

  ngOnInit(): void {
  }

  getTrendIcon(trend: string): string {
    return trend === 'up' ? 'trending_up' : 'trending_down';
  }

  getTrendColor(trend: string): string {
    return trend === 'up' ? 'green' : 'red';
  }

  formatCurrency(amount: number): string {
    return new Intl.NumberFormat('fr-FR', {
      style: 'currency',
      currency: 'EUR'
    }).format(amount);
  }

  getStatusColor(status: string): string {
    switch (status) {
      case 'active': return 'primary';
      case 'completed': return 'accent';
      case 'pending': return 'warn';
      default: return 'primary';
    }
  }
}
