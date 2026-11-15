import { MS_IN_MINUTE } from '@tectra-ng/utils/date';
import { InboxConversation, InboxMessage, InboxPerson, InboxTeammate } from '../dto/inbox.dto';
import { InboxMessageDirection } from '../dto/inbox-message-direction.enum';
import { InboxThreadTemplate } from '../dto/inbox-thread-template.dto';

export const INBOX_CONVERSATION_COUNT = 38;

export const INBOX_ARCHIVED_FROM = 32;

export const INBOX_PREVIEW_LENGTH = 140;

export const INBOX_TEAMMATES: readonly InboxTeammate[] = [
  { id: 'user-1', name: 'Olivia Hart', email: 'olivia.hart@example.com' },
  { id: 'user-2', name: 'Daniel Reyes', email: 'daniel.reyes@example.com' },
  { id: 'user-3', name: 'Priya Nair', email: 'priya.nair@example.com' },
  { id: 'user-4', name: 'Tom Becker', email: 'tom.becker@example.com' },
];

const CONTACTS: readonly InboxPerson[] = [
  { name: 'Ava Moreau', email: 'ava.moreau@acme.example.com', company: 'Acme Corp' },
  { name: 'Liam Okafor', email: 'liam.okafor@northwind.example.com', company: 'Northwind' },
  { name: 'Mia Lindqvist', email: 'mia.lindqvist@globex.example.com', company: 'Globex' },
  { name: 'Noah Varga', email: 'noah.varga@initech.example.com', company: 'Initech' },
  { name: 'Ella Castell', email: 'ella.castell@fernway.example.com', company: 'Fernway Studio' },
  { name: 'Lucas Brennan', email: 'lucas.brennan@bluepeak.example.com', company: 'Bluepeak' },
  { name: 'Iris Hollis', email: 'iris.hollis@larkspur.example.com', company: 'Larkspur Labs' },
  { name: 'Oscar Sato', email: 'oscar.sato@oakridge.example.com', company: 'Oakridge Retail' },
  { name: 'Nora Novak', email: 'nora.novak@acme.example.com', company: 'Acme Corp' },
  { name: 'Felix Ferraro', email: 'felix.ferraro@northwind.example.com', company: 'Northwind' },
  { name: 'Zoe Kowal', email: 'zoe.kowal@globex.example.com', company: 'Globex' },
  { name: 'Hugo Delacroix', email: 'hugo.delacroix@initech.example.com', company: 'Initech' },
  { name: 'Lena Ahlberg', email: 'lena.ahlberg@fernway.example.com', company: 'Fernway Studio' },
  { name: 'Milo Marsh', email: 'milo.marsh@bluepeak.example.com', company: 'Bluepeak' },
  {
    name: 'Clara Quintero',
    email: 'clara.quintero@larkspur.example.com',
    company: 'Larkspur Labs',
  },
  { name: 'Theo Vance', email: 'theo.vance@oakridge.example.com', company: 'Oakridge Retail' },
  { name: 'Ruby Petrenko', email: 'ruby.petrenko@example.com', company: null },
];

const IN = InboxMessageDirection.Incoming;
const OUT = InboxMessageDirection.Outgoing;

