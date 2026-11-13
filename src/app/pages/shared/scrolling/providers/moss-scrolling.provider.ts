import { ViewportScroller } from '@angular/common';
import { DestroyRef, EnvironmentProviders, inject, provideAppInitializer } from '@angular/core';
import { NavigationEnd, Router, Scroll } from '@angular/router';
import { filter } from 'rxjs';

export function provideMossScrolling(): EnvironmentProviders {
  return provideAppInitializer(() => {
    const router = inject(Router);
    const viewportScroller = inject(ViewportScroller);
    const destroyRef = inject(DestroyRef);
    let previousPath = '';
    const subscription = router.events
      .pipe(filter((event): event is Scroll => event instanceof Scroll))
      .subscribe((event) => {
        const path = pathOf(event.routerEvent);
        if (event.position) {
          viewportScroller.scrollToPosition(event.position);
        } else if (!event.anchor && path !== previousPath) {
          viewportScroller.scrollToPosition([0, 0]);
        }
        previousPath = path;
      });
    destroyRef.onDestroy(() => subscription.unsubscribe());
  });
}

function pathOf(event: Scroll['routerEvent']): string {
  const url = event instanceof NavigationEnd ? event.urlAfterRedirects : event.url;
  return url.split(/[?#]/)[0];
}
