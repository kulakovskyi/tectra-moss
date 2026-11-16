import { Routes } from '@angular/router';

export const COMPONENTS_ROUTES: Routes = [
  {
    path: '',
    children: [
      { path: '', pathMatch: 'full', redirectTo: 'forms' },
      {
        path: 'forms',
        title: 'componentsForms',
        loadComponent: () =>
          import('@moss-pages/components/forms').then((m) => m.GalleryFormsComponent),
      },
      {
        path: 'buttons',
        title: 'componentsButtons',
        loadComponent: () =>
          import('@moss-pages/components/buttons').then((m) => m.GalleryButtonsComponent),
      },
      {
        path: 'data',
        title: 'componentsData',
        loadComponent: () =>
          import('@moss-pages/components/data').then((m) => m.GalleryDataComponent),
      },
      {
        path: 'feedback',
        title: 'componentsFeedback',
        loadComponent: () =>
          import('@moss-pages/components/feedback').then((m) => m.GalleryFeedbackComponent),
      },
      {
        path: 'media',
        title: 'componentsMedia',
        loadComponent: () =>
          import('@moss-pages/components/media').then((m) => m.GalleryMediaComponent),
      },
      {
        path: 'charts',
        title: 'componentsCharts',
        loadComponent: () =>
          import('@moss-pages/components/charts').then((m) => m.GalleryChartsComponent),
      },
      {
        path: 'utilities',
        title: 'componentsUtilities',
        loadComponent: () =>
          import('@moss-pages/components/utilities').then((m) => m.GalleryUtilitiesComponent),
      },
    ],
  },
];
