import { ChangeDetectionStrategy, Component, computed } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { translateObjectSignal } from '@jsverse/transloco';
import { TxAppFooter } from '@tectra-ng/blocks/app-footer';
import { TxAppLayout } from '@tectra-ng/blocks/app-layout';
import { TxPanelMenuItem } from '@tectra-ng/ui/panel-menu';
import { AUTH_MENU } from '../../data/auth-menu.data';
import { AUTH_SCOPE } from '../../data/auth-scope.data';
import { AuthTopBarComponent } from '../auth-top-bar/auth-top-bar.component';

@Component({
  selector: 'moss-auth-layout',
  imports: [RouterOutlet, TxAppLayout, TxAppFooter, AuthTopBarComponent],
  templateUrl: './auth-layout.component.html',
  styleUrl: './auth-layout.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class AuthLayoutComponent {
  private menuTexts = translateObjectSignal('menu', {}, AUTH_SCOPE);

  protected readonly menuLabel = computed(() => this.menuTexts()?.['label'] ?? '');
  protected readonly menu = computed<TxPanelMenuItem[]>(() => {
    const texts = this.menuTexts();
    return AUTH_MENU.map((section) => ({
      label: texts?.['sections']?.[section.key] ?? '',
      items: section.items.map((item) => ({
        label: texts?.['items']?.[item.key] ?? '',
        icon: item.icon,
        routerLink: item.route,
        routerLinkActiveOptions: { exact: item.route === '/' },
      })),
    }));
  });
}
