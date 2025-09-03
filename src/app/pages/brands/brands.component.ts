import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatCardModule } from '@angular/material/card';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';
import { MatTableModule } from '@angular/material/table';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatChipsModule } from '@angular/material/chips';
import { MatMenuModule } from '@angular/material/menu';
import { MatDividerModule } from '@angular/material/divider';
import { FormsModule } from '@angular/forms';

interface Brand {
  id: string;
  name: string;
  industry: string;
  category: string;
  budget: number;
  status: 'active' | 'inactive' | 'pending';
  contactEmail: string;
  lastContact: Date;
  totalCampaigns: number;
  avgCampaignValue: number;
}

@Component({
  selector: 'app-brands',
  standalone: true,
  imports: [
    CommonModule,
    MatCardModule,
    MatIconModule,
    MatButtonModule,
    MatTableModule,
    MatFormFieldModule,
    MatInputModule,
    MatChipsModule,
    MatMenuModule,
    MatDividerModule,
    FormsModule
  ],
  templateUrl: './brands.component.html',
  styleUrls: ['./brands.component.scss']
})
export class BrandsComponent implements OnInit {
  displayedColumns: string[] = ['name', 'industry', 'category', 'budget', 'status', 'actions'];
  dataSource: Brand[] = [];
  filteredDataSource: Brand[] = [];
  searchTerm = '';

  brands: Brand[] = [
    {
      id: '1',
      name: 'Nike',
      industry: 'Sport',
      category: 'Chaussures',
      budget: 500000,
      status: 'active',
      contactEmail: 'partnerships@nike.com',
      lastContact: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000),
      totalCampaigns: 8,
      avgCampaignValue: 62500
    },
    {
      id: '2',
      name: 'Spotify',
      industry: 'Technologie',
      category: 'Streaming',
      budget: 300000,
      status: 'active',
      contactEmail: 'brands@spotify.com',
      lastContact: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000),
      totalCampaigns: 12,
      avgCampaignValue: 25000
    },
    {
      id: '3',
      name: 'Apple Music',
      industry: 'Technologie',
      category: 'Streaming',
      budget: 400000,
      status: 'pending',
      contactEmail: 'partnerships@apple.com',
      lastContact: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000),
      totalCampaigns: 5,
      avgCampaignValue: 80000
    },
    {
      id: '4',
      name: 'Adidas',
      industry: 'Sport',
      category: 'Vêtements',
      budget: 350000,
      status: 'active',
      contactEmail: 'collaborations@adidas.com',
      lastContact: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000),
      totalCampaigns: 6,
      avgCampaignValue: 58333
    }
  ];

  constructor() { }

  ngOnInit(): void {
    this.dataSource = this.brands;
    this.filteredDataSource = this.brands;
  }

  get totalBrands(): number {
    return this.dataSource.length;
  }

  get activeBrands(): number {
    return this.dataSource.filter(b => b.status === 'active').length;
  }

  get totalBudget(): number {
    return this.dataSource.reduce((sum, b) => sum + b.budget, 0);
  }

  get totalCampaigns(): number {
    return this.dataSource.reduce((sum, b) => sum + b.totalCampaigns, 0);
  }

  applyFilter(): void {
    if (!this.searchTerm) {
      this.filteredDataSource = this.dataSource;
      return;
    }

    this.filteredDataSource = this.dataSource.filter(brand =>
      brand.name.toLowerCase().includes(this.searchTerm.toLowerCase()) ||
      brand.industry.toLowerCase().includes(this.searchTerm.toLowerCase()) ||
      brand.category.toLowerCase().includes(this.searchTerm.toLowerCase())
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

  formatCurrency(amount: number): string {
    return new Intl.NumberFormat('fr-FR', {
      style: 'currency',
      currency: 'EUR'
    }).format(amount);
  }

  getTimeAgo(date: Date): string {
    const now = new Date();
    const diffInDays = Math.floor((now.getTime() - date.getTime()) / (1000 * 60 * 60 * 24));
    
    if (diffInDays === 0) return 'Aujourd\'hui';
    if (diffInDays === 1) return 'Hier';
    if (diffInDays < 7) return `Il y a ${diffInDays} jours`;
    
    const diffInWeeks = Math.floor(diffInDays / 7);
    return `Il y a ${diffInWeeks} semaine${diffInWeeks > 1 ? 's' : ''}`;
  }

  addBrand(): void {
    console.log('Ajouter une nouvelle marque');
  }

  editBrand(brand: Brand): void {
    console.log('Modifier la marque:', brand);
  }

  deleteBrand(brand: Brand): void {
    console.log('Supprimer la marque:', brand);
  }

  contactBrand(brand: Brand): void {
    console.log('Contacter la marque:', brand);
  }
}
