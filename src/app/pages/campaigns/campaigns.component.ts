import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatCardModule } from '@angular/material/card';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';
import { MatChipsModule } from '@angular/material/chips';
import { MatProgressBarModule } from '@angular/material/progress-bar';
import { MatMenuModule } from '@angular/material/menu';
import { FormsModule } from '@angular/forms';

interface Campaign {
  id: string;
  name: string;
  brand: string;
  artist: string;
  startDate: Date;
  endDate: Date;
  budget: number;
  status: 'active' | 'completed' | 'pending' | 'cancelled';
  progress: number;
  type: 'social' | 'music' | 'event' | 'collaboration';
}

@Component({
  selector: 'app-campaigns',
  standalone: true,
  imports: [
    CommonModule,
    MatCardModule,
    MatIconModule,
    MatButtonModule,
    MatChipsModule,
    MatProgressBarModule,
    MatMenuModule,
    FormsModule
  ],
  templateUrl: './campaigns.component.html',
  styleUrls: ['./campaigns.component.scss']
})
export class CampaignsComponent implements OnInit {
  campaigns: Campaign[] = [
    {
      id: '1',
      name: 'Nike Air Max Campaign',
      brand: 'Nike',
      artist: 'Alex Rivera',
      startDate: new Date('2024-01-15'),
      endDate: new Date('2024-04-15'),
      budget: 45000,
      status: 'active',
      progress: 65,
      type: 'social'
    },
    {
      id: '2',
      name: 'Spotify Playlist Feature',
      brand: 'Spotify',
      artist: 'Maya Chen',
      startDate: new Date('2024-01-01'),
      endDate: new Date('2024-03-01'),
      budget: 25000,
      status: 'active',
      progress: 80,
      type: 'music'
    },
    {
      id: '3',
      name: 'Apple Music Exclusive',
      brand: 'Apple Music',
      artist: 'Jordan Smith',
      startDate: new Date('2024-02-01'),
      endDate: new Date('2024-05-01'),
      budget: 60000,
      status: 'pending',
      progress: 0,
      type: 'collaboration'
    }
  ];

  constructor() { }

  ngOnInit(): void {
  }

  getStatusColor(status: string): string {
    switch (status) {
      case 'active': return 'primary';
      case 'completed': return 'accent';
      case 'pending': return 'warn';
      case 'cancelled': return 'warn';
      default: return 'primary';
    }
  }

  getTypeIcon(type: string): string {
    switch (type) {
      case 'social': return 'share';
      case 'music': return 'music_note';
      case 'event': return 'event';
      case 'collaboration': return 'group';
      default: return 'campaign';
    }
  }

  formatCurrency(amount: number): string {
    return new Intl.NumberFormat('fr-FR', {
      style: 'currency',
      currency: 'EUR'
    }).format(amount);
  }

  addCampaign(): void {
    console.log('Ajouter une nouvelle campagne');
  }
}
