import { ViewportScroller } from '@angular/common';
import { afterEveryRender, AfterRenderRef, DOCUMENT, inject } from '@angular/core';
import { ActivatedRoute } from '@angular/router';

export function scrollToFragmentOnLoad(): AfterRenderRef {
  const fragment = inject(ActivatedRoute).snapshot.fragment;
  const viewportScroller = inject(ViewportScroller);
  const document = inject(DOCUMENT);
  const ref: AfterRenderRef = afterEveryRender(() => {
    if (!fragment) {
      ref.destroy();
      return;
    }
    if (document.getElementById(fragment)) {
      ref.destroy();
      void document.fonts.ready.then(() => viewportScroller.scrollToAnchor(fragment));
    }
  });
  return ref;
}
