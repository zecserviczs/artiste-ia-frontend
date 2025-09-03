import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatCardModule } from '@angular/material/card';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';
import { MatGridListModule } from '@angular/material/grid-list';
import { MatProgressBarModule } from '@angular/material/progress-bar';
import { MatChipsModule } from '@angular/material/chips';
import { MatListModule } from '@angular/material/list';
import { MatDividerModule } from '@angular/material/divider';
import { RouterModule } from '@angular/router';

interface DashboardStats {
  totalArtists: number;
  totalBrands: number;
  activeCampaigns: number;
  totalRevenue: number;
  monthlyGrowth: number;
  aiRecommendations: number;
}

interface RecentActivity {
  id: string;
  type: 'campaign' | 'brand' | 'artist' | 'ai';
  title: string;
  description: string;
  timestamp: Date;
  status: 'success' | 'warning' | 'info';
}

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [
    CommonModule,
    MatCardModule,
    MatIconModule,
    MatButtonModule,
    MatGridListModule,
    MatProgressBarModule,
    MatChipsModule,
    MatListModule,
    MatDividerModule,
    RouterModule
  ],
  templateUrl: './dashboard.component.html',
  styleUrls: ['./dashboard.component.scss']
})
export class DashboardComponent implements OnInit {
  stats: DashboardStats = {
    totalArtists: 12,
    totalBrands: 45,
    activeCampaigns: 8,
    totalRevenue: 125000,
    monthlyGrowth: 15.3,
    aiRecommendations: 23
  };

  recentActivities: RecentActivity[] = [
    {
      id: '1',
      type: 'campaign',
      title: 'Nouvelle campagne Nike',
      description: 'Campagne de 3 mois pour la promotion de chaussures de sport',
      timestamp: new Date(Date.now() - 2 * 60 * 60 * 1000),
      status: 'success'
    },
    {
      id: '2',
      type: 'ai',
      title: 'Recommandations IA mises à jour',
      description: '5 nouvelles marques identifiées pour vos artistes',
      timestamp: new Date(Date.now() - 4 * 60 * 60 * 1000),
      status: 'info'
    },
    {
      id: '3',
      type: 'brand',
      title: 'Apple Music en attente',
      description: 'Proposition de collaboration en cours de validation',
      timestamp: new Date(Date.now() - 6 * 60 * 60 * 1000),
      status: 'warning'
    },
    {
      id: '4',
      type: 'artist',
      title: 'Nouveau profil artiste',
      description: 'L\'artiste "Maya" a été ajouté à la plateforme',
      timestamp: new Date(Date.now() - 8 * 60 * 60 * 1000),
      status: 'success'
    }
  ];

  topPerformingArtists = [
    { name: 'Alex Rivera', followers: 2.5, engagement: 8.2, revenue: 45000 },
    { name: 'Maya Chen', followers: 1.8, engagement: 9.1, revenue: 38000 },
    { name: 'Jordan Smith', followers: 3.2, engagement: 7.5, revenue: 52000 }
  ];

  upcomingCampaigns = [
    { brand: 'Spotify', artist: 'Alex Rivera', startDate: '2024-01-15', budget: 25000 },
    { brand: 'Adidas', artist: 'Maya Chen', startDate: '2024-01-20', budget: 18000 },
    { brand: 'Samsung', artist: 'Jordan Smith', startDate: '2024-01-25', budget: 32000 }
  ];

  constructor() { }

  ngOnInit(): void {
    // Simulation de chargement de données
    this.loadDashboardData();
  }

  private loadDashboardData(): void {
    // Ici, vous feriez appel à votre service backend
    console.log('Chargement des données du dashboard...');
  }

  getStatusIcon(status: string): string {
    switch (status) {
      case 'success': return 'check_circle';
      case 'warning': return 'warning';
      case 'info': return 'info';
      default: return 'help';
    }
  }

  getStatusColor(status: string): string {
    switch (status) {
      case 'success': return 'green';
      case 'warning': return 'orange';
      case 'info': return 'blue';
      default: return 'gray';
    }
  }

  formatCurrency(amount: number): string {
    return new Intl.NumberFormat('fr-FR', {
      style: 'currency',
      currency: 'EUR'
    }).format(amount);
  }

  formatNumber(num: number): string {
    if (num >= 1000000) {
      return (num / 1000000).toFixed(1) + 'M';
    } else if (num >= 1000) {
      return (num / 1000).toFixed(1) + 'K';
    }
    return num.toString();
  }

  getTimeAgo(date: Date): string {
    const now = new Date();
    const diffInHours = Math.floor((now.getTime() - date.getTime()) / (1000 * 60 * 60));
    
    if (diffInHours < 1) return 'Il y a moins d\'une heure';
    if (diffInHours < 24) return `Il y a ${diffInHours} heure${diffInHours > 1 ? 's' : ''}`;
    
    const diffInDays = Math.floor(diffInHours / 24);
    return `Il y a ${diffInDays} jour${diffInDays > 1 ? 's' : ''}`;
  }
}
