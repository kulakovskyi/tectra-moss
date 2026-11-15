import { ChangeDetectionStrategy, Component, computed } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { translateSignal } from '@jsverse/transloco';
import { TxIcon } from '@tectra-ng/icons';
import { TITLES_SCOPE } from '@moss-pages/shared/i18n';
import { SETTINGS_NAV_LINKS, SETTINGS_NAV_TITLE_KEY } from '../../data/settings-nav.data';

@Component({
  selector: 'moss-settings-aside',
  imports: [RouterLink, RouterLinkActive, TxIcon],
  templateUrl: './settings-aside.component.html',
  styleUrl: './settings-aside.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class SettingsAsideComponent {
  private titles = translateSignal(
    [SETTINGS_NAV_TITLE_KEY, ...SETTINGS_NAV_LINKS.map((link) => link.titleKey)],
    {},
    TITLES_SCOPE,
  );

  protected readonly heading = computed(() => this.titles()[0] ?? '');
  protected readonly links = computed(() =>
    SETTINGS_NAV_LINKS.map((link, index) => ({ ...link, label: this.titles()[index + 1] ?? '' })),
  );
}
