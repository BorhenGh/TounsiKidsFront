/**
 * DEMO ONLY: a fake backend so the front can be shown online without the Spring Boot API.
 * Every call to http://localhost:8080/ is answered with fictitious data kept in localStorage.
 * Active only in the "demo" build configuration (environment.demo = true).
 */
import { Injectable } from '@angular/core';
import { HttpErrorResponse, HttpEvent, HttpHandler, HttpInterceptor, HttpRequest, HttpResponse } from '@angular/common/http';
import { Observable, delay, from, of, switchMap, throwError } from 'rxjs';
import { environment } from '../../environments/environment';
import { DEMO_PHOTOS } from './photo-credits';

const API = 'http://localhost:8080/api/v1';
const KEY = 'tounsikids.demo-db.v4'; // v4: the catalogue is toys for children (photos: Wikimedia Commons, see photo-credits.ts)

interface DemoUser { id: number; firstname: string; lastname: string; email: string; password: string; role: string; phone: string; location: string; profileImage: string; }
interface DemoProduct { id: number; name: string; description: string; imageUrl: string; publishDate: string; stock: number; price: number; }
interface DemoDb { users: DemoUser[]; products: DemoProduct[]; nextId: number; }

function seed(): DemoDb {
  return {
    users: [
      { id: 1, firstname: 'Admin', lastname: 'Démo', email: 'admin@tounsikids.tn', password: 'demo1234', role: 'ROLE_ADMIN', phone: '+216 00 000 000', location: 'Tunis', profileImage: '' },
      { id: 2, firstname: 'Membre', lastname: 'Démo', email: 'membre@tounsikids.tn', password: 'demo1234', role: 'ROLE_MEMBER', phone: '+216 00 000 001', location: 'Sfax', profileImage: '' },
    ],
    products: [
      { id: 1, name: 'Marionnettes en bois de la médina', description: 'Marionnettes en bois peint et tissu, fabriquées à la main comme dans les souks de la médina, dès 5 ans.', imageUrl: DEMO_PHOTOS.marionnettes, publishDate: '2026-10-04', stock: 12, price: 45 },
      { id: 2, name: "Tambour en bois d'éveil musical", description: 'Tambour à languettes en bois peint de motifs géométriques, avec sa mailloche, pour taper ses premiers rythmes dès 2 ans.', imageUrl: DEMO_PHOTOS.tambour, publishDate: '2026-10-12', stock: 0, price: 38 },
      { id: 3, name: 'Toupie en bois tunisienne (zarbout)', description: 'Toupie traditionnelle tunisienne en bois tourné et peint, avec pointe en métal, dès 6 ans.', imageUrl: DEMO_PHOTOS.toupie, publishDate: '2026-10-20', stock: 55, price: 9 },
      { id: 4, name: 'Voiture en fil de fer', description: 'Petite voiture artisanale en fil de fer avec des roues qui tournent, dès 6 ans.', imageUrl: DEMO_PHOTOS.voiture, publishDate: '2026-10-28', stock: 18, price: 25 },
      { id: 5, name: 'Cerf-volant en papier avec bobine', description: 'Cerf-volant léger en papier et baguettes de bambou, livré avec sa bobine de fil, dès 7 ans.', imageUrl: DEMO_PHOTOS.cerfVolant, publishDate: '2026-11-06', stock: 30, price: 22 },
      { id: 6, name: 'Château fort en bois à construire', description: 'Château fort en bois à assembler avec tours, remparts, pont et pont-levis, dès 3 ans.', imageUrl: DEMO_PHOTOS.chateau, publishDate: '2026-11-15', stock: 7, price: 89 },
      { id: 7, name: 'Jeu de mancala en bois', description: 'Plateau de mancala pliable en bois avec billes de verre, un jeu de stratégie dès 6 ans.', imageUrl: DEMO_PHOTOS.mancala, publishDate: '2026-11-24', stock: 24, price: 42 },
      { id: 8, name: 'Poupée en laine tricotée main', description: 'Poupée douce tricotée à la main en laine colorée, à câliner dès 18 mois.', imageUrl: DEMO_PHOTOS.poupee, publishDate: '2026-12-03', stock: 20, price: 28 },
    ],
    nextId: 100,
  };
}
function load(): DemoDb {
  try { const raw = localStorage.getItem(KEY); if (raw) return JSON.parse(raw); } catch { /* ignore */ }
  const db = seed(); save(db); return db;
}
function save(db: DemoDb): void { try { localStorage.setItem(KEY, JSON.stringify(db)); } catch { /* ignore */ } }

