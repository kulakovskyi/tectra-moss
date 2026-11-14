import { Routes } from '@angular/router';
import { ContactsService } from '@moss-pages/contacts/shared/contacts-state';
import { unsavedChangesGuard } from '@moss-pages/shared/guards';

export const CONTACTS_ROUTES: Routes = [
  {
    path: '',
    providers: [ContactsService],
    children: [
      {
        path: '',
        loadComponent: () =>
          import('@moss-pages/contacts/list').then((m) => m.ContactsListComponent),
      },
      {
        path: 'new',
        title: 'newContact',
        canDeactivate: [unsavedChangesGuard],
        loadComponent: () =>
          import('@moss-pages/contacts/form').then((m) => m.ContactFormComponent),
      },
      {
        path: 'import',
        title: 'importContacts',
        loadComponent: () =>
          import('@moss-pages/contacts/import').then((m) => m.ContactsImportComponent),
      },
      {
        path: ':id',
        title: 'contact',
        loadComponent: () =>
          import('@moss-pages/contacts/detail').then((m) => m.ContactDetailComponent),
      },
      {
        path: ':id/edit',
        title: 'editContact',
        canDeactivate: [unsavedChangesGuard],
        loadComponent: () =>
          import('@moss-pages/contacts/form').then((m) => m.ContactFormComponent),
      },
    ],
  },
];
