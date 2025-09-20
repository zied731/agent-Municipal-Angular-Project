import { Routes } from '@angular/router';
import { LoginFormComponent } from './components/login/login-form-component';
import {DashboardComponent} from './components/dashboard-component/dashboard-component';
import {VehiculeAddComponent} from './components/vehicule-form-component/vehicule-add.component';
import {VehiculeListComponent} from './components/vehicule-list-component/vehicule-list-component';

export const routes: Routes = [
  { path: 'login', component: LoginFormComponent },
  { path: 'dashboard', component: DashboardComponent },
  { path: 'vehicules', component: VehiculeListComponent },
  { path: 'ajouter', component: VehiculeAddComponent },

  // Redirection par défaut → login
  { path: '', redirectTo: 'login', pathMatch: 'full' },

  // fallback pour routes inconnues
  { path: '**', redirectTo: 'login' }
];
