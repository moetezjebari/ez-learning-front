import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    loadComponent: () => import('./core/layout/layout.component').then(m => m.LayoutComponent),
    children: [
      {
        path: '',
        redirectTo: 'dashboard',
        pathMatch: 'full'
      },
      {
        path: 'dashboard',
        loadComponent: () => import('./features/dashboard/dashboard.component').then(m => m.DashboardComponent)
      },
      {
        path: 'training',
        loadComponent: () => import('./features/training/training.component').then(m => m.TrainingComponent)
      },
      {
        path: 'certification',
        loadComponent: () => import('./features/certification/certification.component').then(m => m.CertificationComponent)
      },
      {
        path: 'recruitment',
        loadComponent: () => import('./features/recruitment/recruitment.component').then(m => m.RecruitmentComponent)
      }
    ]
  }
];
