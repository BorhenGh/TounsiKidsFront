import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { environment } from 'src/environments/environment';
import { LoginComponent } from './login/login/login.component';
import { RegisterComponent } from './register/register.component';
import { HomeComponent } from './home/home/home.component';
import { MemberDashboardComponent } from './Memberdashboard/member-dashboard/member-dashboard.component';
import { DahsboardComponent } from './admin/dahsboard/dahsboard.component';
import { ProduitsComponent } from './admin/produits/produits.component';
import { NotficationsComponent } from './admin/notfications/notfications.component';
import { RoleGuard } from './role.guard';
const routes: Routes = [
  { path: 'login', component: LoginComponent },
  { path: 'admin/dashboard', component: DahsboardComponent, canActivate: [RoleGuard], data: { role: 'ROLE_ADMIN' } },
  { path: 'member-dashboard', component: MemberDashboardComponent, canActivate: [RoleGuard], data: { role: 'ROLE_MEMBER' } },
  { path: 'home', component: HomeComponent, canActivate: [RoleGuard] },
  { path: 'register', component: RegisterComponent },
  { path: 'adminproduits', component: ProduitsComponent, canActivate: [RoleGuard], data: { role: 'ROLE_ADMIN' } },
  { path: 'notif', component: NotficationsComponent, canActivate: [RoleGuard], data: { role: 'ROLE_ADMIN' } },
  { path: '', redirectTo: 'login', pathMatch: 'full' },
  { path: '**', redirectTo: 'login' },
];

@NgModule({
  // demo build: hash URLs (#/route), so a static host needs no rewrites
  imports: [RouterModule.forRoot(routes, { useHash: environment.demo })],
  exports: [RouterModule]
})
export class AppRoutingModule { }
