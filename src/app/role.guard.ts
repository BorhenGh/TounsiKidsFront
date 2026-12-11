import { Injectable } from '@angular/core';
import { ActivatedRouteSnapshot, CanActivate, Router, UrlTree } from '@angular/router';

/** Opens a page only for a signed-in user with the role in route data (`data: { role }`); otherwise back to login. */
@Injectable({ providedIn: 'root' })
export class RoleGuard implements CanActivate {
  constructor(private router: Router) {}

  canActivate(route: ActivatedRouteSnapshot): boolean | UrlTree {
    const user = JSON.parse(localStorage.getItem('user') || 'null');
    const role = route.data['role'];
    return user && (!role || user.role === role) ? true : this.router.parseUrl('/login');
  }
}
