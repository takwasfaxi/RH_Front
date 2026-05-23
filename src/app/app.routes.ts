import { Routes } from '@angular/router';
import { authRoutes } from './features/auth/auth.routes';

import { DashboardComponent }
from './features/auth/components/DashboardComponent/dashboard.component';

import { MesCongesComponent }
from './features/MescongesComponent/components/mes-conges/mes-conges.component';

import { authGuard }
from './core/guards/auth-guard';


export const routes: Routes = [

  {
    path: 'auth',
    children: authRoutes
  },

  {
    path: 'dashboard',
    component: DashboardComponent,
    canActivate: [authGuard],
    data: {
      roles: ['admin', 'rh']
    }
  },

  {
    path: 'mes-conges',
    component: MesCongesComponent,
    canActivate: [authGuard]
  },

  {
    path: '',
    redirectTo: 'auth/login',
    pathMatch: 'full'
  },

  {
    path: '**',
    redirectTo: 'auth/login'
  }

];