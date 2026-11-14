import { MS_IN_DAY, MS_IN_HOUR, MS_IN_MINUTE } from '@tectra-ng/utils/date';
import { ContactActivity, ContactDeal, ContactFile, ContactNote } from '../dto/contact-details.dto';
import { ContactActivityKind } from '../dto/contact-activity-kind.enum';
import { ContactDealStage } from '../dto/contact-deal-stage.enum';
import {
  CONTACT_OWNERS,
  CONTACTS_FIXTURE_COUNT,
  CONTACTS_FIXTURE_NOW,
} from './contacts-fixtures.data';

const ACTIVITY_PLAN: readonly [ContactActivityKind, string | null][] = [
  [ContactActivityKind.Call, 'Pricing questions'],
  [ContactActivityKind.Email, 'Proposal follow-up'],
  [ContactActivityKind.Meeting, 'Quarterly review'],
  [ContactActivityKind.DealCreated, 'Annual plan'],
  [ContactActivityKind.StatusChanged, null],
  [ContactActivityKind.Call, 'Onboarding check-in'],
  [ContactActivityKind.Email, 'Contract draft'],
];

const DEAL_NAMES: readonly string[] = [
  'Annual plan',
  'Team expansion',
  'Onboarding package',
  'Support upgrade',
  'Pilot for the sales team',
];

const DEAL_STAGES: readonly ContactDealStage[] = [
  ContactDealStage.Proposal,
  ContactDealStage.Negotiation,
  ContactDealStage.Won,
  ContactDealStage.Qualified,
  ContactDealStage.Lost,
];

const NOTE_TEXTS: readonly [string, string[]][] = [
  ['Prefers short calls on Tuesday mornings. @Priya Nair can you send the case study?', ['user-3']],
  ['Budget opens in January. Keep the proposal under the agreed price.', []],
  ['Asked for a demo of the reports. @Tom Becker will run it next week.', ['user-4']],
];

const FILE_PLAN: readonly Omit<ContactFile, 'id' | 'contactId' | 'uploadedBy' | 'uploadedAt'>[] = [
  { name: 'Office front.svg', type: 'image/svg+xml', size: 975, url: '/demo/office-front.svg' },
  { name: 'Whiteboard plan.svg', type: 'image/svg+xml', size: 1_096, url: '/demo/whiteboard.svg' },
  { name: 'Q4 proposal.pdf', type: 'application/pdf', size: 700, url: '/demo/q4-proposal.pdf' },
  { name: 'Price list 2026.csv', type: 'text/csv', size: 124, url: '/demo/price-list-2026.csv' },
  { name: 'Team lunch.svg', type: 'image/svg+xml', size: 966, url: '/demo/team-lunch.svg' },
];

function contactIds(): string[] {
  return Array.from({ length: CONTACTS_FIXTURE_COUNT }, (_, index) => `contact-${index + 1}`);
}

function owner(index: number): (typeof CONTACT_OWNERS)[number] {
  return CONTACT_OWNERS[index % CONTACT_OWNERS.length];
}

function at(ageMs: number): string {
  return new Date(CONTACTS_FIXTURE_NOW - ageMs).toISOString();
}

export function createContactActivityFixtures(): ContactActivity[] {
  return contactIds().flatMap((contactId, contactIndex) => {
    const count = 3 + (contactIndex % 4);
    const steps = Array.from({ length: count }, (_, step) => {
      const [kind, subject] = ACTIVITY_PLAN[(contactIndex + step) % ACTIVITY_PLAN.length];
      return {
        id: `activity-${contactIndex + 1}-${step + 1}`,
        contactId,
        kind,
        actor: owner(contactIndex + step).name,
        subject,
        createdAt: at((step * 3 + (contactIndex % 5)) * MS_IN_DAY + step * 2 * MS_IN_HOUR),
      };
    });
    return [
      ...steps,
      {
        id: `activity-${contactIndex + 1}-created`,
        contactId,
        kind: ContactActivityKind.Created,
        actor: owner(contactIndex).name,
        subject: null,
        createdAt: at((count * 3 + 20 + (contactIndex % 30)) * MS_IN_DAY),
      },
    ];
  });
}

export function createContactDealFixtures(): ContactDeal[] {
  return contactIds().flatMap((contactId, contactIndex) =>
    Array.from({ length: contactIndex % 3 }, (_, step) => ({
      id: `deal-${contactIndex + 1}-${step + 1}`,
      contactId,
      name: DEAL_NAMES[(contactIndex + step) % DEAL_NAMES.length],
      stage: DEAL_STAGES[(contactIndex + step * 2) % DEAL_STAGES.length],
      amount: 1_200 + ((contactIndex * 977 + step * 4_310) % 38_000),
      currency: 'USD',
      closeDate: new Date(
        CONTACTS_FIXTURE_NOW + ((contactIndex % 7) * 9 - 20 + step * 14) * MS_IN_DAY,
      ).toISOString(),
    })),
  );
}

export function createContactNoteFixtures(): ContactNote[] {
  return contactIds().flatMap((contactId, contactIndex) =>
    Array.from({ length: contactIndex % 3 }, (_, step) => {
      const [text, mentions] = NOTE_TEXTS[(contactIndex + step) % NOTE_TEXTS.length];
      return {
        id: `note-${contactIndex + 1}-${step + 1}`,
        contactId,
        author: owner(contactIndex + step + 1),
        text,
        mentions,
        createdAt: at((step * 5 + 1) * MS_IN_DAY + (contactIndex % 50) * MS_IN_MINUTE),
      };
    }),
  );
}

export function createContactFileFixtures(): ContactFile[] {
  return contactIds().flatMap((contactId, contactIndex) =>
    Array.from({ length: 1 + (contactIndex % 4) }, (_, step) => ({
      ...FILE_PLAN[(contactIndex + step) % FILE_PLAN.length],
      id: `file-${contactIndex + 1}-${step + 1}`,
      contactId,
      uploadedBy: owner(contactIndex + step).name,
      uploadedAt: at((step * 6 + 2) * MS_IN_DAY),
    })),
  );
}
