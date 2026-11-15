import { SettingsNavLink } from '../types/settings-nav-link.interface';

export const SETTINGS_NAV_LINKS: readonly SettingsNavLink[] = [
  { titleKey: 'settingsWorkspace', icon: 'sliders-h', route: '/settings/workspace' },
  { titleKey: 'settingsAppearance', icon: 'palette', route: '/settings/appearance' },
  { titleKey: 'settingsNotifications', icon: 'bell', route: '/settings/notifications' },
  { titleKey: 'settingsIntegrations', icon: 'link', route: '/settings/integrations' },
  { titleKey: 'settingsBilling', icon: 'credit-card', route: '/settings/billing' },
];

export const SETTINGS_NAV_TITLE_KEY = 'settings';
