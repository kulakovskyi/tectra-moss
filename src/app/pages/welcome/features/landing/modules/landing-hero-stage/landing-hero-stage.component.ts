import {
  afterNextRender,
  ChangeDetectionStrategy,
  Component,
  DestroyRef,
  DOCUMENT,
  ElementRef,
  inject,
  signal,
  viewChild,
} from '@angular/core';
import { TranslocoDirective } from '@jsverse/transloco';
import { TxMascot } from '@tectra-ng/blocks/mascot';
import { TxTag } from '@tectra-ng/ui/tag';
import { readMascotColors } from '../../functions/read-mascot-colors';
import { MascotScene } from '../../types/mascot-scene.interface';

@Component({
  selector: 'moss-landing-hero-stage',
  imports: [TranslocoDirective, TxMascot, TxTag],
  templateUrl: './landing-hero-stage.component.html',
  styleUrl: './landing-hero-stage.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { '[class.is-ready]': 'isReady()' },
})
export class LandingHeroStageComponent {
  private document = inject(DOCUMENT);
  private destroyRef = inject(DestroyRef);
  private elementRef = inject<ElementRef<HTMLElement>>(ElementRef);
  private readonly canvas = viewChild.required<ElementRef<HTMLCanvasElement>>('canvas');
  private scene: MascotScene | null = null;

  protected readonly isReady = signal(false);

  constructor() {
    afterNextRender(() => this.startScene());
    this.destroyRef.onDestroy(() => this.scene?.dispose());
  }

  celebrate(): void {
    this.scene?.celebrate();
  }

  private async startScene(): Promise<void> {
    const view = this.document.defaultView;
    const canvas = this.canvas().nativeElement;
    if (!view || !canvas.getContext('webgl2')) {
      return;
    }
    const { createMascotScene } = await import('../../functions/create-mascot-scene');
    const host = this.elementRef.nativeElement;
    const reducedMotion = view.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const scene = createMascotScene({ canvas, colors: readMascotColors(host), reducedMotion });
    this.scene = scene;

    const resizeObserver = new view.ResizeObserver(([entry]) =>
      scene.resize(entry.contentRect.width, entry.contentRect.height),
    );
    resizeObserver.observe(canvas);
    scene.resize(canvas.clientWidth, canvas.clientHeight);

    const visibility = new view.IntersectionObserver(([entry]) =>
      scene.setActive(entry.isIntersecting && !this.document.hidden),
    );
    visibility.observe(host);

    const themeObserver = new view.MutationObserver(() => scene.setColors(readMascotColors(host)));
    themeObserver.observe(this.document.documentElement, {
      attributes: true,
      attributeFilter: ['data-tx-theme', 'style', 'class'],
    });

    const followPointer = (event: PointerEvent) => {
      const rect = host.getBoundingClientRect();
      scene.setPointer(
        ((event.clientX - rect.left) / rect.width) * 2 - 1,
        ((event.clientY - rect.top) / rect.height) * 2 - 1,
      );
    };
    view.addEventListener('pointermove', followPointer, { passive: true });

    this.destroyRef.onDestroy(() => {
      resizeObserver.disconnect();
      visibility.disconnect();
      themeObserver.disconnect();
      view.removeEventListener('pointermove', followPointer);
    });
    this.isReady.set(true);
  }
}
