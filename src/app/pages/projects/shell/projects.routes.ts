import { Routes } from '@angular/router';

export const PROJECTS_ROUTES: Routes = [
  {
    path: '',
    loadComponent: () =>
      import('./modules/projects-timeline/projects-timeline.component').then(
        (m) => m.ProjectsTimelineComponent,
      ),
  },
];
