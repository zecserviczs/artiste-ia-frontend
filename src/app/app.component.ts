import { Component, OnInit } from '@angular/core';
import { Router, NavigationEnd } from '@angular/router';
import { filter } from 'rxjs/operators';
import { TranslateService } from '@ngx-translate/core';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [
    RouterModule
  ],
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss']
})
export class AppComponent implements OnInit {
  title = 'ArtistAI - Gestion de Carrière IA';

  constructor(
    private router: Router,
    private translate: TranslateService
  ) {
    // Configuration de la langue par défaut
    this.translate.setDefaultLang('fr');
    this.translate.use('fr');
  }

  ngOnInit() {
    // Écouter les changements de route
    this.router.events
      .pipe(filter(event => event instanceof NavigationEnd))
      .subscribe((event) => {
        console.log('Navigation to:', (event as NavigationEnd).url);
      });
  }
}