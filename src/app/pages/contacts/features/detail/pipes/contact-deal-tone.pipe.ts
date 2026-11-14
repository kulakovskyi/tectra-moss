import { Pipe, PipeTransform } from '@angular/core';
import { TxPillTone } from '@tectra-ng/ui/pill';
import { ContactDeal } from '@moss-api/contacts';
import { CONTACT_DEAL_STAGE_TONES } from '../data/contact-detail.data';

@Pipe({ name: 'mossContactDealTone' })
export class ContactDealTonePipe implements PipeTransform {
  transform(deal: ContactDeal): TxPillTone {
    return CONTACT_DEAL_STAGE_TONES[deal.stage];
  }
}
