import { Component, OnInit } from '@angular/core';
import { AuthService } from 'src/app/auth.service';
import { Produits } from 'src/app/models/Prduits';
import { ProduitsService } from 'src/app/services/produits.service';

@Component({
  selector: 'app-dahsboard',
  templateUrl: './dahsboard.component.html',
  styleUrls: ['./dahsboard.component.scss']
})
export class DahsboardComponent implements OnInit {
  produits: Produits[] = [];
  derniers: Produits[] = [];
  stockTotal = 0;
  valeurStock = 0;
  membres = 0;

  get valeurStockLabel(): string {
    return Math.round(this.valeurStock).toLocaleString('fr-FR');
  }

  constructor(private produitsService: ProduitsService, private authService: AuthService) { }

  ngOnInit(): void {
    this.produitsService.getAllProduits().subscribe((list) => {
      this.produits = list ?? [];
      this.stockTotal = this.produits.reduce((sum, p) => sum + (p.stock || 0), 0);
      this.valeurStock = this.produits.reduce((sum, p) => sum + (p.stock || 0) * (p.price || 0), 0);
      this.derniers = [...this.produits]
        .sort((a, b) => new Date(b.publishDate).getTime() - new Date(a.publishDate).getTime())
        .slice(0, 5);
    });
    this.authService.getAllUsers().subscribe({
      next: (users) => (this.membres = (users ?? []).filter((u) => String(u.role) === 'ROLE_MEMBER').length),
      error: () => (this.membres = 0),
    });
  }
}
