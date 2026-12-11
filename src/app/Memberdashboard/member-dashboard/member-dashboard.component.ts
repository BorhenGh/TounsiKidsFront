import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { AuthService } from 'src/app/auth.service';
import { Produits } from 'src/app/models/Prduits';
import { ProduitsService } from 'src/app/services/produits.service';
import { PHOTO_CREDITS, PhotoCredit } from 'src/app/demo/photo-credits';
import { environment } from 'src/environments/environment';

@Component({
  selector: 'app-member-dashboard',
  templateUrl: './member-dashboard.component.html',
  styleUrls: ['./member-dashboard.component.scss']
})
export class MemberDashboardComponent implements OnInit {
  produits: Produits[] = [];
  recherche = '';
  prenom = '';
  /** Demo build only: credits of the Wikimedia Commons photos, keyed by imageUrl. */
  readonly credits: Record<string, PhotoCredit> = environment.demo ? PHOTO_CREDITS : {};

  constructor(private produitsService: ProduitsService, private authService: AuthService, private router: Router) { }

  get filtres(): Produits[] {
    const q = this.recherche.trim().toLowerCase();
    return q ? this.produits.filter((p) => `${p.name} ${p.description}`.toLowerCase().includes(q)) : this.produits;
  }

  ngOnInit(): void {
    const user = JSON.parse(localStorage.getItem('user') || 'null');
    this.prenom = user?.firstname ?? '';
    this.produitsService.getAllProduits().subscribe((list) => (this.produits = list ?? []));
  }

  logout(): void {
    const done = () => {
      ['access_token', 'refresh_token', 'user', 'user_info'].forEach((k) => localStorage.removeItem(k));
      this.router.navigate(['/login']);
    };
    this.authService.logout().subscribe({ next: done, error: done });
  }
}
