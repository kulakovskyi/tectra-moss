import { ChangeDetectionStrategy, Component, computed, signal } from '@angular/core';
import { TranslocoDirective } from '@jsverse/transloco';
import { GallerySectionComponent } from '@moss-pages/components/shared/gallery';
import { TxIcon } from '@tectra-ng/icons';
import { TxAvatar, TxAvatarGroup } from '@tectra-ng/ui/avatar';
import { TxBadge } from '@tectra-ng/ui/badge';
import { TxButton } from '@tectra-ng/ui/button';
import { TxChip } from '@tectra-ng/ui/chip';
import { TxOverlayBadge } from '@tectra-ng/ui/overlay-badge';
import { TxPill } from '@tectra-ng/ui/pill';
import { TxTag } from '@tectra-ng/ui/tag';
import {
  MEDIA_AVATAR_SIZES,
  MEDIA_AVATAR_TONES,
  MEDIA_BADGE_SEVERITIES,
  MEDIA_BADGE_SIZES,
  MEDIA_CHIPS,
  MEDIA_INVITEES,
  MEDIA_PEOPLE,
  MEDIA_PILL_TONES,
  MEDIA_PILL_VARIANTS,
  MEDIA_TAG_SEVERITIES,
  MEDIA_TAGS,
  MEDIA_TEAM,
  MEDIA_TEAM_VISIBLE,
} from '../../data/gallery-media.data';

@Component({
  selector: 'moss-media-identity',
  imports: [
    TranslocoDirective,
    GallerySectionComponent,
    TxAvatar,
    TxAvatarGroup,
    TxBadge,
    TxButton,
    TxChip,
    TxIcon,
    TxOverlayBadge,
    TxPill,
    TxTag,
  ],
  templateUrl: './media-identity.component.html',
  styleUrl: './media-identity.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class MediaIdentityComponent {
  protected readonly avatarSizes = MEDIA_AVATAR_SIZES;
  protected readonly avatarTones = MEDIA_AVATAR_TONES;
  protected readonly people = MEDIA_PEOPLE;
  protected readonly teamVisible = MEDIA_TEAM_VISIBLE;
  protected readonly badgeSeverities = MEDIA_BADGE_SEVERITIES;
  protected readonly badgeSizes = MEDIA_BADGE_SIZES;
  protected readonly tagSeverities = MEDIA_TAG_SEVERITIES;
  protected readonly pillTones = MEDIA_PILL_TONES;
  protected readonly pillVariants = MEDIA_PILL_VARIANTS;

  protected readonly team = signal<string[]>(MEDIA_TEAM);
  protected readonly invitees = computed(() =>
    MEDIA_INVITEES.filter((name) => !this.team().includes(name)),
  );
  protected readonly notifications = signal(3);
  protected readonly chips = signal(MEDIA_CHIPS);
  protected readonly tags = signal(MEDIA_TAGS);
  protected readonly copiedTag = signal('');

  inviteMember(): void {
    const next = this.invitees()[0];
    if (next) {
      this.team.update((team) => [...team, next]);
    }
  }

  resetTeam(): void {
    this.team.set(MEDIA_TEAM);
  }

  addNotification(): void {
    this.notifications.update((count) => count + 1);
  }

  clearNotifications(): void {
    this.notifications.set(0);
  }

  removeChip(key: string): void {
    this.chips.update((chips) => chips.filter((chip) => chip.key !== key));
  }

  resetChips(): void {
    this.chips.set(MEDIA_CHIPS);
  }

  removeTag(key: string): void {
    this.tags.update((tags) => tags.filter((tag) => tag !== key));
  }

  resetTags(): void {
    this.tags.set(MEDIA_TAGS);
  }
}
