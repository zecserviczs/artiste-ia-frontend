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
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { FormsModule } from '@angular/forms';

interface AIRecommendation {
  id: string;
  type: 'brand' | 'lyrics' | 'trend' | 'collaboration';
  title: string;
  description: string;
  confidence: number;
  priority: 'high' | 'medium' | 'low';
  artist?: string;
  genre?: string;
  estimatedValue?: number;
  tags: string[];
}

interface GeneratedLyrics {
  id: string;
  title: string;
  artist: string;
  genre: string;
  verses: string[];
  chorus: string;
  mood: string;
  themes: string[];
  generatedAt: Date;
}

interface TopTune {
  id: string;
  title: string;
  artist: string;
  genre: string;
  popularity: number;
  trend: 'up' | 'down' | 'stable';
  spotifyId?: string;
  youtubeId?: string;
  releaseDate: Date;
}

@Component({
  selector: 'app-ai-recommendations',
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
    MatDividerModule,
    MatFormFieldModule,
    MatInputModule,
    MatSelectModule,
    FormsModule
  ],
  templateUrl: './ai-recommendations.component.html',
  styleUrls: ['./ai-recommendations.component.scss']
})
export class AiRecommendationsComponent implements OnInit {
  selectedTab = 0;
  selectedArtist = '';
  selectedGenre = '';
  selectedMood = '';

  aiRecommendations: AIRecommendation[] = [
    {
      id: '1',
      type: 'brand',
      title: 'Nike - Campagne Sport Lifestyle',
      description: 'Nike recherche des artistes pour promouvoir leur nouvelle ligne de chaussures lifestyle. Parfait pour Alex Rivera avec son style urbain.',
      confidence: 92,
      priority: 'high',
      artist: 'Alex Rivera',
      genre: 'Hip-Hop',
      estimatedValue: 45000,
      tags: ['Sport', 'Lifestyle', 'Urbain', 'Jeunesse']
    },
    {
      id: '2',
      type: 'lyrics',
      title: 'Paroles générées - "Digital Dreams"',
      description: 'Nouvelles paroles créées par IA pour Maya Chen dans le style Indie Pop avec des thèmes de technologie et d\'amour moderne.',
      confidence: 88,
      priority: 'medium',
      artist: 'Maya Chen',
      genre: 'Indie Pop',
      tags: ['Technologie', 'Amour', 'Moderne', 'Rêves']
    },
    {
      id: '3',
      type: 'trend',
      title: 'Tendance: Synthwave Revival',
      description: 'Le genre Synthwave connaît une croissance de 35% cette semaine. Opportunité pour Jordan Smith de créer du contenu dans ce style.',
      confidence: 85,
      priority: 'high',
      artist: 'Jordan Smith',
      genre: 'Synthwave',
      estimatedValue: 28000,
      tags: ['Rétro', 'Électronique', 'Nostalgie', 'Croissance']
    },
    {
      id: '4',
      type: 'collaboration',
      title: 'Collaboration avec Billie Eilish',
      description: 'Analyse IA suggère une compatibilité de 78% pour une collaboration entre Maya Chen et Billie Eilish sur un projet acoustique.',
      confidence: 78,
      priority: 'medium',
      artist: 'Maya Chen',
      genre: 'Alternative',
      estimatedValue: 120000,
      tags: ['Collaboration', 'Acoustique', 'Alternative', 'Prestige']
    }
  ];

  generatedLyrics: GeneratedLyrics[] = [
    {
      id: '1',
      title: 'Digital Dreams',
      artist: 'Maya Chen',
      genre: 'Indie Pop',
      verses: [
        'In the glow of neon lights, we dance',
        'Through the pixels of our digital romance',
        'Your voice echoes in my headphones',
        'In this world where we\'re never alone'
      ],
      chorus: 'Digital dreams, electric streams, We\'re living in between, The real and the unseen',
      mood: 'Mélancolique',
      themes: ['Technologie', 'Amour', 'Connexion'],
      generatedAt: new Date()
    },
    {
      id: '2',
      title: 'City Lights',
      artist: 'Alex Rivera',
      genre: 'Hip-Hop',
      verses: [
        'Concrete jungle where dreams are made',
        'Every corner got a story to be played',
        'From the underground to the main stage',
        'This is my city, this is my page'
      ],
      chorus: 'City lights, city nights, We rise up to new heights, In the city of endless sights',
      mood: 'Motivant',
      themes: ['Ville', 'Succès', 'Ambition'],
      generatedAt: new Date()
    }
  ];

  topTunes: TopTune[] = [
    {
      id: '1',
      title: 'Midnight City',
      artist: 'M83',
      genre: 'Synthwave',
      popularity: 95,
      trend: 'up',
      spotifyId: 'spotify:track:1eyzqe2QqGZUmfcPZtrIyt',
      releaseDate: new Date('2011-08-16')
    },
    {
      id: '2',
      title: 'Blinding Lights',
      artist: 'The Weeknd',
      genre: 'Synthwave',
      popularity: 98,
      trend: 'stable',
      spotifyId: 'spotify:track:0VjIjW4WUjz9Jc',
      releaseDate: new Date('2019-11-29')
    },
    {
      id: '3',
      title: 'Electric Feel',
      artist: 'MGMT',
      genre: 'Indie Pop',
      popularity: 87,
      trend: 'up',
      spotifyId: 'spotify:track:3FtYbEfBqAlRE46piN4bu7',
      releaseDate: new Date('2007-10-02')
    }
  ];

  artists = ['Alex Rivera', 'Maya Chen', 'Jordan Smith'];
  genres = ['Hip-Hop', 'Indie Pop', 'Synthwave', 'Alternative', 'Electronic'];
  moods = ['Motivant', 'Mélancolique', 'Énergique', 'Romantique', 'Mystérieux'];

  constructor() { }

  ngOnInit(): void {
    this.loadAIRecommendations();
  }

  private loadAIRecommendations(): void {
    // Simulation de chargement des recommandations IA
    console.log('Chargement des recommandations IA...');
  }

  getRecommendationIcon(type: string): string {
    switch (type) {
      case 'brand': return 'business';
      case 'lyrics': return 'music_note';
      case 'trend': return 'trending_up';
      case 'collaboration': return 'group';
      default: return 'help';
    }
  }

  getPriorityColor(priority: string): string {
    switch (priority) {
      case 'high': return 'warn';
      case 'medium': return 'accent';
      case 'low': return 'primary';
      default: return 'primary';
    }
  }

  getTrendIcon(trend: string): string {
    switch (trend) {
      case 'up': return 'trending_up';
      case 'down': return 'trending_down';
      case 'stable': return 'trending_flat';
      default: return 'trending_flat';
    }
  }

  getTrendColor(trend: string): string {
    switch (trend) {
      case 'up': return 'green';
      case 'down': return 'red';
      case 'stable': return 'blue';
      default: return 'gray';
    }
  }

  formatCurrency(amount: number): string {
    return new Intl.NumberFormat('fr-FR', {
      style: 'currency',
      currency: 'EUR'
    }).format(amount);
  }

  generateNewLyrics(): void {
    // Simulation de génération de nouvelles paroles
    console.log('Génération de nouvelles paroles...');
    // Ici, vous feriez appel à votre API IA
  }

  applyRecommendation(recommendation: AIRecommendation): void {
    console.log('Application de la recommandation:', recommendation);
    // Ici, vous implémenteriez la logique d'application
  }

  refreshRecommendations(): void {
    console.log('Actualisation des recommandations...');
    // Ici, vous feriez un nouvel appel à l'API IA
  }
}
