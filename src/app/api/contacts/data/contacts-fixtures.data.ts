import { MS_IN_DAY, MS_IN_HOUR } from '@tectra-ng/utils/date';
import { Contact, ContactOwner } from '../dto/contact.dto';
import { ContactStatus } from '../dto/contact-status.enum';

export const CONTACTS_FIXTURE_COUNT = 72;

export const CONTACTS_FIXTURE_NOW = Date.parse('2026-11-12T16:00:00.000Z');

export const CONTACT_OWNERS: readonly ContactOwner[] = [
  { id: 'user-1', name: 'Olivia Hart' },
  { id: 'user-2', name: 'Daniel Reyes' },
  { id: 'user-3', name: 'Priya Nair' },
  { id: 'user-4', name: 'Tom Becker' },
];

const FIRST_NAMES = [
  'Ava',
  'Liam',
  'Mia',
  'Noah',
  'Ella',
  'Lucas',
  'Iris',
  'Oscar',
  'Nora',
  'Felix',
  'Zoe',
  'Hugo',
  'Lena',
  'Milo',
  'Clara',
  'Theo',
  'Ruby',
  'Leo',
  'Maya',
  'Jonas',
  'Sofia',
  'Elias',
  'Alba',
  'Ivan',
];

const LAST_NAMES = [
  'Moreau',
  'Lindqvist',
  'Okafor',
  'Varga',
  'Castell',
  'Brennan',
  'Hollis',
  'Sato',
  'Novak',
  'Ferraro',
  'Kowal',
  'Delacroix',
  'Ahlberg',
  'Marsh',
  'Quintero',
  'Vance',
  'Petrenko',
  'Albright',
];

const COMPANIES = [
  'Northwind Labs',
  'Bluefern Studio',
  'Copperline Foods',
  'Harbor & Pine',
  'Lumen Freight',
  'Mosswood Dental',
  'Quarry Bikes',
  'Saltmarsh Media',
  'Tidewater Clinic',
  'Velvet Robotics',
  'Willow Analytics',
  'Arcadia Print',
];

const JOB_TITLES = [
  'Head of Sales',
  'Operations Manager',
  'Founder',
  'Marketing Lead',
  'Office Manager',
  'Procurement Specialist',
  'CTO',
  'Account Director',
  'Finance Manager',
  'Product Owner',
];

const STATUSES = [
  ContactStatus.Lead,
  ContactStatus.Prospect,
  ContactStatus.Customer,
  ContactStatus.Customer,
  ContactStatus.Prospect,
  ContactStatus.Churned,
];

function spread(index: number, salt: number): number {
  return ((index * 2654435761 + salt * 40503) >>> 0) % 1009;
}

export function createContactsFixtures(): Contact[] {
  return Array.from({ length: CONTACTS_FIXTURE_COUNT }, (_, index) => {
    const first = FIRST_NAMES[(index * 7) % FIRST_NAMES.length];
    const last = LAST_NAMES[(index * 5 + 3) % LAST_NAMES.length];
    const company = COMPANIES[(index * 5) % COMPANIES.length];
    const domain = company.toLowerCase().replace(/[^a-z]+/g, '');
    const createdAt = CONTACTS_FIXTURE_NOW - ((index * 37) % 340) * MS_IN_DAY - index * MS_IN_HOUR;
    const lastActivity =
      index % 9 === 4
        ? null
        : CONTACTS_FIXTURE_NOW - ((index * 13) % 60) * MS_IN_DAY - ((index * 5) % 20) * MS_IN_HOUR;
    return {
      id: `contact-${index + 1}`,
      name: `${first} ${last}`,
      email: `${first}.${last}@${domain}.example.com`.toLowerCase(),
      phone: `+1 555 ${String(1000 + ((index * 389) % 9000)).padStart(4, '0')}`,
      company,
      jobTitle: JOB_TITLES[(index * 11) % JOB_TITLES.length],
      status: STATUSES[spread(index, 1) % STATUSES.length],
      owner: CONTACT_OWNERS[spread(index, 2) % CONTACT_OWNERS.length],
      lastActivityAt:
        lastActivity === null ? null : new Date(Math.max(lastActivity, createdAt)).toISOString(),
      createdAt: new Date(createdAt).toISOString(),
    };
  });
}

export const CONTACTS_IMPORT_ROWS_PER_SECOND = 6;
