import { MS_IN_DAY, MS_IN_MINUTE } from '@tectra-ng/utils/date';
import { ListPage, mockListPage } from '@moss-api/shared/http';
import { AuditAction } from '../dto/audit-action.enum';
import { AuditEntity } from '../dto/audit-entity.enum';
import {
  AuditActor,
  AuditChange,
  AuditEntry,
  AuditQuery,
  AuditValue,
} from '../dto/audit-entry.dto';
import { AuditValueKind } from '../dto/audit-value-kind.enum';

const ENTRY_COUNT = 260;
const HISTORY_DAYS = 120;

const ACTORS: readonly AuditActor[] = [
  { id: 'user-1', name: 'Olivia Hart' },
  { id: 'user-2', name: 'Daniel Reyes' },
  { id: 'user-3', name: 'Priya Nair' },
  { id: 'user-4', name: 'Tom Becker' },
];

const OWNERS = ACTORS.map((actor) => actor.name);
const CITIES = ['Berlin', 'Lisbon', 'Austin', 'Toronto', 'Kyiv', 'Warsaw', 'Lyon'];
const COUNTRIES = ['Germany', 'Portugal', 'United States', 'Canada', 'Ukraine', 'Poland'];
const STREETS = ['12 Harbour Road', '48 Elm Street', '7 Market Square', '221 Pine Avenue'];
const JOB_TITLES = ['Head of Sales', 'Operations lead', 'CFO', 'Product manager', 'Buyer'];
const PLANS = ['Starter', 'Growth', 'Scale'];
const SCOPE_SETS = [
  'contacts:read',
  'contacts:read, deals:read',
  'invoices:read',
  'contacts:write',
];

const RECORDS: Record<AuditEntity, readonly string[]> = {
  [AuditEntity.Contact]: [
    'Ava Morgan',
    'Liam Chen',
    'Mia Kowalski',
    'Noah Patel',
    'Ella Fischer',
    'Lucas Romero',
    'Zoe Sato',
  ],
  [AuditEntity.Company]: ['Acme Corp', 'Northwind', 'Globex', 'Initech', 'Fernway Studio'],
  [AuditEntity.Deal]: [
    'Acme Corp renewal',
    'Northwind expansion',
    'Globex pilot',
    'Initech onboarding',
    'Fernway annual plan',
  ],
  [AuditEntity.Invoice]: ['INV-2041', 'INV-2044', 'INV-2052', 'INV-2058', 'INV-2063'],
  [AuditEntity.User]: OWNERS,
  [AuditEntity.ApiKey]: ['Zapier sync', 'Website lead form', 'Billing export', 'Data warehouse'],
  [AuditEntity.Workspace]: ['Northwind workspace'],
};

const ACTION_WEIGHTS: readonly [AuditAction, number][] = [
  [AuditAction.Updated, 55],
  [AuditAction.Created, 18],
  [AuditAction.SignedIn, 11],
  [AuditAction.Deleted, 6],
  [AuditAction.Exported, 6],
  [AuditAction.Invited, 4],
];

const ENTITIES_BY_ACTION: Record<AuditAction, readonly AuditEntity[]> = {
  [AuditAction.Updated]: [
    AuditEntity.Contact,
    AuditEntity.Contact,
    AuditEntity.Deal,
    AuditEntity.Deal,
    AuditEntity.Company,
    AuditEntity.Invoice,
    AuditEntity.User,
    AuditEntity.ApiKey,
    AuditEntity.Workspace,
  ],
  [AuditAction.Created]: [
    AuditEntity.Contact,
    AuditEntity.Deal,
    AuditEntity.Company,
    AuditEntity.Invoice,
    AuditEntity.ApiKey,
  ],
  [AuditAction.Deleted]: [AuditEntity.Contact, AuditEntity.Deal, AuditEntity.ApiKey],
  [AuditAction.Exported]: [AuditEntity.Contact, AuditEntity.Deal, AuditEntity.Invoice],
  [AuditAction.SignedIn]: [AuditEntity.User],
  [AuditAction.Invited]: [AuditEntity.User],
};

