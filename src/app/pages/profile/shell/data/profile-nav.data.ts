import { ProfileNavLink } from '../types/profile-nav-link.interface';

export const PROFILE_NAV_LINKS: readonly ProfileNavLink[] = [
  { key: 'general', icon: 'user', route: '/profile' },
  { key: 'email', icon: 'envelope', route: '/profile/email' },
  { key: 'password', icon: 'key', route: '/profile/password' },
  { key: 'security', icon: 'shield', route: '/profile/security' },
  { key: 'sessions', icon: 'desktop', route: '/profile/sessions' },
];
