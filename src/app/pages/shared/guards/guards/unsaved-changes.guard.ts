import { Injector, inject } from '@angular/core';
import { toObservable } from '@angular/core/rxjs-interop';
import { CanDeactivateFn } from '@angular/router';
import { translateObjectSignal } from '@jsverse/transloco';
import { TxConfirmService } from '@tectra-ng/ui/confirm';
import { filter, firstValueFrom } from 'rxjs';
import { GUARDS_SCOPE } from '../data/guards-scope.data';
import { UnsavedChanges } from '../types/unsaved-changes.interface';

export const unsavedChangesGuard: CanDeactivateFn<UnsavedChanges> = async (component) => {
  if (!component.hasUnsavedChanges()) {
    return true;
  }
  const injector = inject(Injector);
  const txConfirmService = inject(TxConfirmService);
  const texts = translateObjectSignal('unsavedChanges', {}, GUARDS_SCOPE, injector);
  const ready: Record<string, string> = await firstValueFrom(
    toObservable(texts, { injector }).pipe(filter((value) => !!value?.['title'])),
  );
  return txConfirmService.dialog({
    title: ready['title'],
    message: ready['message'],
    severity: 'warn',
    icon: 'exclamation-triangle',
    acceptLabel: ready['accept'],
    rejectLabel: ready['reject'],
  });
};
