import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { AuthService } from 'src/app/auth.service';

@Component({
  selector: 'app-navbar',
  templateUrl: './navbar.component.html',
  styleUrls: ['./navbar.component.scss']
})
export class NavbarComponent implements OnInit {
  userName = '';

  constructor(private authService: AuthService, private router: Router) { }

  ngOnInit(): void {
    const user = JSON.parse(localStorage.getItem('user') || 'null');
    this.userName = user ? `${user.firstname} ${user.lastname}` : '';
  }

  logout(): void {
    const done = () => {
      ['access_token', 'refresh_token', 'user', 'user_info'].forEach((k) => localStorage.removeItem(k));
      this.router.navigate(['/login']);
    };
    this.authService.logout().subscribe({ next: done, error: done });
  }
}
