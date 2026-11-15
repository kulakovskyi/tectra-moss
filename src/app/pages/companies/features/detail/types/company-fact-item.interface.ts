import { TxAccordionItem } from '@tectra-ng/ui/accordion';
import { CompanyFactSection } from './company-fact-section.enum';

export interface CompanyFactItem extends TxAccordionItem {
  section: CompanyFactSection;
}