const EXPORT_FILES: Partial<Record<AuditEntity, string>> = {
  [AuditEntity.Contact]: 'contacts.csv',
  [AuditEntity.Deal]: 'deals.xlsx',
  [AuditEntity.Invoice]: 'invoices.pdf',
};

const INVITEES = ['sara@northwind.example.com', 'marco@northwind.example.com'];

export class AuditLogMockStore {
  private random = seededRandom(4207);
  readonly entries: AuditEntry[] = this.createEntries(Date.now());

  listAuditEntries(rows: readonly AuditEntry[], query: AuditQuery): ListPage<AuditEntry> {
    const search = query.search.trim().toLowerCase();
    return mockListPage(
      rows,
      { ...query, search: '' },
      {
        searchIn: [],
        filter: (entry) =>
          (!search ||
            entry.recordName.toLowerCase().includes(search) ||
            entry.actor.name.toLowerCase().includes(search)) &&
          (!query.actorId || entry.actor.id === query.actorId) &&
          (!query.action.length || query.action.includes(entry.action)) &&
          (!query.from || entry.createdAt >= query.from) &&
          (!query.to || entry.createdAt <= query.to),
        sortValue: (entry, field) =>
          field === 'actor' ? entry.actor.name : entry[field as keyof AuditEntry],
      },
    );
  }

  listAuditActors(): AuditActor[] {
    return [...ACTORS];
  }

  private createEntries(now: number): AuditEntry[] {
    const step = (HISTORY_DAYS * MS_IN_DAY) / ENTRY_COUNT;
    let at = now - 7 * MS_IN_MINUTE;
    return Array.from({ length: ENTRY_COUNT }, (_, index) => {
      at -= Math.round(step * (0.3 + this.random() * 1.4));
      const action = this.pickAction();
      const entity = this.pick(ENTITIES_BY_ACTION[action]);
      const actor = this.pick(ACTORS);
      return {
        id: `audit-${index + 1}`,
        actor,
        action,
        entity,
        recordId: `${entity}-${100 + Math.floor(this.random() * 900)}`,
        recordName: this.recordName(action, entity, actor),
        changes: this.changes(action, entity),
        ip: `203.0.113.${10 + Math.floor(this.random() * 200)}`,
        createdAt: new Date(at).toISOString(),
      };
    });
  }

  private recordName(action: AuditAction, entity: AuditEntity, actor: AuditActor): string {
    if (action === AuditAction.SignedIn) return actor.name;
    if (action === AuditAction.Invited) return this.pick(INVITEES);
    if (action === AuditAction.Exported) return EXPORT_FILES[entity] ?? 'export.csv';
    return this.pick(RECORDS[entity]);
  }

  private changes(action: AuditAction, entity: AuditEntity): AuditChange[] {
    if (action === AuditAction.SignedIn || action === AuditAction.Exported) {
      return [];
    }
    if (action === AuditAction.Invited) {
      return [
        this.change('email', AuditValueKind.Text, null, this.pick(INVITEES)),
        this.change('jobTitle', AuditValueKind.Text, null, this.pick(JOB_TITLES)),
      ];
    }
    const all = this.fieldChanges(entity);
    if (action === AuditAction.Created) {
      return all.map((change) => clear(change, 'before'));
    }
    if (action === AuditAction.Deleted) {
      return all.slice(0, 3).map((change) => clear(change, 'after'));
    }
    const count = 1 + Math.floor(this.random() * Math.min(3, all.length));
    return this.shuffled(all).slice(0, count);
  }

