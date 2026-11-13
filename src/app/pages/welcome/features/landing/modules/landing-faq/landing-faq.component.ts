import { ChangeDetectionStrategy, Component } from '@angular/core';
import { TranslocoDirective } from '@jsverse/transloco';
import { TxInView } from '@tectra-ng/utils/in-view';
import {
  TxAccordion,
  TxAccordionPanel,
  TxAccordionHeader,
  TxAccordionContent,
} from '@tectra-ng/ui/accordion';
import { LANDING_FAQ } from '../../data/landing.data';

@Component({
  selector: 'moss-landing-faq',
  imports: [
    TxInView,
    TranslocoDirective,
    TxAccordion,
    TxAccordionPanel,
    TxAccordionHeader,
    TxAccordionContent,
  ],
  templateUrl: './landing-faq.component.html',
  styleUrl: './landing-faq.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class LandingFaqComponent {
  protected readonly faq = LANDING_FAQ;
}
