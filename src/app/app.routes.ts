import { Routes } from '@angular/router';
import { Inicio } from './features/public/pages/inicio/inicio';
import { Nosotros } from './features/public/pages/nosotros/nosotros';
import { Servicios } from './features/public/pages/servicios/servicios';
import { Reservas } from './features/public/pages/reservas/reservas';
import { Reclamos } from './features/public/pages/reclamos/reclamos';
import { Login } from './features/auth/pages/login/login';
import { Register } from './features/auth/pages/register/register';
import { Error404 } from './features/public/pages/error404/error404';
import { EmpleadoLayout } from './layout/empleado-layout/empleado-layout';
import { PublicLayout } from './layout/public-layout/public-layout';
import { authGuardGuard } from './core/guards/auth/auth-guard-guard';
import { guestGuardGuard } from './core/guards/guess/guest-guard-guard';
import { rolGuardsGuard } from './core/guards/rol/rol-guards-guard';



export const routes: Routes = [
  {path: '', redirectTo: '/inicio', pathMatch: 'full'},
  
  {
    path: '',
    component: PublicLayout,
    children: [
      { path: 'inicio', loadComponent: () => import('./features/public/pages/inicio/inicio').then(m => m.Inicio)},

      { path: 'nosotros', loadComponent: () => import('./features/public/pages/nosotros/nosotros').then(m => m.Nosotros) },
      {
        path: 'productos',
        loadChildren: () =>
          import('./features/productos/productos.route')
            .then(m => m.PRODUCTOS_ROUTE)
      },
      { path: 'servicios', loadComponent: () => import('./features/public/pages/servicios/servicios').then(m => m.Servicios) },
      { path: 'reclamos', loadComponent: () => import('./features/public/pages/reclamos/reclamos').then(m => m.Reclamos) },
      { path: 'reservas', loadComponent: () => import('./features/public/pages/reservas/reservas').then(m => m.Reservas) },

      { path: 'register', loadComponent: () => import('./features/auth/pages/register/register').then(m => m.Register), canActivate: [guestGuardGuard] },
    ]
  },

  {
    path: 'dashboard',
    component: EmpleadoLayout,
    canActivate: [authGuardGuard],
    data: { roles: ['admin', 'barbero'] },
    loadChildren: () => import('../app/features/productos/admin/producto.Admin.route').then(m => m.PRODUCTOS_ROUTE_ADMIN)

  },
  {
    path: 'login',
    
    loadComponent: () => import('./features/auth/pages/login/login').then(m => m.Login),
    canActivate: [guestGuardGuard]
  },

  

];