  private fieldChanges(entity: AuditEntity): AuditChange[] {
    switch (entity) {
      case AuditEntity.Contact:
        return [
          this.textChange('owner', OWNERS),
          this.textChange('jobTitle', JOB_TITLES),
          this.change('phone', AuditValueKind.Text, this.phone(), this.phone()),
          this.group('address', [
            this.textChange('city', CITIES),
            this.textChange('street', STREETS),
          ]),
          this.flagChange('newsletter'),
        ];
      case AuditEntity.Deal:
        return [
          this.amountChange('amount', 4000, 60000),
          this.dateChange('closeDate'),
          this.textChange('owner', OWNERS),
          this.change('probability', AuditValueKind.Number, 40, 60 + 10 * this.int(3)),
        ];
      case AuditEntity.Company:
        return [
          this.change('employees', AuditValueKind.Number, 40 + this.int(200), 60 + this.int(400)),
          this.textChange('owner', OWNERS),
          this.group('address', [
            this.textChange('city', CITIES),
            this.textChange('country', COUNTRIES),
          ]),
        ];
      case AuditEntity.Invoice:
        return [
          this.amountChange('amount', 900, 18000),
          this.dateChange('dueDate'),
          this.change('paid', AuditValueKind.Boolean, false, true),
        ];
      case AuditEntity.User:
        return [
          this.flagChange('twoFactor'),
          this.group('notifications', [this.flagChange('email'), this.flagChange('weeklyDigest')]),
          this.textChange('jobTitle', JOB_TITLES),
        ];
      case AuditEntity.ApiKey:
        return [this.textChange('scopes', SCOPE_SETS), this.dateChange('expiresAt')];
      case AuditEntity.Workspace:
        return [
          this.change('currency', AuditValueKind.Text, 'USD', 'EUR'),
          this.change('timezone', AuditValueKind.Text, 'Europe/Berlin', 'Europe/Kyiv'),
          this.group('billing', [
            this.change('seats', AuditValueKind.Number, 8 + this.int(4), 14 + this.int(8)),
            this.textChange('plan', PLANS),
          ]),
        ];
    }
  }

  private change(
    field: string,
    kind: AuditValueKind,
    before: AuditValue,
    after: AuditValue,
  ): AuditChange {
    return { field, kind, before, after };
  }

  private group(field: string, children: AuditChange[]): AuditChange {
    return { field, kind: AuditValueKind.Group, before: null, after: null, children };
  }

  private textChange(field: string, values: readonly string[]): AuditChange {
    const [before, after] = this.shuffled(values);
    return this.change(field, AuditValueKind.Text, before, after);
  }

  private flagChange(field: string): AuditChange {
    const before = this.random() < 0.5;
    return this.change(field, AuditValueKind.Boolean, before, !before);
  }

  private amountChange(field: string, min: number, max: number): AuditChange {
    const before = Math.round((min + this.random() * (max - min)) / 50) * 50;
    const after = Math.round((before * (0.8 + this.random() * 0.6)) / 50) * 50;
    return this.change(field, AuditValueKind.Money, before, after);
  }

  private dateChange(field: string): AuditChange {
    const base = Date.now() + this.int(60) * MS_IN_DAY;
    return this.change(
      field,
      AuditValueKind.Date,
      new Date(base).toISOString(),
      new Date(base + (7 + this.int(30)) * MS_IN_DAY).toISOString(),
    );
  }

  private phone(): string {
    return `+1 555 ${String(100 + this.int(900))} ${String(1000 + this.int(9000))}`;
  }

  private pickAction(): AuditAction {
    const total = ACTION_WEIGHTS.reduce((sum, [, weight]) => sum + weight, 0);
    let roll = this.random() * total;
    for (const [action, weight] of ACTION_WEIGHTS) {
      roll -= weight;
      if (roll <= 0) {
        return action;
      }
    }
    return AuditAction.Updated;
  }

  private pick<T>(items: readonly T[]): T {
    return items[Math.floor(this.random() * items.length)];
  }

  private int(max: number): number {
    return Math.floor(this.random() * max);
  }

  private shuffled<T>(items: readonly T[]): T[] {
    return items
      .map((item) => ({ item, order: this.random() }))
      .sort((a, b) => a.order - b.order)
      .map(({ item }) => item);
  }
}

function clear(change: AuditChange, side: 'before' | 'after'): AuditChange {
  return {
    ...change,
    before: side === 'before' ? null : change.before,
    after: side === 'after' ? null : change.after,
    ...(change.children ? { children: change.children.map((child) => clear(child, side)) } : {}),
  };
}

function seededRandom(seed: number): () => number {
  let state = seed;
  return () => {
    state = (state + 0x6d2b79f5) | 0;
    let value = Math.imul(state ^ (state >>> 15), 1 | state);
    value = (value + Math.imul(value ^ (value >>> 7), 61 | value)) ^ value;
    return ((value ^ (value >>> 14)) >>> 0) / 4294967296;
  };
}
