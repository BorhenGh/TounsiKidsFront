import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { Produits } from '../models/Prduits';

/** Calls ProductController (TounsiKidsBack): /api/v1/product/All, /{id}, /create, JSON body. */
@Injectable({
  providedIn: 'root'
})
export class ProduitsService {
  private apiRoot = 'http://localhost:8080/api/v1/product/';

  constructor(private http: HttpClient) {}

  getAllProduits(): Observable<Produits[]> {
    return this.http.get<Produits[]>(`${this.apiRoot}All`);
  }

  getProduitsById(id: number): Observable<Produits> {
    return this.http.get<Produits>(`${this.apiRoot}${id}`);
  }

  createProduits(produit: Partial<Produits>): Observable<Produits> {
    return this.http.post<Produits>(`${this.apiRoot}create`, produit);
  }

  updateProduits(id: number, produit: Partial<Produits>): Observable<Produits> {
    return this.http.put<Produits>(`${this.apiRoot}${id}`, produit);
  }

  deleteProduits(id: number): Observable<void> {
    return this.http.delete<void>(`${this.apiRoot}${id}`);
  }
}