/** Unsigned JWT-shaped token: JwtHelperService only needs to decode it. */
function fakeJwt(user: DemoUser): string {
  const b64 = (o: object) => btoa(unescape(encodeURIComponent(JSON.stringify(o)))).replace(/=+$/, '').replace(/\+/g, '-').replace(/\//g, '_');
  const now = Math.floor(Date.now() / 1000);
  return `${b64({ alg: 'none', typ: 'JWT' })}.${b64({ sub: user.email, id: user.id, role: user.role, iat: now, exp: now + 86400 })}.demo`;
}
const publicUser = ({ password: _p, ...u }: DemoUser) => u;
const ok = (body: unknown, status = 200) => of(new HttpResponse({ status, body })).pipe(delay(200));
const fail = (status: number, message: string, url: string) =>
  throwError(() => new HttpErrorResponse({ status, url, error: { message } })).pipe(delay(200));
const readJsonPart = (form: FormData, name: string): Promise<any> => {
  const part = form.get(name);
  if (!part) return Promise.resolve({});
  return typeof part === 'string' ? Promise.resolve(JSON.parse(part)) : (part as Blob).text().then((t) => JSON.parse(t));
};
const readImage = (form: FormData, name: string): Promise<string | null> => {
  const file = form.get(name) as File | null;
  if (!file || typeof file === 'string') return Promise.resolve(null);
  return new Promise((resolve) => { const r = new FileReader(); r.onload = () => resolve(String(r.result)); r.onerror = () => resolve(null); r.readAsDataURL(file); });
};

@Injectable()
export class DemoBackendInterceptor implements HttpInterceptor {
  intercept(req: HttpRequest<any>, next: HttpHandler): Observable<HttpEvent<any>> {
    if (!environment.demo || !req.url.startsWith(API)) return next.handle(req);
    const path = req.url.slice(API.length).replace(/\/{2,}/g, '/').split('?')[0];
    const db = load();
    const m = req.method;
    let match: RegExpMatchArray | null;

    if (path === '/auth/authenticate' && m === 'POST') {
      const u = db.users.find((x) => x.email.toLowerCase() === String(req.body?.email ?? '').toLowerCase());
      if (!u || u.password !== req.body?.password) return fail(403, 'Email ou mot de passe incorrect.', req.url);
      const token = fakeJwt(u);
      return ok({ access_token: token, refresh_token: token });
    }
    if (path === '/auth/refresh-token') return fail(401, 'Session expirée.', req.url);
    if (path === '/auth/logout') return ok(null);
    if (path === '/auth/register' && m === 'POST') {
      return from(readJsonPart(req.body as FormData, 'request')).pipe(switchMap((r) => {
        if (db.users.some((x) => x.email.toLowerCase() === String(r.email ?? '').toLowerCase())) return fail(409, 'Cet email existe déjà.', req.url);
        const u: DemoUser = { id: db.nextId++, firstname: r.firstname ?? '', lastname: r.lastname ?? '', email: r.email ?? '', password: r.password ?? '',
          role: r.role || 'ROLE_MEMBER', phone: r.phone ?? '', location: r.location ?? '', profileImage: '' };
        db.users.push(u); save(db);
        return ok({ access_token: fakeJwt(u), refresh_token: fakeJwt(u) }, 201);
      }));
    }
    if (path === '/auth/users' && m === 'GET') return ok(db.users.map(publicUser));
    if ((match = path.match(/^\/users\/email\/(.+)$/)) && m === 'GET') {
      const u = db.users.find((x) => x.email.toLowerCase() === decodeURIComponent(match![1]).toLowerCase());
      return u ? ok(publicUser(u)) : fail(404, 'Utilisateur introuvable.', req.url);
    }

    if (path.toLowerCase() === '/product/all' && m === 'GET') return ok(db.products); // backend: /product/All
    if (path === '/product/create' && m === 'POST') {
      return this.productBody(req).pipe(switchMap(([p, image]) => {
        const product: DemoProduct = { ...p, id: db.nextId++, imageUrl: image ?? p.imageUrl ?? '', publishDate: p.publishDate ?? new Date().toISOString() };
        db.products.push(product); save(db);
        return ok(product, 201);
      }));
    }
    if ((match = path.match(/^\/product\/(\d+)$/))) {
      const i = db.products.findIndex((p) => p.id === +match![1]);
      if (i < 0) return fail(404, 'Produit introuvable.', req.url);
      if (m === 'GET') return ok(db.products[i]);
      if (m === 'DELETE') { db.products.splice(i, 1); save(db); return ok(null, 204); }
      if (m === 'PUT') {
        return this.productBody(req).pipe(switchMap(([p, image]) => {
          db.products[i] = { ...db.products[i], ...p, id: db.products[i].id, imageUrl: image ?? p.imageUrl ?? db.products[i].imageUrl };
          save(db); return ok(db.products[i]);
        }));
      }
    }
    return fail(404, `Route de démo inconnue : ${m} ${path}`, req.url);
  }

  /** The product API takes a JSON body (ProductController @RequestBody); older front code sent multipart. */
  private productBody(req: HttpRequest<any>): Observable<[any, string | null]> {
    if (req.body instanceof FormData) {
      return from(Promise.all([readJsonPart(req.body, 'Produits'), readImage(req.body, 'image')]));
    }
    return of([req.body ?? {}, null] as [any, string | null]);
  }
}
