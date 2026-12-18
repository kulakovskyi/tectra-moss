import {
  afterNextRender,
  ChangeDetectionStrategy,
  Component,
  DestroyRef,
  DOCUMENT,
  inject,
  input,
  signal,
} from '@angular/core';
import { RouterLink } from '@angular/router';
import { TxPageHeader } from '@tectra-ng/blocks/page-header';
import { GalleryTocLink } from '../../types/gallery-toc-link.interface';

@Component({
  selector: 'moss-gallery-page',
  imports: [RouterLink, TxPageHeader],
  templateUrl: './gallery-page.component.html',
  styleUrl: './gallery-page.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class GalleryPageComponent {
  private document = inject(DOCUMENT);
  private destroyRef = inject(DestroyRef);

  readonly title = input.required<string>();
  readonly subtitle = input<string>();
  readonly tocTitle = input.required<string>();
  readonly links = input.required<readonly GalleryTocLink[]>();

  protected readonly activeAnchor = signal<string | null>(null);

  constructor() {
    afterNextRender(() => this.followScroll());
  }

  scrollToSection(event: MouseEvent, anchor: string): void {
    const target = this.document.getElementById(anchor);
    if (!target) {
      return;
    }
    event.preventDefault();
    target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    this.activeAnchor.set(anchor);
  }

  private followScroll(): void {
    const view = this.document.defaultView;
    if (!view) {
      return;
    }
    let frame = 0;
    const update = () => {
      frame = 0;
      const line = view.innerHeight * 0.3;
      let current: string | null = null;
      for (const link of this.links()) {
        const element = this.document.getElementById(link.anchor);
        if (element && element.getBoundingClientRect().top <= line) {
          current = link.anchor;
        }
      }
      this.activeAnchor.set(current ?? this.links()[0]?.anchor ?? null);
    };
    const schedule = () => {
      if (!frame) {
        frame = view.requestAnimationFrame(update);
      }
    };
    view.addEventListener('scroll', schedule, { passive: true });
    update();
    this.destroyRef.onDestroy(() => {
      view.removeEventListener('scroll', schedule);
      if (frame) {
        view.cancelAnimationFrame(frame);
      }
    });
  }
}
