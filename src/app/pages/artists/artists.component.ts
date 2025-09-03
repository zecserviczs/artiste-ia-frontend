import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatCardModule } from '@angular/material/card';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';
import { MatTableModule } from '@angular/material/table';
import { MatPaginatorModule } from '@angular/material/paginator';
import { MatSortModule } from '@angular/material/sort';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatChipsModule } from '@angular/material/chips';
import { MatMenuModule } from '@angular/material/menu';
import { MatDialogModule } from '@angular/material/dialog';
import { MatDividerModule } from '@angular/material/divider';
import { FormsModule } from '@angular/forms';

interface Artist {
  id: string;
  name: string;
  genre: string;
  followers: number;
  engagement: number;
  revenue: number;
  status: 'active' | 'inactive' | 'pending';
  socialMedia: {
    instagram: string;
    tiktok: string;
    youtube: string;
    spotify: string;
  };
  lastActivity: Date;
  totalCampaigns: number;
  avgCampaignValue: number;
}

@Component({
  selector: 'app-artists',
  standalone: true,
  imports: [
    CommonModule,
    MatCardModule,
    MatIconModule,
    MatButtonModule,
    MatTableModule,
    MatPaginatorModule,
    MatSortModule,
    MatFormFieldModule,
    MatInputModule,
    MatChipsModule,
    MatMenuModule,
    MatDialogModule,
    MatDividerModule,
    FormsModule
  ],
  templateUrl: './artists.component.html',
  styleUrls: ['./artists.component.scss']
})
export class ArtistsComponent implements OnInit {
  displayedColumns: string[] = ['name', 'genre', 'followers', 'engagement', 'revenue', 'status', 'actions'];
  dataSource: Artist[] = [];
  filteredDataSource: Artist[] = [];
  searchTerm = '';

  artists: Artist[] = [
    {
      id: '1',
      name: 'Alex Rivera',
      genre: 'Hip-Hop',
      followers: 2500000,
      engagement: 8.2,
      revenue: 45000,
      status: 'active',
      socialMedia: {
        instagram: '@alexrivera',
        tiktok: '@alexrivera',
        youtube: 'Alex Rivera Music',
        spotify: 'Alex Rivera'
      },
      lastActivity: new Date(Date.now() - 2 * 60 * 60 * 1000),
      totalCampaigns: 12,
      avgCampaignValue: 3750
    },
    {
      id: '2',
      name: 'Maya Chen',
      genre: 'Indie Pop',
      followers: 1800000,
      engagement: 9.1,
      revenue: 38000,
      status: 'active',
      socialMedia: {
        instagram: '@mayachen',
        tiktok: '@mayachen',
        youtube: 'Maya Chen',
        spotify: 'Maya Chen'
      },
      lastActivity: new Date(Date.now() - 4 * 60 * 60 * 1000),
      totalCampaigns: 8,
      avgCampaignValue: 4750
    },
    {
      id: '3',
      name: 'Jordan Smith',
      genre: 'Electronic',
      followers: 3200000,
      engagement: 7.5,
      revenue: 52000,
      status: 'active',
      socialMedia: {
        instagram: '@jordansmith',
        tiktok: '@jordansmith',
        youtube: 'Jordan Smith',
        spotify: 'Jordan Smith'
      },
      lastActivity: new Date(Date.now() - 1 * 60 * 60 * 1000),
      totalCampaigns: 15,
      avgCampaignValue: 3467
    },
    {
      id: '4',
      name: 'Luna Martinez',
      genre: 'R&B',
      followers: 1200000,
      engagement: 6.8,
      revenue: 28000,
      status: 'pending',
      socialMedia: {
        instagram: '@lunamartinez',
        tiktok: '@lunamartinez',
        youtube: 'Luna Martinez',
        spotify: 'Luna Martinez'
      },
      lastActivity: new Date(Date.now() - 6 * 60 * 60 * 1000),
      totalCampaigns: 5,
      avgCampaignValue: 5600
    }
  ];

  constructor() { }

  ngOnInit(): void {
    this.dataSource = this.artists;
    this.filteredDataSource = this.artists;
  }

  get totalArtists(): number {
    return this.dataSource.length;
  }

  get activeArtists(): number {
    return this.dataSource.filter(a => a.status === 'active').length;
  }

  get totalRevenue(): number {
    return this.dataSource.reduce((sum, a) => sum + a.revenue, 0);
  }

  get totalFollowers(): number {
    return this.dataSource.reduce((sum, a) => sum + a.followers, 0);
  }

  applyFilter(): void {
    if (!this.searchTerm) {
      this.filteredDataSource = this.dataSource;
      return;
    }

    this.filteredDataSource = this.dataSource.filter(artist =>
      artist.name.toLowerCase().includes(this.searchTerm.toLowerCase()) ||
      artist.genre.toLowerCase().includes(this.searchTerm.toLowerCase())
    );
  }

  getStatusColor(status: string): string {
    switch (status) {
      case 'active': return 'primary';
      case 'inactive': return 'warn';
      case 'pending': return 'accent';
      default: return 'primary';
    }
  }

  getStatusIcon(status: string): string {
    switch (status) {
      case 'active': return 'check_circle';
      case 'inactive': return 'cancel';
      case 'pending': return 'schedule';
      default: return 'help';
    }
  }

  formatNumber(num: number): string {
    if (num >= 1000000) {
      return (num / 1000000).toFixed(1) + 'M';
    } else if (num >= 1000) {
      return (num / 1000).toFixed(1) + 'K';
    }
    return num.toString();
  }

  formatCurrency(amount: number): string {
    return new Intl.NumberFormat('fr-FR', {
      style: 'currency',
      currency: 'EUR'
    }).format(amount);
  }

  getTimeAgo(date: Date): string {
    const now = new Date();
    const diffInHours = Math.floor((now.getTime() - date.getTime()) / (1000 * 60 * 60));
    
    if (diffInHours < 1) return 'Il y a moins d\'une heure';
    if (diffInHours < 24) return `Il y a ${diffInHours} heure${diffInHours > 1 ? 's' : ''}`;
    
    const diffInDays = Math.floor(diffInHours / 24);
    return `Il y a ${diffInDays} jour${diffInDays > 1 ? 's' : ''}`;
  }

  addArtist(): void {
    console.log('Ajouter un nouvel artiste');
    // Ici, vous ouvririez un dialog pour ajouter un artiste
  }

  editArtist(artist: Artist): void {
    console.log('Modifier l\'artiste:', artist);
    // Ici, vous ouvririez un dialog pour modifier l'artiste
  }

  deleteArtist(artist: Artist): void {
    console.log('Supprimer l\'artiste:', artist);
    // Ici, vous implémenteriez la suppression
  }

  viewArtistDetails(artist: Artist): void {
    console.log('Voir les détails de l\'artiste:', artist);
    // Ici, vous navigueriez vers la page de détails
  }
}