const THREADS: readonly InboxThreadTemplate[] = [
  {
    subject: 'Renewal quote for next year',
    messages: [
      {
        direction: IN,
        text: 'Hi! Our contract ends in December. Could you send a renewal quote for 40 seats? We would also like to add the reporting module.',
      },
      {
        direction: OUT,
        text: 'Thanks for reaching out. I will put the quote together today, with the reporting module priced separately so you can compare.',
      },
      {
        direction: IN,
        text: 'Perfect. If there is a discount for paying the whole year upfront, please include it too.',
      },
    ],
  },
  {
    subject: 'Invoice INV-2041 looks doubled',
    messages: [
      {
        direction: IN,
        text: 'We were charged twice for October. Invoice INV-2041 shows the same line items as INV-2038. Can you check?',
      },
      {
        direction: OUT,
        text: 'You are right, the second invoice was created by mistake. I have voided it and the refund will reach your card in 3 to 5 days.',
      },
    ],
  },
  {
    subject: 'Demo for our sales team',
    messages: [
      {
        direction: IN,
        text: 'Our sales team of twelve wants to see the pipeline views before we decide. Do you have time next Tuesday or Wednesday afternoon?',
      },
      {
        direction: OUT,
        text: 'Wednesday at 14:00 works for us. I will send a calendar invite with a video link and a short agenda.',
      },
      {
        direction: IN,
        text: 'Great, see you then. Can you also show how deals move between stages on a phone?',
      },
    ],
  },
  {
    subject: 'Importing contacts from a spreadsheet',
    messages: [
      {
        direction: IN,
        text: 'I tried to import 2,300 contacts and about 80 were skipped. Is there a way to see which ones and why?',
      },
      {
        direction: OUT,
        text: 'The import summary lists every skipped row. Most often it is a missing email or a duplicate. You can fix the file and import only those rows again.',
      },
    ],
  },
  {
    subject: 'Question about user roles',
    messages: [
      {
        direction: IN,
        text: 'Can we give our interns access to contacts but hide the invoices? We want them to update records without seeing money.',
      },
      {
        direction: OUT,
        text: 'Yes. Invite them with the Viewer role and switch on contact editing in the workspace settings. Invoices stay hidden for that role.',
      },
      {
        direction: IN,
        text: 'Works perfectly, thank you!',
      },
    ],
  },
  {
    subject: 'Signed proposal attached',
    messages: [
      {
        direction: IN,
        text: 'Please find the signed proposal attached. We would like to start onboarding on the first of next month.',
      },
      {
        direction: OUT,
        text: 'Wonderful news, welcome aboard! I am setting up your workspace and will introduce you to your onboarding manager tomorrow.',
      },
    ],
  },
  {
    subject: 'Pipeline report shows wrong totals',
    messages: [
      {
        direction: IN,
        text: 'The pipeline report for Q3 shows 1.2M in open deals, but our own spreadsheet says 980K. Which number is right?',
      },
      {
        direction: OUT,
        text: 'The report includes deals in the Negotiation stage that have a close date in Q4. If you filter by close date, the totals should match.',
      },
      {
        direction: IN,
        text: 'That explains it. Can we save that filter for the whole team?',
      },
      {
        direction: OUT,
        text: 'Yes, save it as a view and share it with the team. It will show up in everyone’s sidebar.',
      },
    ],
  },
  {
    subject: 'Moving to the annual plan',
    messages: [
      {
        direction: IN,
        text: 'We are happy with the monthly plan and want to switch to annual billing. What happens to the days left this month?',
      },
      {
        direction: OUT,
        text: 'The unused days are credited to the first annual invoice, so you never pay twice for the same period.',
      },
    ],
  },
  {
    subject: 'Integration with our email',
    messages: [
      {
        direction: IN,
        text: 'Can Moss pick up emails we send from our own mailboxes, so the history shows on each contact?',
      },
      {
        direction: OUT,
        text: 'Yes. Connect each mailbox in Settings, Integrations. Past emails from the last 90 days are synced too.',
      },
      {
        direction: IN,
        text: 'Connected two mailboxes already. The history looks great.',
      },
    ],
  },
  {
    subject: 'Meeting notes from Thursday',
    messages: [
      {
        direction: OUT,
        text: 'Thanks for the call on Thursday. Here is what we agreed: a pilot with 5 users, a check-in after two weeks and pricing for the full team after that.',
      },
      {
        direction: IN,
        text: 'Thanks for the summary. One correction: the pilot will have 6 users, our finance lead joins as well.',
      },
    ],
  },
  {
    subject: 'Can we pause the subscription?',
    messages: [
      {
        direction: IN,
        text: 'Our team is on a seasonal break in January. Is it possible to pause the subscription for one month without losing data?',
      },
      {
        direction: OUT,
        text: 'You can pause for up to three months. Everything stays as it is, and you can come back any time before the pause ends.',
      },
    ],
  },
  {
    subject: 'Custom fields for deals',
    messages: [
      {
        direction: IN,
        text: 'We track the lead source and the contract length for every deal. Can we add those as fields and filter by them?',
      },
      {
        direction: OUT,
        text: 'Yes, add them as custom fields on deals. Both can be used in filters, reports and exports.',
      },
      {
        direction: IN,
        text: 'Done. Could the contract length be a dropdown instead of free text?',
      },
    ],
  },
];

export function createInboxFixtures(now: number): {
  conversations: InboxConversation[];
  messages: InboxMessage[];
} {
  const conversations: InboxConversation[] = [];
  const messages: InboxMessage[] = [];
  let offsetMinutes = 12;
  for (let index = 0; index < INBOX_CONVERSATION_COUNT; index += 1) {
    const thread = THREADS[index % THREADS.length];
    const contact = CONTACTS[index % CONTACTS.length];
    const teammate = INBOX_TEAMMATES[index % INBOX_TEAMMATES.length];
    const id = `conversation-${index + 1}`;
    const lastMessageAt = now - offsetMinutes * MS_IN_MINUTE;
    thread.messages.forEach((message, position) => {
      const minutesBefore = (thread.messages.length - 1 - position) * (37 + (index % 5) * 11);
      messages.push({
        id: `${id}-message-${position + 1}`,
        conversationId: id,
        direction: message.direction,
        author:
          message.direction === IN
            ? contact
            : { name: teammate.name, email: teammate.email, company: null },
        text: message.text,
        mentions: [],
        sentAt: new Date(lastMessageAt - minutesBefore * MS_IN_MINUTE).toISOString(),
      });
    });
    const last = thread.messages[thread.messages.length - 1];
    conversations.push({
      id,
      subject: thread.subject,
      contact,
      preview: last.text.slice(0, INBOX_PREVIEW_LENGTH),
      unread: index < INBOX_ARCHIVED_FROM && last.direction === IN && index % 3 !== 2,
      archived: index >= INBOX_ARCHIVED_FROM,
      messageCount: thread.messages.length,
      lastMessageAt: new Date(lastMessageAt).toISOString(),
    });
    offsetMinutes += 25 + (index % 7) * 41 + index * 18;
  }
  return { conversations, messages };
}
