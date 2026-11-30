import { Routes } from '@angular/router';
import { AppLayoutComponent } from './shared/layout/app-layout/app-layout.component';
import { NotFoundComponent } from './pages/other-page/not-found/not-found.component';

export const routes: Routes = [
  {
    path: '',
    component: AppLayoutComponent,
    children: [
      {
        path: '',
        pathMatch: 'full',
        title: 'Accueil | Aviform',
        loadComponent: () => import('./pages/home/home.component').then(module => module.HomeComponent),
      },
      {
        path: 'matieres-premieres',
        title: 'Matières premières | Aviform',
        loadComponent: () => import('./pages/matieres/matieres.component').then(module => module.MatieresComponent),
      },
      {
        path: 'optimisation',
        title: 'Optimisation | Aviform',
        loadComponent: () => import('./pages/optimisation/optimisation.component').then(module => module.OptimisationComponent),
      },
      {
        path: 'profils',
        title: 'Profils nutritionnels | Aviform',
        loadComponent: () => import('./pages/profils/profils.component').then(module => module.ProfilsComponent),
      },
      {
        path: 'formules',
        title: 'Formules | Aviform',
        loadComponent: () => import('./pages/formules/formules.component').then(module => module.FormulesComponent),
      },
      {
        path: 'utilisateurs',
        title: 'Utilisateurs | Aviform',
        loadComponent: () => import('./pages/utilisateurs/utilisateurs.component').then(module => module.UtilisateursComponent),
      },
    ],
  },
  // Ancienne page de connexion : on ouvre directement l'application.
  { path: 'signin', redirectTo: '', pathMatch: 'full' },
  { path: '**', component: NotFoundComponent, title: 'Page introuvable | Aviform' },
];
