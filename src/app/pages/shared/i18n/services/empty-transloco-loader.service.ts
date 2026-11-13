import { Injectable } from '@angular/core';
import { Translation, TranslocoLoader } from '@jsverse/transloco';
import { Observable, of } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class EmptyTranslocoLoaderService implements TranslocoLoader {
  getTranslation(): Observable<Translation> {
    return of({});
  }
}
