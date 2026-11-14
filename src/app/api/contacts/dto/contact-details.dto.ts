import { ContactOwner } from './contact.dto';
import { ContactActivityKind } from './contact-activity-kind.enum';
import { ContactDealStage } from './contact-deal-stage.enum';

export interface ContactActivity {
  id: string;
  contactId: string;
  kind: ContactActivityKind;
  actor: string;
  subject: string | null;
  createdAt: string;
}

export interface ContactDeal {
  id: string;
  contactId: string;
  name: string;
  stage: ContactDealStage;
  amount: number;
  currency: string;
  closeDate: string;
}

export interface ContactNote {
  id: string;
  contactId: string;
  author: ContactOwner;
  text: string;
  mentions: string[];
  createdAt: string;
}

export interface ContactNoteDraft {
  text: string;
  mentions: string[];
}

export interface ContactFile {
  id: string;
  contactId: string;
  name: string;
  type: string;
  size: number;
  url: string;
  uploadedBy: string;
  uploadedAt: string;
}
