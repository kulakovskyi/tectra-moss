import { Pipe, PipeTransform } from '@angular/core';
import { TxIconName } from '@tectra-ng/icons';
import { ContactActivity } from '@moss-api/contacts';
import { CONTACT_ACTIVITY_ICONS } from '../data/contact-detail.data';

@Pipe({ name: 'mossContactActivityIcon' })
export class ContactActivityIconPipe implements PipeTransform {
  transform(activity: ContactActivity): TxIconName {
    return CONTACT_ACTIVITY_ICONS[activity.kind];
  }
}
